/* Experiências com sensores: ligações, simulação de valores e código. */
function f1(v) { return v.toFixed(1).replace('.', ','); }
function f2(v) { return v.toFixed(2).replace('.', ','); }

var EXPS = [
  {
    id: 'led', icon: '💡', title: 'LED com resistência', sub: 'Saída digital e PWM',
    pins: ['9', 'GND#2'],
    parts: [{ t: 'res', id: 'r', x: -9, z: 52, val: '220', label: '220 Ω' }, { t: 'led', id: 'led', x: 8, z: 52, color: '#ff3b3b', label: 'LED' }],
    wires: [{ a: 'p:9', b: 'x:r.a', c: '#f59e0b' }, { a: 'x:r.b', b: 'x:led.a', c: '#f59e0b' }, { a: 'x:led.k', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'modo', type: 'select', label: 'Programa', opts: [['blink', 'Piscar (digitalWrite)'], ['pwm', 'Regular brilho (analogWrite)']], val: 'blink' }, { id: 'pwm', type: 'range', label: 'Valor PWM', min: 0, max: 255, step: 1, val: 128, show: function (s) { return s.modo === 'pwm'; } }],
    run: function (s, t) {
      var on = s.modo === 'blink' ? (Math.floor(t) % 2 === 0 ? 1 : 0) : s.pwm / 255, i = (5 - 2) / 220 * 1000;
      return {
        read: [['Tensão no pino 9' + (s.modo === 'pwm' ? ' (média)' : ''), f2(5 * on), 'V'], ['Corrente no LED' + (s.modo === 'pwm' ? ' (média)' : ''), f1(i * on), 'mA'], s.modo === 'pwm' ? ['Tempo em HIGH (duty cycle)', Math.round(on * 100), '%'] : ['Estado', on ? 'HIGH' : 'LOW', '']],
        fx: { led: { led: on } }, serial: s.modo === 'blink' ? (on ? 'LED ligado' : 'LED desligado') : 'PWM = ' + s.pwm
      };
    },
    explain: ['O LED só deixa passar corrente num sentido: a perna comprida (ânodo, +) liga ao pino através da resistência e a perna curta (cátodo, −) liga ao GND.', 'A resistência é obrigatória. Sem ela a corrente dispara e queima o LED ou o pino. Conta: (5 V − 2 V do LED) ÷ 220 Ω ≈ 13,6 mA, abaixo do limite de 20 mA do pino.', 'Com PWM o pino continua a dar só 0 V ou 5 V, mas alterna tão depressa (490 Hz) que o olho vê um brilho intermédio.'],
    code: function (s) {
      return s.modo === 'blink' ?
        'const int LED = 9;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);      // pino 9 é uma saída\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(LED, HIGH);   // 5 V: acende\n  Serial.println("LED ligado");\n  delay(1000);               // espera 1 segundo\n  digitalWrite(LED, LOW);    // 0 V: apaga\n  Serial.println("LED desligado");\n  delay(1000);\n}' :
        'const int LED = 9;            // tem de ser um pino PWM (~)\nint brilho = ' + s.pwm + ';             // 0 (apagado) a 255 (máximo)\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  analogWrite(LED, brilho);   // ' + Math.round(s.pwm / 2.55) + ' % do tempo em HIGH\n  Serial.print("PWM = ");\n  Serial.println(brilho);\n  delay(500);\n}';
    }
  },
  {
    id: 'btn', icon: '🔘', title: 'Botão de pressão', sub: 'Entrada digital com INPUT_PULLUP',
    pins: ['2', 'GND#2', '13'],
    parts: [{ t: 'btn', id: 'b', x: 0, z: 52, label: 'Botão' }],
    wires: [{ a: 'p:2', b: 'x:b.a', c: '#3b82f6' }, { a: 'x:b.b', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'press', type: 'hold', label: 'Premir o botão', val: false }],
    run: function (s) {
      return { read: [['Tensão no pino 2', s.press ? '0,00' : '5,00', 'V'], ['digitalRead(2)', s.press ? 'LOW' : 'HIGH', ''], ['LED "L" da placa (pino 13)', s.press ? 'ACESO' : 'apagado', '']], fx: { press: { b: s.press }, boardLed: s.press ? 1 : 0 }, serial: s.press ? 'Botão PREMIDO  (LOW)' : 'Botão solto    (HIGH)' };
    },
    explain: ['O botão liga o pino 2 ao GND quando é premido. Com INPUT_PULLUP, a placa liga uma resistência interna (20 a 50 kΩ) entre o pino e os 5 V.', 'Resultado: botão solto = 5 V (HIGH); botão premido = 0 V (LOW). A lógica fica "ao contrário", por isso o programa testa se a leitura é LOW.', 'Sem resistência de pull-up ou pull-down o pino ficaria "no ar" e leria valores ao acaso. Vê o separador Pull-up / Pull-down.'],
    code: function () { return 'const int BOTAO = 2;\n\nvoid setup() {\n  pinMode(BOTAO, INPUT_PULLUP);    // liga a resistência interna\n  pinMode(LED_BUILTIN, OUTPUT);    // LED "L" (pino 13)\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int estado = digitalRead(BOTAO); // HIGH = solto, LOW = premido\n\n  if (estado == LOW) {\n    digitalWrite(LED_BUILTIN, HIGH);\n    Serial.println("Botão PREMIDO  (LOW)");\n  } else {\n    digitalWrite(LED_BUILTIN, LOW);\n    Serial.println("Botão solto    (HIGH)");\n  }\n  delay(200);\n}'; }
  },
  {
    id: 'pot', icon: '🎚️', title: 'Potenciómetro', sub: 'Entrada analógica (divisor de tensão)',
    pins: ['5V', 'A0', 'GND#2'],
    parts: [{ t: 'pot', id: 'pot', x: 0, z: 50, label: '10 kΩ' }],
    wires: [{ a: 'p:5V', b: 'x:pot.a', c: '#ef4444' }, { a: 'x:pot.w', b: 'p:A0', c: '#22c55e' }, { a: 'x:pot.b', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'pos', type: 'range', label: 'Posição do botão rotativo', min: 0, max: 100, step: 1, val: 40, unit: '%' }],
    run: function (s) {
      var v = 5 * s.pos / 100, adc = Math.round(v / 5 * 1023);
      return { read: [['Tensão em A0', f2(v), 'V'], ['analogRead(A0)', adc, ''], ['Convertido para PWM (0 a 255)', Math.floor(adc * 255 / 1023), '']], fx: { knob: { pot: (s.pos / 100 - 0.5) * 4.7 } }, serial: 'Leitura: ' + adc + '   Tensão: ' + v.toFixed(2) + ' V' };
    },
    explain: ['O potenciómetro é uma resistência com um cursor que desliza. As pontas ligam a 5 V e a GND; o pino do meio dá uma tensão entre 0 e 5 V conforme a posição.', 'O conversor analógico-digital (ADC) do UNO tem 10 bits: divide os 5 V em 1024 degraus (0 a 1023). Cada degrau vale cerca de 4,9 mV.', 'Fórmula: tensão = leitura × 5 ÷ 1023.'],
    code: function () { return 'const int POT = A0;\n\nvoid setup() {\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int leitura = analogRead(POT);            // 0 a 1023\n  float tensao = leitura * 5.0 / 1023.0;    // converte para volts\n\n  Serial.print("Leitura: ");\n  Serial.print(leitura);\n  Serial.print("   Tensão: ");\n  Serial.print(tensao);\n  Serial.println(" V");\n  delay(500);\n}'; }
  },
  {
    id: 'ldr', icon: '☀️', title: 'Sensor de luz (LDR)', sub: 'Divisor de tensão com resistência de 10 kΩ',
    pins: ['5V', 'A0', 'GND#2'],
    parts: [{ t: 'ldr', id: 'ldr', x: -10, z: 52, label: 'LDR' }, { t: 'sun', id: 'sun', x: -10, z: 52 }, { t: 'res', id: 'r', x: 9, z: 52, val: '10k', label: '10 kΩ' }],
    wires: [{ a: 'p:5V', b: 'x:ldr.a', c: '#ef4444' }, { a: 'x:ldr.b', b: 'x:r.a', c: '#22c55e' }, { a: 'x:r.a', b: 'p:A0', c: '#22c55e' }, { a: 'x:r.b', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'luz', type: 'range', label: 'Luz ambiente', min: 0, max: 100, step: 1, val: 55, fmt: function (v) { return Math.round(Math.pow(10, v / 100 * 3)) + ' lux'; } }],
    run: function (s) {
      var lux = Math.pow(10, s.luz / 100 * 3), r = 127000 * Math.pow(lux, -0.86), v = 5 * 10000 / (r + 10000), adc = Math.round(v / 5 * 1023);
      return { read: [['Resistência do LDR', r >= 1000 ? f1(r / 1000) : Math.round(r), r >= 1000 ? 'kΩ' : 'Ω'], ['Tensão em A0', f2(v), 'V'], ['analogRead(A0)', adc, '']], fx: { sun: { sun: s.luz / 100 } }, serial: 'Luz: ' + adc + (adc < 300 ? '   -> Escuro: acender a luz' : '   -> Há luz suficiente') };
    },
    explain: ['O LDR é uma resistência que muda com a luz: às escuras tem centenas de kΩ, com muita luz tem poucas centenas de Ω.', 'O Arduino não mede resistências, mede tensões. Por isso junta-se uma resistência fixa de 10 kΩ para formar um divisor de tensão: V(A0) = 5 V × 10 kΩ ÷ (R do LDR + 10 kΩ).', 'Mais luz: o LDR baixa a resistência e a tensão em A0 sobe. Os valores do LDR são um modelo aproximado; cada LDR é ligeiramente diferente.'],
    code: function () { return 'const int LDR = A0;\nconst int LIMITE = 300;      // abaixo disto está escuro\n\nvoid setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int luz = analogRead(LDR);          // 0 (escuro) a 1023 (muita luz)\n  Serial.print("Luz: ");\n  Serial.println(luz);\n\n  if (luz < LIMITE) {\n    digitalWrite(LED_BUILTIN, HIGH);  // escuro: acende\n  } else {\n    digitalWrite(LED_BUILTIN, LOW);\n  }\n  delay(500);\n}'; }
  },
  {
    id: 'dht', icon: '🌡️', title: 'DHT11: temperatura e humidade', sub: 'Sensor digital com biblioteca',
    pins: ['5V', '2', 'GND#2'],
    parts: [{ t: 'dht', id: 'dht', x: 0, z: 52, label: 'DHT11' }],
    wires: [{ a: 'p:5V', b: 'x:dht.v', c: '#ef4444' }, { a: 'p:2', b: 'x:dht.d', c: '#3b82f6' }, { a: 'x:dht.g', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'temp', type: 'range', label: 'Temperatura do ar', min: 0, max: 50, step: 1, val: 22, unit: ' °C' }, { id: 'hum', type: 'range', label: 'Humidade do ar', min: 20, max: 90, step: 1, val: 55, unit: ' %' }],
    run: function (s) { return { read: [['Temperatura', s.temp, '°C'], ['Humidade relativa', s.hum, '%'], ['Sinal no pino 2', 'digital', '']], fx: {}, serial: 'Temperatura: ' + s.temp + '.00 °C   Humidade: ' + s.hum + '.00 %' }; },
    explain: ['O DHT11 mede temperatura (0 a 50 °C, ±2 °C) e humidade (20 a 90 %, ±5 %). Não envia uma tensão proporcional: envia os valores em código digital, bit a bit, por um único fio.', 'Descodificar esse sinal à mão é difícil. Por isso usa-se uma biblioteca (DHT sensor library), que faz esse trabalho e nos dá funções simples como readTemperature().', 'Só permite uma leitura por segundo. O módulo de 3 pinos já traz a resistência de pull-up de 10 kΩ na linha de dados; o sensor solto de 4 pinos precisa que a ligues tu.'],
    code: function () { return '#include <DHT.h>             // biblioteca do sensor\n\n#define PINO_DHT 2\n#define TIPO_DHT DHT11\n\nDHT dht(PINO_DHT, TIPO_DHT);   // cria o objeto "dht"\n\nvoid setup() {\n  Serial.begin(9600);\n  dht.begin();                 // inicia o sensor\n}\n\nvoid loop() {\n  float t = dht.readTemperature();   // graus Celsius\n  float h = dht.readHumidity();      // percentagem\n\n  if (isnan(t) || isnan(h)) {\n    Serial.println("Erro a ler o sensor!");\n    return;\n  }\n  Serial.print("Temperatura: ");\n  Serial.print(t);\n  Serial.print(" °C   Humidade: ");\n  Serial.print(h);\n  Serial.println(" %");\n  delay(2000);                 // o DHT11 é lento\n}'; }
  },
  {
    id: 'sonar', icon: '📏', title: 'HC-SR04: distância por ultrassons', sub: 'Medir o tempo de um eco',
    pins: ['5V', '9', '10', 'GND#2'],
    parts: [{ t: 'sonar', id: 'us', x: 0, z: 46, label: 'HC-SR04' }],
    wires: [{ a: 'p:5V', b: 'x:us.v', c: '#ef4444' }, { a: 'p:9', b: 'x:us.t', c: '#eab308' }, { a: 'p:10', b: 'x:us.e', c: '#22c55e' }, { a: 'x:us.g', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'dist', type: 'range', label: 'Distância ao obstáculo', min: 2, max: 400, step: 1, val: 60, unit: ' cm' }],
    run: function (s) {
      var us = Math.round(s.dist * 2 / 0.0343);
      return { read: [['Distância medida', s.dist, 'cm'], ['Duração do eco (pulseIn)', us, 'µs'], ['Impulso no pino Echo', '5 V', '']], fx: { obst: { us: Math.pow((s.dist - 2) / 398, 0.5) } }, serial: 'Distância: ' + s.dist + ' cm' };
    },
    explain: ['Funciona como um morcego: o Trig envia um "clique" de ultrassons (40 kHz) e o Echo fica em HIGH durante o tempo que o som demora a ir ao obstáculo e voltar.', 'O som viaja a cerca de 343 m/s, ou seja, 0,0343 cm por microssegundo. Como o som faz ida e volta, divide-se por 2: distância = duração × 0,0343 ÷ 2.', 'Alcance: 2 cm a 4 m. O Echo devolve 5 V, o que é perfeito para o UNO mas demasiado para um ESP32 (aí é preciso um divisor de tensão).'],
    code: function () { return 'const int TRIG = 9;\nconst int ECHO = 10;\n\nvoid setup() {\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);      // impulso de 10 microssegundos\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n\n  long duracao = pulseIn(ECHO, HIGH);        // tempo do eco em µs\n  float distancia = duracao * 0.0343 / 2;    // em centímetros\n\n  Serial.print("Distância: ");\n  Serial.print(distancia);\n  Serial.println(" cm");\n  delay(500);\n}'; }
  },
  {
    id: 'servo', icon: '⚙️', title: 'Servomotor', sub: 'Atuador com a biblioteca Servo',
    pins: ['5V', '9', 'GND#2'],
    parts: [{ t: 'servo', id: 'sv', x: 0, z: 50, label: 'Servo SG90' }],
    wires: [{ a: 'p:9', b: 'x:sv.s', c: '#f59e0b' }, { a: 'p:5V', b: 'x:sv.v', c: '#ef4444' }, { a: 'x:sv.g', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'ang', type: 'range', label: 'Ângulo pedido', min: 0, max: 180, step: 1, val: 90, unit: '°' }],
    run: function (s) {
      var us = Math.round(544 + s.ang / 180 * (2400 - 544));
      return { read: [['Ângulo do braço', s.ang, '°'], ['Largura do impulso', f2(us / 1000), 'ms'], ['Repetição do impulso', '50', 'Hz']], fx: { horn: { sv: (s.ang - 90) * Math.PI / 180 } }, serial: 'Ângulo: ' + s.ang };
    },
    explain: ['Um servo roda para o ângulo que lhe pedimos (0° a 180°) e fica lá. Tem 3 fios: sinal (laranja), 5 V (vermelho) e GND (castanho).', 'O ângulo é indicado pela largura de um impulso que se repete 50 vezes por segundo: cerca de 0,5 ms para 0° e 2,4 ms para 180°. A biblioteca Servo gera esses impulsos por nós.', 'Um servo pequeno pode ser alimentado pelos 5 V da placa. Servos maiores precisam de alimentação própria, sempre com o GND em comum.'],
    code: function (s) { return '#include <Servo.h>      // biblioteca incluída no Arduino IDE\n\nServo meuServo;         // cria o objeto que controla o servo\n\nvoid setup() {\n  meuServo.attach(9);   // sinal no pino 9\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  meuServo.write(' + s.ang + ');   // ângulo em graus (0 a 180)\n  Serial.print("Ângulo: ");\n  Serial.println(' + s.ang + ');\n  delay(500);\n}'; }
  }
];

/* ---------- Conteúdos de programação ---------- */
var BLINK = [
  { c: 'void setup() {', z: 's' }, { c: '  pinMode(13, OUTPUT);', z: 's', a: 'pin', m: 'setup(): configura o pino 13 como saída. Isto só acontece UMA vez, quando a placa liga ou faz reset.' }, { c: '}', z: 's' }, { c: '' },
  { c: 'void loop() {', z: 'l' }, { c: '  digitalWrite(13, HIGH);', z: 'l', a: 'on', m: 'O pino 13 passa a 5 V. O LED acende.' }, { c: '  delay(1000);', z: 'l', a: 'wait', m: 'O programa fica parado 1000 milissegundos (1 segundo).' },
  { c: '  digitalWrite(13, LOW);', z: 'l', a: 'off', m: 'O pino 13 passa a 0 V. O LED apaga.' }, { c: '  delay(1000);', z: 'l', a: 'wait', m: 'Mais 1 segundo de espera.' }, { c: '}', z: 'l', a: 'end', m: 'Chegou ao fim do loop(). Volta ao início do loop() e repete, para sempre.' }
];

var PROG = [
  {
    id: 'sketch', t: 'O que é um programa Arduino', h: '<p>Um programa Arduino chama-se <b>sketch</b> e é guardado num ficheiro <code>.ino</code>. É escrito em <b>C/C++</b>: o Arduino IDE apenas junta algumas funções prontas a usar (<code>pinMode</code>, <code>digitalWrite</code>, <code>delay</code>...).</p><p>O caminho do programa: escreves o código no computador, o IDE <b>compila</b> (traduz para a linguagem do chip) e <b>carrega</b> pelo cabo USB. A partir daí o programa fica guardado na placa e corre sozinho, mesmo sem computador.</p><p>Todos os sketches têm duas funções obrigatórias: <code>setup()</code> e <code>loop()</code>. Carrega em <b>Executar</b> e observa a ordem pela qual as linhas correm.</p>', blink: true
  },
  {
    id: 'void', t: 'setup(), loop() e a palavra void', h: '<p><code>setup()</code> e <code>loop()</code> são <b>funções</b>: blocos de instruções com um nome. O que está entre <code>{</code> e <code>}</code> é o corpo da função.</p><ul><li><b>setup()</b> corre uma vez, no arranque. Serve para preparar: definir pinos, iniciar a porta série, iniciar sensores.</li><li><b>loop()</b> corre a seguir e repete sem parar. É aqui que está o comportamento do projeto: ler, decidir, atuar.</li></ul><p><b>void</b> significa "vazio". Antes do nome de uma função indica-se o tipo do valor que ela <b>devolve</b>. <code>void</code> quer dizer que a função faz o seu trabalho e não devolve nada.</p>',
    code: '// Função que NÃO devolve nada: void\nvoid piscar(int pino, int vezes) {\n  for (int i = 0; i < vezes; i++) {\n    digitalWrite(pino, HIGH);\n    delay(200);\n    digitalWrite(pino, LOW);\n    delay(200);\n  }\n}\n\n// Função que DEVOLVE um número decimal: float\nfloat lerTensao(int pino) {\n  int leitura = analogRead(pino);\n  return leitura * 5.0 / 1023.0;   // devolve o resultado\n}\n\nvoid setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  piscar(13, 3);                   // chama a função: pisca 3 vezes\n  float v = lerTensao(A0);         // guarda o valor devolvido\n  Serial.println(v);\n  delay(1000);\n}',
    extra: '<h4>O que o Arduino esconde</h4><p>Em C/C++ todos os programas começam numa função chamada <code>main()</code>. O Arduino já a escreveu por ti e é ela que chama o teu <code>setup()</code> e o teu <code>loop()</code>:</p>', code2: '// Simplificação do main() escondido pelo Arduino\nint main() {\n  init();          // prepara a placa\n  setup();         // o teu setup(): uma vez\n  for (;;) {       // ciclo infinito\n    loop();        // o teu loop(): para sempre\n  }\n  return 0;\n}'
  },
  {
    id: 'cpp', t: 'Bases de C/C++: variáveis e decisões', h: '<p>Uma <b>variável</b> é uma caixa com nome onde se guarda um valor. Em C/C++ tens de dizer o <b>tipo</b> da caixa. Cada instrução termina com <code>;</code> e o texto depois de <code>//</code> é um comentário (o chip ignora).</p><table class="tb"><tr><th>Tipo</th><th>Guarda</th><th>Exemplo</th></tr><tr><td><code>int</code></td><td>Inteiros. No UNO: −32 768 a 32 767 (2 bytes). No ESP32: cerca de ±2 mil milhões (4 bytes)</td><td><code>int leitura = 512;</code></td></tr><tr><td><code>long</code></td><td>Inteiros grandes (±2 mil milhões)</td><td><code>long duracao = 58000;</code></td></tr><tr><td><code>unsigned long</code></td><td>Só positivos, até 4 mil milhões. Usado com <code>millis()</code></td><td><code>unsigned long t = millis();</code></td></tr><tr><td><code>float</code></td><td>Números com casas decimais</td><td><code>float tensao = 3.3;</code></td></tr><tr><td><code>bool</code></td><td>Verdadeiro ou falso</td><td><code>bool ligado = true;</code></td></tr><tr><td><code>char</code></td><td>Um carácter</td><td><code>char letra = \'A\';</code></td></tr><tr><td><code>String</code></td><td>Texto</td><td><code>String nome = "Ana";</code></td></tr><tr><td><code>const</code></td><td>Torna o valor fixo (não pode mudar)</td><td><code>const int LED = 9;</code></td></tr></table>',
    code: 'int contador = 0;                 // variável global\n\nvoid setup() {\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int luz = analogRead(A0);\n\n  // Decisão: if / else if / else\n  if (luz < 300) {\n    Serial.println("Escuro");\n  } else if (luz < 700) {\n    Serial.println("Meia-luz");\n  } else {\n    Serial.println("Muita luz");\n  }\n\n  // Repetição com contador: for\n  for (int i = 0; i < 3; i++) {\n    Serial.print(i);              // escreve 0, 1, 2\n  }\n\n  // Repetição enquanto a condição for verdadeira: while\n  while (digitalRead(2) == LOW) {\n    delay(10);                    // espera que soltem o botão\n  }\n\n  contador++;                     // o mesmo que contador = contador + 1\n  delay(1000);\n}',
    extra: '<p><b>Comparações:</b> <code>==</code> igual, <code>!=</code> diferente, <code>&lt;</code> <code>&gt;</code> <code>&lt;=</code> <code>&gt;=</code>. <b>Lógica:</b> <code>&amp;&amp;</code> (e), <code>||</code> (ou), <code>!</code> (não). Erro clássico: escrever <code>=</code> (atribuir) em vez de <code>==</code> (comparar).</p>'
  },
  {
    id: 'func', t: 'Funções essenciais do Arduino', cards: [
      ['pinMode(pino, modo)', 'Define o pino como INPUT, OUTPUT ou INPUT_PULLUP. Usa-se no setup().'], ['digitalWrite(pino, valor)', 'Põe uma saída em HIGH (5 V) ou LOW (0 V).'], ['digitalRead(pino)', 'Lê uma entrada digital. Devolve HIGH ou LOW.'],
      ['analogRead(pino)', 'Mede a tensão numa entrada analógica. No UNO devolve 0 a 1023.'], ['analogWrite(pino, valor)', 'Gera PWM num pino ~. Valor de 0 a 255.'], ['delay(ms)', 'Pausa o programa durante os milissegundos indicados.'],
      ['millis()', 'Devolve os milissegundos desde que a placa ligou. Permite contar tempo sem parar o programa.'], ['Serial.begin(9600)', 'Inicia a comunicação série com o computador a 9600 bits por segundo.'], ['Serial.print() / println()', 'Envia texto ou valores para o Serial Monitor. O println muda de linha.'],
      ['map(v, a1, a2, b1, b2)', 'Converte um valor de uma escala para outra. Exemplo: map(leitura, 0, 1023, 0, 255).'], ['pulseIn(pino, HIGH)', 'Mede quanto tempo um pino fica em HIGH, em microssegundos.'], ['tone(pino, frequência)', 'Gera um som num besouro (buzzer). noTone(pino) pára o som.']
    ],
    code: '// Piscar um LED SEM delay(): o programa nunca fica parado\nunsigned long anterior = 0;\nbool aceso = false;\n\nvoid setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  unsigned long agora = millis();\n\n  if (agora - anterior >= 1000) {   // já passou 1 segundo?\n    anterior = agora;\n    aceso = !aceso;                 // troca o estado\n    digitalWrite(13, aceso);\n  }\n  // aqui o programa pode continuar a ler botões e sensores\n}'
  },
  {
    id: 'lib', t: 'Bibliotecas (libraries)', h: '<p>Uma <b>biblioteca</b> é código já escrito por outra pessoa, pronto a usar. Em vez de programares de raiz a comunicação com um sensor, incluis a biblioteca dele e usas funções simples.</p><ol><li><b>Instalar:</b> no Arduino IDE, menu <i>Sketch › Incluir Biblioteca › Gerir Bibliotecas</i>, procurar o nome e clicar em Instalar.</li><li><b>Incluir:</b> no topo do sketch, <code>#include &lt;Nome.h&gt;</code>.</li><li><b>Criar o objeto:</b> por exemplo <code>Servo meuServo;</code> ou <code>DHT dht(2, DHT11);</code>.</li><li><b>Usar:</b> chamar as funções com um ponto: <code>dht.readTemperature()</code>.</li></ol><table class="tb"><tr><th>Biblioteca</th><th>Para quê</th><th>Vem com o IDE?</th></tr><tr><td><code>Servo.h</code></td><td>Servomotores</td><td>Sim</td></tr><tr><td><code>Wire.h</code></td><td>Comunicação I2C</td><td>Sim</td></tr><tr><td><code>SPI.h</code></td><td>Comunicação SPI</td><td>Sim</td></tr><tr><td><code>EEPROM.h</code></td><td>Guardar dados sem energia</td><td>Sim</td></tr><tr><td><code>LiquidCrystal.h</code></td><td>Ecrãs LCD de caracteres</td><td>Sim</td></tr><tr><td><code>DHT.h</code></td><td>Sensores DHT11 e DHT22</td><td>Instalar "DHT sensor library"</td></tr><tr><td><code>LiquidCrystal_I2C.h</code></td><td>LCD com adaptador I2C</td><td>Instalar</td></tr><tr><td><code>WiFi.h</code></td><td>Wi-Fi no ESP32</td><td>Vem com o suporte da placa ESP32</td></tr><tr><td><code>ESP8266WiFi.h</code></td><td>Wi-Fi no ESP8266</td><td>Vem com o suporte da placa ESP8266</td></tr></table>',
    code: '#include <Wire.h>                  // I2C (vem com o IDE)\n#include <LiquidCrystal_I2C.h>     // ecrã LCD por I2C (instalar)\n\nLiquidCrystal_I2C lcd(0x27, 16, 2);   // endereço, colunas, linhas\n\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n  lcd.print("Ola turma!");\n}\n\nvoid loop() {\n  lcd.setCursor(0, 1);             // coluna 0, linha 1\n  lcd.print(millis() / 1000);      // segundos desde o arranque\n  delay(500);\n}'
  },
  {
    id: 'wifi', t: 'ESP32 e ESP8266: ligar ao Wi-Fi', h: '<p>As placas ESP programam-se no mesmo Arduino IDE, com o mesmo <code>setup()</code> e <code>loop()</code>. Primeiro instala-se o suporte da placa em <i>Ferramentas › Placa › Gestor de Placas</i> (procurar "esp32" ou "esp8266").</p><p><b>Diferenças importantes face ao UNO:</b></p><ul><li>Trabalham a <b>3,3 V</b>. Um sinal de 5 V num pino pode queimar o chip.</li><li>O ESP32 lê entradas analógicas de 0 a <b>4095</b> (12 bits) em vez de 0 a 1023.</li><li>O Wi-Fi só funciona em redes de <b>2,4 GHz</b>.</li><li>No ESP8266 a biblioteca chama-se <code>ESP8266WiFi.h</code>; o resto do código é igual.</li></ul>',
    code: '#include <WiFi.h>               // no ESP8266: #include <ESP8266WiFi.h>\n\nconst char* REDE  = "NomeDaRede";\nconst char* SENHA = "PalavraPasse";\n\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.begin(REDE, SENHA);       // começa a ligar\n\n  while (WiFi.status() != WL_CONNECTED) {\n    delay(500);\n    Serial.print(".");           // um ponto enquanto espera\n  }\n  Serial.println();\n  Serial.print("Ligado! Endereço IP: ");\n  Serial.println(WiFi.localIP());\n}\n\nvoid loop() {\n  Serial.print("Força do sinal: ");\n  Serial.print(WiFi.RSSI());     // em dBm (perto de 0 = melhor)\n  Serial.println(" dBm");\n  delay(2000);\n}'
  }
];

var COMPARE = [
  ['', 'UNO R3', 'Mega 2560', 'ESP32', 'ESP8266'],
  ['Processador', '8 bits, 16 MHz', '8 bits, 16 MHz', '32 bits, 2 núcleos, 240 MHz', '32 bits, 80 MHz'],
  ['Tensão dos pinos', '5 V', '5 V', '3,3 V', '3,3 V'],
  ['Pinos digitais', '14', '54', '25', '11'],
  ['PWM', '6', '15', 'quase todos', 'quase todos'],
  ['Entradas analógicas', '6 (0 a 1023)', '16 (0 a 1023)', '15 (0 a 4095)', '1 (0 a 1023)'],
  ['Corrente por pino', '20 mA', '20 mA', '~20 mA', '12 mA'],
  ['Memória do programa', '32 KB', '256 KB', '4 MB', '4 MB'],
  ['RAM', '2 KB', '8 KB', '520 KB', '~80 KB'],
  ['Portas série', '1', '4', '3', '1 (+1 só TX)'],
  ['Wi-Fi', 'Não', 'Não', 'Sim', 'Sim'],
  ['Bluetooth', 'Não', 'Não', 'Sim', 'Não'],
  ['Ideal para', 'Aprender, primeiros projetos', 'Muitos sensores e motores', 'Internet das Coisas, projetos exigentes', 'Wi-Fi simples e barato']
];
