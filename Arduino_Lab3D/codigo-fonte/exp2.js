/* Mais experiências, perguntas de exploração, temas de programação e guia técnico. */
EXPS.push(
  {
    id: 'sem', icon: '🚦', title: 'Semáforo com 3 LEDs', sub: 'Várias saídas e sequências',
    pins: ['12', '11', '10', 'GND#2'],
    parts: [
      { t: 'res', id: 'r1', x: -14, z: 46, rot: 1, val: '220' }, { t: 'res', id: 'r2', x: 0, z: 46, rot: 1, val: '220', label: '3 × 220 Ω', lh: 2 }, { t: 'res', id: 'r3', x: 14, z: 46, rot: 1, val: '220' },
      { t: 'led', id: 'lr', x: -12.7, z: 59, color: '#ff3b3b' }, { t: 'led', id: 'ly', x: 1.3, z: 59, color: '#ffd21f' }, { t: 'led', id: 'lg', x: 15.3, z: 59, color: '#22e06b' }
    ],
    wires: [{ a: 'p:12', b: 'x:r1.a', c: '#ef4444' }, { a: 'p:11', b: 'x:r2.a', c: '#eab308' }, { a: 'p:10', b: 'x:r3.a', c: '#22c55e' }, { a: 'x:r1.b', b: 'x:lr.a', c: '#ef4444' }, { a: 'x:r2.b', b: 'x:ly.a', c: '#eab308' }, { a: 'x:r3.b', b: 'x:lg.a', c: '#22c55e' }, { a: 'x:lr.k', b: 'x:ly.k', c: '#111827' }, { a: 'x:ly.k', b: 'x:lg.k', c: '#111827' }, { a: 'x:lg.k', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'modo', type: 'select', label: 'Programa', opts: [['normal', 'Ciclo normal'], ['pisca', 'Amarelo intermitente']], val: 'normal' }],
    run: function (s, t) {
      var r = 0, y = 0, g = 0, st;
      if (s.modo === 'pisca') { y = Math.floor(t * 2) % 2 ? 0 : 1; st = 'AMARELO INTERMITENTE'; }
      else { var c = t % 9.5; if (c < 4) { g = 1; st = 'VERDE'; } else if (c < 5.5) { y = 1; st = 'AMARELO'; } else { r = 1; st = 'VERMELHO'; } }
      return { read: [['Pino 12 (vermelho)', r ? 'HIGH' : 'LOW', ''], ['Pino 11 (amarelo)', y ? 'HIGH' : 'LOW', ''], ['Pino 10 (verde)', g ? 'HIGH' : 'LOW', '']], fx: { led: { lr: r, ly: y, lg: g } }, serial: 'Estado: ' + st };
    },
    explain: ['Cada LED tem o seu pino e a sua resistência de 220 Ω. Os três cátodos partilham o mesmo GND.', 'Um semáforo é uma sequência de estados: em cada estado alguns pinos ficam em HIGH e os outros em LOW, durante um certo tempo.', 'Regra de corrente: 3 LEDs a ~14 mA são 42 mA no total, muito abaixo dos 200 mA que o chip aguenta no conjunto dos pinos.'],
    ask: [['Que alteração fazes no código para o verde durar 8 segundos?', 'Mudar o delay(4000) a seguir ao verde para delay(8000).'], ['Porque é que cada LED precisa da sua própria resistência?', 'Cada LED tem de ter a sua corrente limitada. Com uma só resistência comum a corrente dividia-se e o brilho mudava conforme o número de LEDs acesos.']],
    code: function (s) {
      return s.modo === 'pisca' ?
        'const int AMARELO = 11;\n\nvoid setup() {\n  pinMode(AMARELO, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(AMARELO, HIGH);\n  delay(500);\n  digitalWrite(AMARELO, LOW);\n  delay(500);\n  Serial.println("Estado: AMARELO INTERMITENTE");\n}' :
        'const int VERMELHO = 12;\nconst int AMARELO  = 11;\nconst int VERDE    = 10;\n\nvoid setup() {\n  pinMode(VERMELHO, OUTPUT);\n  pinMode(AMARELO, OUTPUT);\n  pinMode(VERDE, OUTPUT);\n  Serial.begin(9600);\n}\n\n// Acende uma só luz de cada vez\nvoid luzes(bool r, bool a, bool v) {\n  digitalWrite(VERMELHO, r);\n  digitalWrite(AMARELO, a);\n  digitalWrite(VERDE, v);\n}\n\nvoid loop() {\n  luzes(LOW, LOW, HIGH);\n  Serial.println("Estado: VERDE");\n  delay(4000);\n\n  luzes(LOW, HIGH, LOW);\n  Serial.println("Estado: AMARELO");\n  delay(1500);\n\n  luzes(HIGH, LOW, LOW);\n  Serial.println("Estado: VERMELHO");\n  delay(4000);\n}';
    }
  },
  {
    id: 'rgb', icon: '🌈', title: 'LED RGB', sub: 'Misturar cores com 3 saídas PWM',
    pins: ['9', '10', '11', 'GND#2'],
    parts: [{ t: 'res', id: 'r1', x: -16, z: 44, val: '220' }, { t: 'res', id: 'r2', x: -16, z: 52, val: '220', label: '3 × 220 Ω', lh: 2 }, { t: 'res', id: 'r3', x: -16, z: 60, val: '220' }, { t: 'rgb', id: 'rgb', x: 12, z: 52, label: 'LED RGB' }],
    wires: [{ a: 'p:9', b: 'x:r1.a', c: '#ef4444' }, { a: 'p:10', b: 'x:r2.a', c: '#22c55e' }, { a: 'p:11', b: 'x:r3.a', c: '#3b82f6' }, { a: 'x:r1.b', b: 'x:rgb.r', c: '#ef4444' }, { a: 'x:r2.b', b: 'x:rgb.g', c: '#22c55e' }, { a: 'x:r3.b', b: 'x:rgb.b', c: '#3b82f6' }, { a: 'x:rgb.k', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'r', type: 'range', label: 'Vermelho (pino 9)', min: 0, max: 255, step: 1, val: 255 }, { id: 'g', type: 'range', label: 'Verde (pino 10)', min: 0, max: 255, step: 1, val: 120 }, { id: 'b', type: 'range', label: 'Azul (pino 11)', min: 0, max: 255, step: 1, val: 0 }],
    run: function (s) {
      var hx = function (v) { return ('0' + v.toString(16)).slice(-2).toUpperCase(); };
      return { read: [['Tensão média R / G / B', f1(s.r / 51) + ' / ' + f1(s.g / 51) + ' / ' + f1(s.b / 51), 'V'], ['Cor (como na Web)', '#' + hx(s.r) + hx(s.g) + hx(s.b), ''], ['Combinações possíveis', '16,7', 'milhões']], fx: { rgb: { rgb: [s.r / 255, s.g / 255, s.b / 255] } }, serial: 'R=' + s.r + ' G=' + s.g + ' B=' + s.b };
    },
    explain: ['Um LED RGB são três LEDs (vermelho, verde e azul) dentro da mesma cápsula. Este modelo é de cátodo comum: a perna mais comprida liga ao GND.', 'Cada cor liga a um pino PWM através de uma resistência. Variando o brilho de cada uma com analogWrite() obtém-se qualquer cor: vermelho + verde dá amarelo, as três no máximo dão branco.', 'Se o teu LED for de ânodo comum, a perna comprida liga a 5 V e a lógica inverte-se: 0 é o brilho máximo e 255 é apagado.'],
    ask: [['Que valores dás a R, G e B para obter ciano? E magenta?', 'Ciano: R=0, G=255, B=255. Magenta: R=255, G=0, B=255.'], ['Porque têm de ser pinos com o símbolo ~?', 'Porque só esses pinos geram PWM com analogWrite(); nos outros o LED só ficaria ligado ou desligado.']],
    code: function (s) { return 'const int PINO_R = 9;     // os três têm de ser PWM (~)\nconst int PINO_G = 10;\nconst int PINO_B = 11;\n\nvoid cor(int r, int g, int b) {\n  analogWrite(PINO_R, r);\n  analogWrite(PINO_G, g);\n  analogWrite(PINO_B, b);\n}\n\nvoid setup() {\n  pinMode(PINO_R, OUTPUT);\n  pinMode(PINO_G, OUTPUT);\n  pinMode(PINO_B, OUTPUT);\n}\n\nvoid loop() {\n  cor(' + s.r + ', ' + s.g + ', ' + s.b + ');\n}'; }
  },
  {
    id: 'lm35', icon: '🌡', title: 'LM35: temperatura analógica', sub: 'Converter tensão em graus',
    pins: ['5V', 'A0', 'GND#2'],
    parts: [{ t: 'lm35', id: 'lm', x: 0, z: 52, label: 'LM35' }],
    wires: [{ a: 'p:5V', b: 'x:lm.v', c: '#ef4444' }, { a: 'x:lm.o', b: 'p:A0', c: '#22c55e' }, { a: 'x:lm.g', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'temp', type: 'range', label: 'Temperatura real', min: 2, max: 100, step: 0.1, val: 24.3, unit: ' °C' }],
    run: function (s) {
      var v = s.temp * 0.01, adc = Math.round(v / 5 * 1023), calc = adc * 5 / 1023 * 100;
      return { read: [['Tensão em A0', Math.round(v * 1000), 'mV'], ['analogRead(A0)', adc, ''], ['Temperatura calculada', f1(calc), '°C']], fx: {}, serial: 'Temperatura: ' + calc.toFixed(1) + ' °C' };
    },
    explain: ['O LM35 é um sensor analógico: a tensão de saída sobe 10 mV por cada grau Celsius. A 25 °C dá 250 mV.', 'O programa faz o caminho inverso: lê o ADC, converte para volts e multiplica por 100.', 'Repara que a temperatura calculada salta de 0,5 em 0,5 °C: cada degrau do ADC vale 4,9 mV, ou seja, cerca de 0,49 °C. É o limite de resolução de um ADC de 10 bits com referência de 5 V.'],
    ask: [['Move a temperatura devagar. Porque é que o valor calculado não acompanha todas as décimas?', 'O ADC de 10 bits só distingue degraus de 4,9 mV, que correspondem a cerca de 0,49 °C.'], ['Que tensão esperas medir em A0 a 37 °C?', '370 mV (37 × 10 mV).']],
    code: function () { return 'const int SENSOR = A0;\n\nvoid setup() {\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int leitura = analogRead(SENSOR);          // 0 a 1023\n  float tensao = leitura * 5.0 / 1023.0;     // em volts\n  float temperatura = tensao * 100.0;        // 10 mV por grau\n\n  Serial.print("Temperatura: ");\n  Serial.print(temperatura, 1);              // 1 casa decimal\n  Serial.println(" °C");\n  delay(1000);\n}'; }
  },
  {
    id: 'pir', icon: '🚶', title: 'PIR: sensor de movimento', sub: 'Entrada digital vinda de um módulo',
    pins: ['5V', '2', 'GND#2', '13'],
    parts: [{ t: 'pir', id: 'pir', x: 0, z: 54, label: 'PIR HC-SR501' }],
    wires: [{ a: 'p:5V', b: 'x:pir.v', c: '#ef4444' }, { a: 'p:2', b: 'x:pir.o', c: '#3b82f6' }, { a: 'x:pir.g', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'mov', type: 'hold', label: 'Passar em frente ao sensor', val: false }],
    run: function (s, t) {
      if (s.mov) s._l = t; var hi = s._l !== undefined && t - s._l < 3;
      return { read: [['Saída do sensor (pino 2)', hi ? 'HIGH' : 'LOW', ''], ['Tensão na saída', hi ? '3,3' : '0,0', 'V'], ['LED "L" da placa', hi ? 'ACESO' : 'apagado', '']], fx: { dome: { pir: hi }, boardLed: hi ? 1 : 0 }, serial: hi ? 'Movimento detetado!' : 'Sem movimento' };
    },
    explain: ['O PIR deteta a radiação infravermelha (calor) de pessoas e animais em movimento. A cúpula branca é uma lente que divide a zona de deteção em faixas.', 'O módulo já faz todo o trabalho: a saída fica em HIGH quando há movimento e mantém-se assim alguns segundos depois (tempo ajustável num dos potenciómetros do módulo).', 'A saída é de 3,3 V, que o UNO lê como HIGH (acima de 3 V) e que também é segura para um ESP32. Como o módulo impõe sempre HIGH ou LOW, não é preciso resistência de pull-up nem pull-down.'],
    ask: [['Depois de largares o botão, quanto tempo a saída fica em HIGH? Porquê?', 'Cerca de 3 segundos no simulador. O módulo mantém a saída ativa durante um tempo de retenção, ajustável no módulo real.'], ['Porque é que aqui não é necessária uma resistência de pull-up?', 'Porque a saída do módulo nunca fica "no ar": é sempre forçada a HIGH ou a LOW pelo próprio módulo.']],
    code: function () { return 'const int PIR = 2;\n\nvoid setup() {\n  pinMode(PIR, INPUT);             // o módulo já define HIGH/LOW\n  pinMode(LED_BUILTIN, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  if (digitalRead(PIR) == HIGH) {\n    digitalWrite(LED_BUILTIN, HIGH);\n    Serial.println("Movimento detetado!");\n  } else {\n    digitalWrite(LED_BUILTIN, LOW);\n    Serial.println("Sem movimento");\n  }\n  delay(500);\n}'; }
  },
  {
    id: 'buz', icon: '🔊', title: 'Buzzer: gerar sons', sub: 'A função tone() e as frequências',
    pins: ['8', 'GND#2'],
    parts: [{ t: 'buzzer', id: 'bz', x: 0, z: 52, label: 'Buzzer' }],
    wires: [{ a: 'p:8', b: 'x:bz.p', c: '#f59e0b' }, { a: 'x:bz.n', b: 'p:GND#2', c: '#111827' }],
    controls: [{ id: 'f', type: 'range', label: 'Frequência', min: 100, max: 2000, step: 10, val: 440, unit: ' Hz' }, { id: 'on', type: 'hold', label: 'Tocar o som', val: false }],
    run: function (s) {
      var n = ['Lá', 'Lá#', 'Si', 'Dó', 'Dó#', 'Ré', 'Ré#', 'Mi', 'Fá', 'Fá#', 'Sol', 'Sol#'][((Math.round(12 * Math.log(s.f / 440) / Math.LN2) % 12) + 12) % 12];
      return { read: [['Frequência', s.f, 'Hz'], ['Período da onda', f2(1000 / s.f), 'ms'], ['Nota mais próxima', n, '']], fx: { tone: s.on ? s.f : 0 }, serial: s.on ? 'tone(8, ' + s.f + ')' : 'noTone(8)' };
    },
    explain: ['Um buzzer passivo é um pequeno altifalante: faz som quando o pino alterna rapidamente entre HIGH e LOW. O número de alternâncias por segundo é a frequência, em hertz (Hz).', 'A função tone(pino, frequência) gera essa onda quadrada. Frequência mais alta dá som mais agudo. O Lá central são 440 Hz.', 'Um buzzer ativo (com oscilador interno) só precisa de digitalWrite(HIGH), mas toca sempre a mesma nota. Mantém premido o botão para ouvires o som no computador.'],
    ask: [['Qual é a relação entre a frequência e o período da onda?', 'São inversos: período = 1 ÷ frequência. A 500 Hz o período é 2 ms.'], ['O que acontece ao som quando duplicas a frequência?', 'Fica uma oitava mais agudo (a mesma nota, uma oitava acima).']],
    code: function (s) { return 'const int BUZZER = 8;\n\nvoid setup() {\n  pinMode(BUZZER, OUTPUT);\n}\n\nvoid loop() {\n  tone(BUZZER, ' + s.f + ');     // onda quadrada de ' + s.f + ' Hz\n  delay(500);\n  noTone(BUZZER);        // silêncio\n  delay(500);\n}'; }
  },
  {
    id: 'lcd', icon: '📟', title: 'Ecrã LCD por I2C', sub: 'Dois fios de dados: SDA e SCL',
    pins: ['5V', 'A4', 'A5', 'GND#2'],
    parts: [{ t: 'lcd', id: 'lcd', x: 0, z: 54, label: 'LCD 16×2 I2C' }],
    wires: [{ a: 'x:lcd.g', b: 'p:GND#2', c: '#111827' }, { a: 'p:5V', b: 'x:lcd.v', c: '#ef4444' }, { a: 'p:A4', b: 'x:lcd.a', c: '#8b5cf6' }, { a: 'p:A5', b: 'x:lcd.c', c: '#eab308' }],
    controls: [{ id: 'msg', type: 'text', label: 'Texto da 1.ª linha (até 16 letras)', val: 'Ola turma!', max: 16 }],
    run: function (s, t) {
      var l2 = 'Tempo: ' + Math.floor(t % 1000) + ' s';
      return { read: [['Endereço I2C do ecrã', '0x27', ''], ['Fios de dados', 'SDA + SCL', ''], ['Caracteres por linha', '16', '']], fx: { lcd: { lcd: [s.msg, l2] } }, serial: 'LCD: ' + s.msg + ' | ' + l2 };
    },
    explain: ['Um LCD de 16×2 ligado diretamente ocupa pelo menos 6 pinos. Com o adaptador I2C (a plaquinha preta atrás) bastam 4 fios: GND, 5 V, SDA (A4) e SCL (A5).', 'No I2C cada dispositivo tem um endereço. Os adaptadores de LCD costumam ter o endereço 0x27 ou 0x3F. Vários dispositivos podem partilhar os mesmos dois fios.', 'Estes ecrãs não mostram letras acentuadas: escreve "Ola" em vez de "Olá". Se o ecrã acender mas não mostrar texto, roda o potenciómetro de contraste do adaptador.'],
    ask: [['Que função do programa escolhe a coluna e a linha onde se escreve?', 'lcd.setCursor(coluna, linha), a contar do zero.'], ['Porque é que A4 e A5 deixam de poder ser usados como entradas analógicas nesta montagem?', 'Porque no UNO são os pinos SDA e SCL do barramento I2C, que está a ser usado pelo ecrã.']],
    code: function (s) { return '#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\n\nLiquidCrystal_I2C lcd(0x27, 16, 2);   // endereço, colunas, linhas\n\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n  lcd.setCursor(0, 0);               // coluna 0, linha 0\n  lcd.print("' + s.msg.replace(/[\\\\"]/g, '') + '");\n}\n\nvoid loop() {\n  lcd.setCursor(0, 1);               // segunda linha\n  lcd.print("Tempo: ");\n  lcd.print(millis() / 1000);\n  lcd.print(" s ");\n  delay(500);\n}'; }
  }
);

/* Perguntas de exploração das experiências iniciais: [pergunta, resposta] */
var ASK = {
  led: [['Com PWM a 128, que tensão média esperas no pino? Confirma no simulador.', 'Cerca de 2,5 V (128 ÷ 255 × 5 V ≈ 2,51 V).'], ['Calcula a resistência para um LED azul (3,2 V) a 10 mA com 5 V.', 'R = (5 − 3,2) ÷ 0,010 = 180 Ω. Usa-se o valor normalizado igual ou acima: 180 Ω ou 220 Ω.']],
  btn: [['Porque é que o programa testa se a leitura é LOW e não HIGH?', 'Com INPUT_PULLUP o pino está a 5 V em repouso. Premir o botão liga-o ao GND, por isso premido = LOW.'], ['O que aconteceria se usasses pinMode(BOTAO, INPUT) sem resistência externa?', 'O pino ficava flutuante com o botão solto e a leitura variava ao acaso.']],
  pot: [['Que valor devolve analogRead() com o cursor a meio? E a tensão?', 'Cerca de 512 e 2,5 V.'], ['Como convertes a leitura (0 a 1023) num valor de PWM (0 a 255)?', 'Com map(leitura, 0, 1023, 0, 255) ou dividindo por 4.']],
  ldr: [['Quando a luz aumenta, a tensão em A0 sobe ou desce? Porquê?', 'Sobe. A resistência do LDR diminui, por isso fica menos tensão no LDR e mais na resistência de 10 kΩ, que é onde A0 mede.'], ['Se trocasses o LDR e a resistência de posição, o que mudava?', 'A lógica invertia-se: mais luz passava a dar menos tensão em A0.']],
  dht: [['Porque é preciso uma biblioteca para este sensor e não para o LDR?', 'O DHT11 envia os dados em código digital com tempos muito precisos; a biblioteca descodifica-os. O LDR dá apenas uma tensão, que se lê com analogRead().'], ['Para que serve o teste isnan() no código?', 'Deteta leituras falhadas (o resultado "não é um número") para não mostrar valores errados.']],
  sonar: [['Qual é a duração do eco para um obstáculo a 1 metro?', 'Cerca de 5831 µs (100 cm × 2 ÷ 0,0343).'], ['Porque se divide por 2 no cálculo da distância?', 'Porque o som percorre o caminho duas vezes: ida até ao obstáculo e volta.']],
  servo: [['Que largura de impulso corresponde a 90°?', 'Cerca de 1,47 ms com a biblioteca Servo (a meio entre 0,54 ms e 2,4 ms).'], ['Porque é que um servo grande não deve ser alimentado pelo pino de 5 V da placa?', 'Porque pode pedir mais corrente do que a placa fornece, causando quebras de tensão e reinícios. Usa-se uma fonte própria com o GND em comum.']]
};
EXPS.forEach(function (e) { if (!e.ask) e.ask = ASK[e.id]; });
(function () { var ord = ['led', 'sem', 'rgb', 'btn', 'pot', 'ldr', 'lm35', 'dht', 'sonar', 'pir', 'buz', 'servo', 'lcd']; EXPS.sort(function (a, b) { return ord.indexOf(a.id) - ord.indexOf(b.id); }); })();

/* Nomes dos terminais para as tabelas de ligações dos guias */
var TNAME = {
  led: { n: 'LED', a: 'ânodo (perna comprida)', k: 'cátodo (perna curta)' }, res: { n: 'Resistência', a: 'um lado', b: 'outro lado' }, btn: { n: 'Botão', a: 'um terminal', b: 'outro terminal' },
  pot: { n: 'Potenciómetro', a: 'pino de uma ponta', w: 'pino do meio', b: 'pino da outra ponta' }, ldr: { n: 'LDR', a: 'um terminal', b: 'outro terminal' }, dht: { n: 'DHT11', v: 'VCC (+)', d: 'DATA', g: 'GND (−)' },
  sonar: { n: 'HC-SR04', v: 'VCC', t: 'Trig', e: 'Echo', g: 'GND' }, servo: { n: 'Servo', s: 'sinal (laranja)', v: '5 V (vermelho)', g: 'GND (castanho)' }, rgb: { n: 'LED RGB', r: 'vermelho', k: 'cátodo comum (perna comprida)', g: 'verde', b: 'azul' },
  buzzer: { n: 'Buzzer', p: 'positivo (+)', n2: '', n: 'Buzzer' }, pir: { n: 'PIR', v: 'VCC', o: 'OUT', g: 'GND' }, lm35: { n: 'LM35', v: '+Vs (esquerda, face plana para ti)', o: 'Vout (meio)', g: 'GND (direita)' }, lcd: { n: 'LCD I2C', g: 'GND', v: 'VCC', a: 'SDA', c: 'SCL' }
};
function endName(E, ref) {
  var q = ref.split(':'); if (q[0] === 'p') return 'Pino ' + q[1].split('#')[0] + ' do Arduino';
  var m = q[1].split('.'), d = E.parts.filter(function (x) { return x.id === m[0]; })[0], T = TNAME[d.t], nm = T.n + (d.t === 'res' ? ' ' + (d.val === '10k' ? '10 kΩ' : '220 Ω') : '');
  if (d.t === 'led' && d.color) nm += { '#ff3b3b': ' vermelho', '#ffd21f': ' amarelo', '#22e06b': ' verde' }[d.color] || '';
  var tn = d.t === 'buzzer' ? (m[1] === 'p' ? 'positivo (+)' : 'negativo (−)') : T[m[1]];
  return nm + ': ' + tn;
}

/* ---------- Mais temas de programação ---------- */
PROG.splice(4, 0,
  {
    id: 'serial', t: 'Falar com o computador: Serial', h: '<p>A <b>porta série</b> é a conversa entre a placa e o computador pelo cabo USB. No Arduino IDE abre-se o <b>Serial Monitor</b> (ícone da lupa) e escolhe-se a mesma velocidade do <code>Serial.begin()</code>.</p><ul><li><code>Serial.print()</code> envia texto ou valores; <code>Serial.println()</code> muda de linha no fim.</li><li><code>Serial.available()</code> diz quantos caracteres chegaram do computador.</li><li><code>Serial.read()</code> lê um carácter; <code>Serial.parseInt()</code> lê um número inteiro.</li></ul><p>É a principal ferramenta para <b>encontrar erros</b>: imprime o valor das variáveis e vê o que o programa está realmente a fazer.</p>',
    code: '// Comandar o LED a partir do teclado do computador\nvoid setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n  Serial.begin(9600);\n  Serial.println("Escreve L para ligar ou D para desligar");\n}\n\nvoid loop() {\n  if (Serial.available() > 0) {      // chegou alguma coisa?\n    char tecla = Serial.read();      // lê um carácter\n\n    if (tecla == \'L\' || tecla == \'l\') {\n      digitalWrite(LED_BUILTIN, HIGH);\n      Serial.println("LED ligado");\n    } else if (tecla == \'D\' || tecla == \'d\') {\n      digitalWrite(LED_BUILTIN, LOW);\n      Serial.println("LED desligado");\n    }\n  }\n}',
    extra: '<p><b>Se aparecerem símbolos estranhos</b> no Serial Monitor, a velocidade escolhida na janela não é igual à do <code>Serial.begin()</code>.</p>'
  },
  {
    id: 'deb', t: 'Botões a sério: detetar cliques e debounce', h: '<p>Ler se um botão <i>está</i> premido é fácil. Contar <b>quantas vezes</b> foi premido exige detetar a <b>mudança</b> de estado: compara-se a leitura atual com a anterior.</p><p>Há um problema físico: os contactos metálicos do botão <b>ressaltam</b> durante alguns milissegundos (em inglês, <i>bounce</i>). O Arduino é tão rápido que conta vários cliques num só. A solução chama-se <b>debounce</b>: ignorar mudanças durante um pequeno intervalo.</p>',
    code: 'const int BOTAO = 2;\nint anterior = HIGH;             // com INPUT_PULLUP, solto = HIGH\nint cliques = 0;\n\nvoid setup() {\n  pinMode(BOTAO, INPUT_PULLUP);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int atual = digitalRead(BOTAO);\n\n  // Mudou de HIGH para LOW: o botão acabou de ser premido\n  if (anterior == HIGH && atual == LOW) {\n    cliques++;\n    Serial.print("Cliques: ");\n    Serial.println(cliques);\n    delay(50);                   // debounce: espera o ressalto passar\n  }\n  anterior = atual;              // guarda para a próxima volta\n}'
  },
  {
    id: 'arr', t: 'Arrays e ciclos: sequências de LEDs', h: '<p>Um <b>array</b> (vetor) guarda vários valores do mesmo tipo com um só nome. Cada valor tem uma posição, que começa em <b>0</b>. Junto com um ciclo <code>for</code>, evita repetir o mesmo código para cada pino.</p>',
    code: 'const int LEDS[] = {8, 9, 10, 11, 12};    // 5 pinos\nconst int TOTAL = 5;\n\nvoid setup() {\n  for (int i = 0; i < TOTAL; i++) {\n    pinMode(LEDS[i], OUTPUT);              // configura os 5 de uma vez\n  }\n}\n\nvoid loop() {\n  // Luz a correr da esquerda para a direita\n  for (int i = 0; i < TOTAL; i++) {\n    digitalWrite(LEDS[i], HIGH);\n    delay(150);\n    digitalWrite(LEDS[i], LOW);\n  }\n  // ... e de volta\n  for (int i = TOTAL - 2; i > 0; i--) {\n    digitalWrite(LEDS[i], HIGH);\n    delay(150);\n    digitalWrite(LEDS[i], LOW);\n  }\n}',
    extra: '<p>Erro clássico: usar uma posição que não existe (<code>LEDS[5]</code> num array de 5). O C/C++ não avisa e o programa comporta-se de forma imprevisível.</p>'
  },
  {
    id: 'fsm', t: 'Máquina de estados: semáforo sem delay()', h: '<p>O <code>delay()</code> pára tudo: enquanto espera, o programa não lê botões nem sensores. Em projetos reais usa-se <code>millis()</code> e uma <b>máquina de estados</b>: uma variável diz em que estado estamos e quando é altura de mudar.</p><p>Este semáforo muda sozinho, mas reage logo quando um peão carrega no botão.</p>',
    code: 'const int VERMELHO = 12, AMARELO = 11, VERDE = 10, BOTAO = 2;\n\nint estado = 0;                    // 0 = verde, 1 = amarelo, 2 = vermelho\nunsigned long inicio = 0;          // quando começou o estado atual\nconst unsigned long TEMPO[] = {6000, 1500, 4000};\n\nvoid mostrar() {\n  digitalWrite(VERDE, estado == 0);\n  digitalWrite(AMARELO, estado == 1);\n  digitalWrite(VERMELHO, estado == 2);\n}\n\nvoid setup() {\n  pinMode(VERMELHO, OUTPUT);\n  pinMode(AMARELO, OUTPUT);\n  pinMode(VERDE, OUTPUT);\n  pinMode(BOTAO, INPUT_PULLUP);\n  mostrar();\n}\n\nvoid loop() {\n  unsigned long agora = millis();\n\n  // Peão carregou no botão durante o verde: passa já a amarelo\n  if (estado == 0 && digitalRead(BOTAO) == LOW) {\n    estado = 1;\n    inicio = agora;\n    mostrar();\n  }\n\n  // Terminou o tempo do estado atual: avança para o seguinte\n  if (agora - inicio >= TEMPO[estado]) {\n    estado = (estado + 1) % 3;     // 0, 1, 2, 0, 1, 2...\n    inicio = agora;\n    mostrar();\n  }\n}'
  }
);
var DESAFIOS = [
  ['Iniciação', 'SOS em Morse', 'Faz o LED do pino 13 piscar SOS: três sinais curtos, três longos, três curtos, e uma pausa.', 'void ponto() { digitalWrite(13, HIGH); delay(200); digitalWrite(13, LOW); delay(200); }\nvoid traco() { digitalWrite(13, HIGH); delay(600); digitalWrite(13, LOW); delay(200); }\n\nvoid setup() { pinMode(13, OUTPUT); }\n\nvoid loop() {\n  for (int i = 0; i < 3; i++) ponto();\n  for (int i = 0; i < 3; i++) traco();\n  for (int i = 0; i < 3; i++) ponto();\n  delay(2000);\n}'],
  ['Iniciação', 'Respiração', 'Faz um LED no pino 9 aumentar e diminuir de brilho suavemente, sem parar.', 'void setup() { pinMode(9, OUTPUT); }\n\nvoid loop() {\n  for (int b = 0; b <= 255; b++) { analogWrite(9, b); delay(5); }\n  for (int b = 255; b >= 0; b--) { analogWrite(9, b); delay(5); }\n}'],
  ['Iniciação', 'Interruptor', 'Cada clique no botão (pino 2) troca o estado do LED: liga, desliga, liga...', 'int anterior = HIGH;\nbool ligado = false;\n\nvoid setup() { pinMode(2, INPUT_PULLUP); pinMode(13, OUTPUT); }\n\nvoid loop() {\n  int atual = digitalRead(2);\n  if (anterior == HIGH && atual == LOW) {\n    ligado = !ligado;\n    digitalWrite(13, ligado);\n    delay(50);\n  }\n  anterior = atual;\n}'],
  ['Intermédio', 'Regulador de luz', 'Usa o potenciómetro (A0) para controlar o brilho de um LED no pino 9.', 'void setup() { pinMode(9, OUTPUT); }\n\nvoid loop() {\n  int leitura = analogRead(A0);\n  int brilho = map(leitura, 0, 1023, 0, 255);\n  analogWrite(9, brilho);\n}'],
  ['Intermédio', 'Luz de presença', 'Acende o LED apenas quando está escuro (LDR em A0) E há movimento (PIR no pino 2).', 'void setup() { pinMode(2, INPUT); pinMode(13, OUTPUT); }\n\nvoid loop() {\n  bool escuro = analogRead(A0) < 300;\n  bool movimento = digitalRead(2) == HIGH;\n  digitalWrite(13, escuro && movimento);\n  delay(100);\n}'],
  ['Intermédio', 'Sensor de estacionamento', 'Com o HC-SR04 e o buzzer: quanto mais perto o obstáculo, mais rápidos os apitos. Abaixo de 10 cm, som contínuo.', 'const int TRIG = 9, ECHO = 10, BUZZER = 8;\n\nfloat medir() {\n  digitalWrite(TRIG, LOW); delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH); delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  return pulseIn(ECHO, HIGH) * 0.0343 / 2;\n}\n\nvoid setup() { pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT); pinMode(BUZZER, OUTPUT); }\n\nvoid loop() {\n  float d = medir();\n  if (d < 10) { tone(BUZZER, 1000); }\n  else if (d < 100) {\n    tone(BUZZER, 1000); delay(50); noTone(BUZZER);\n    delay(d * 5);                 // pausa proporcional à distância\n  } else { noTone(BUZZER); delay(100); }\n}'],
  ['Intermédio', 'Termómetro com alarme', 'Mostra a temperatura do LM35 no Serial Monitor e acende o LED vermelho acima de 30 °C.', 'void setup() { pinMode(12, OUTPUT); Serial.begin(9600); }\n\nvoid loop() {\n  float t = analogRead(A0) * 5.0 / 1023.0 * 100.0;\n  Serial.println(t, 1);\n  digitalWrite(12, t > 30.0);\n  delay(1000);\n}'],
  ['Avançado', 'Estação meteorológica', 'Mostra a temperatura e a humidade do DHT11 no LCD I2C, atualizando de 2 em 2 segundos.', '#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\n#include <DHT.h>\n\nLiquidCrystal_I2C lcd(0x27, 16, 2);\nDHT dht(2, DHT11);\n\nvoid setup() { lcd.init(); lcd.backlight(); dht.begin(); }\n\nvoid loop() {\n  float t = dht.readTemperature(), h = dht.readHumidity();\n  lcd.setCursor(0, 0); lcd.print("Temp: "); lcd.print(t, 1); lcd.print(" C  ");\n  lcd.setCursor(0, 1); lcd.print("Hum:  "); lcd.print(h, 0); lcd.print(" %  ");\n  delay(2000);\n}'],
  ['Avançado', 'Cancela automática', 'Quando o HC-SR04 deteta um carro a menos de 20 cm, o servo abre a cancela (90°) durante 3 segundos e volta a fechar (0°).', '#include <Servo.h>\nconst int TRIG = 7, ECHO = 6;\nServo cancela;\n\nfloat medir() {\n  digitalWrite(TRIG, LOW); delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH); delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  return pulseIn(ECHO, HIGH) * 0.0343 / 2;\n}\n\nvoid setup() { pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT); cancela.attach(9); cancela.write(0); }\n\nvoid loop() {\n  if (medir() < 20) { cancela.write(90); delay(3000); cancela.write(0); delay(500); }\n  delay(100);\n}'],
  ['Avançado', 'Semáforo com peões', 'Adapta a máquina de estados do tema 8: acrescenta LEDs de peões (verde/vermelho) e um aviso sonoro enquanto os peões têm verde.', 'Ponto de partida: o código do tema "Máquina de estados". Acrescentar dois pinos para os LEDs dos peões, atualizados em mostrar() (peões verde apenas quando estado == 2), e tone()/noTone() no mesmo sítio. Avaliar sobretudo a ausência de delay() no loop().']
];
PROG.push({ id: 'des', t: 'Desafios para praticar', h: '<p>Dez desafios por ordem de dificuldade. Usa o separador <b>Sensores</b> para confirmar as ligações e escreve o código no Arduino IDE. As soluções estão no guia do professor.</p>', des: true });

/* ---------- Guia técnico ---------- */
var GUIA = [
  { t: 'Regras de ouro da eletricidade', rows: [['Corrente por pino', 'UNO/Mega: 20 mA recomendados (40 mA máx. absoluto). ESP32: ~20 mA. ESP8266: 12 mA.'], ['Corrente total do chip', 'UNO: 200 mA somando todos os pinos. Para motores, relés e fitas de LED usa-se um transístor ou módulo próprio e alimentação externa.'], ['Tensão nos pinos', 'Nunca acima da tensão da placa: 5 V no UNO/Mega, 3,3 V nos ESP. Nunca tensões negativas.'], ['LED', 'Sempre com resistência em série (220 Ω a 1 kΩ).'], ['GND comum', 'O GND de todas as fontes, sensores e placas tem de estar ligado entre si.'], ['Curto-circuito', 'Nunca ligar um pino de saída em HIGH diretamente ao GND, nem 5 V ao GND.'], ['Montar com a placa desligada', 'Retirar o cabo USB antes de alterar ligações.']] },
  { t: 'Alimentar a placa', rows: [['Cabo USB', '5 V, até ~500 mA. Suficiente para a placa e alguns sensores.'], ['Jack ou VIN (UNO/Mega)', '7 a 12 V. O regulador baixa para 5 V e aquece com tensões altas.'], ['Pino 5 V como entrada', 'Só com uma fonte de 5 V bem regulada: este pino não passa pelo regulador nem tem proteção.'], ['Pilha de 9 V', 'Funciona, mas dura pouco. Preferir 6 pilhas AA ou um powerbank USB.'], ['ESP32 / ESP8266', '5 V por USB ou no pino VIN. O Wi-Fi tem picos de consumo: cabos USB fracos causam reinícios.'], ['Servos e motores', 'Fonte separada (por exemplo 4 pilhas AA) com o GND ligado ao GND da placa.']] },
  { t: 'Sensores e módulos mais usados', head: ['Componente', 'Tipo de sinal', 'Alimentação', 'Biblioteca'], rows: [['Botão', 'Digital', 'n/a (com pull-up)', 'Não'], ['Potenciómetro 10 kΩ', 'Analógico', '5 V ou 3,3 V', 'Não'], ['LDR + 10 kΩ', 'Analógico', '5 V ou 3,3 V', 'Não'], ['LM35', 'Analógico (10 mV/°C)', '4 a 30 V', 'Não'], ['DHT11 / DHT22', 'Digital, 1 fio', '3,3 a 5 V', 'DHT sensor library'], ['HC-SR04', 'Digital (Trig + Echo de 5 V)', '5 V', 'Não (pulseIn)'], ['PIR HC-SR501', 'Digital (saída de 3,3 V)', '5 a 20 V', 'Não'], ['Servo SG90', 'Impulsos (50 Hz)', '5 V', 'Servo'], ['Buzzer passivo', 'Onda quadrada', 'pino', 'Não (tone)'], ['LCD 16×2 com I2C', 'I2C (0x27 ou 0x3F)', '5 V', 'LiquidCrystal_I2C'], ['Relé (módulo)', 'Digital', '5 V', 'Não'], ['Leitor RFID RC522', 'SPI', '3,3 V (não 5 V!)', 'MFRC522']] },
  { t: 'Erros frequentes e soluções', head: ['Sintoma', 'Causa provável', 'Solução'], rows: [['A porta COM não aparece no IDE', 'Cabo USB só de carga, ou falta o controlador (driver) CH340/CP2102', 'Trocar de cabo; instalar o controlador do conversor USB'], ['"avrdude: stk500_recv(): programmer is not responding"', 'Placa ou porta errada, ou algo ligado aos pinos 0 e 1', 'Escolher a placa e a porta em Ferramentas; desligar os fios dos pinos 0 e 1 durante o carregamento'], ['ESP32 fica em "Connecting....."', 'A placa não entrou em modo de programação', 'Manter premido o botão BOOT até começar a carregar'], ['"expected \';\' before..."', 'Falta um ponto e vírgula na linha anterior', 'Ver a linha acima da indicada no erro'], ['"\'x\' was not declared in this scope"', 'Variável não declarada, erro de escrita ou maiúsculas trocadas', 'Declarar a variável; o C/C++ distingue maiúsculas de minúsculas'], ['Serial Monitor com símbolos estranhos', 'Velocidade diferente do Serial.begin()', 'Escolher a mesma velocidade (por exemplo 9600)'], ['Botão com leituras ao acaso', 'Entrada flutuante', 'Usar INPUT_PULLUP ou uma resistência de 10 kΩ'], ['LED não acende', 'LED invertido, falta de GND ou pino errado', 'Rodar o LED; confirmar o GND e o número do pino'], ['Sensor devolve sempre 0 ou 1023', 'Fio solto ou pino analógico errado', 'Rever as ligações do divisor de tensão'], ['A placa reinicia quando o motor arranca', 'Quebra de tensão por excesso de corrente', 'Alimentar o motor com fonte própria e GND comum'], ['DHT devolve "nan"', 'Pino errado, falta de pull-up ou leituras demasiado rápidas', 'Confirmar o pino; esperar 2 s entre leituras'], ['LCD aceso mas sem texto', 'Contraste mal ajustado ou endereço I2C errado', 'Rodar o potenciómetro do adaptador; experimentar 0x3F']] },
  { t: 'Glossário', rows: [['ADC', 'Conversor analógico-digital: transforma uma tensão num número.'], ['Baud', 'Velocidade da comunicação série, em bits por segundo.'], ['Biblioteca', 'Código pronto a usar que se junta ao programa com #include.'], ['Bootloader', 'Pequeno programa gravado na placa que recebe o teu sketch pelo USB.'], ['Compilar', 'Traduzir o código C/C++ para a linguagem do microcontrolador.'], ['Duty cycle', 'Percentagem do tempo em que um sinal PWM está em HIGH.'], ['GPIO', 'Pino de entrada/saída de uso geral.'], ['I2C / SPI / UART', 'Três formas de comunicação entre a placa e outros dispositivos.'], ['Microcontrolador', 'Computador completo num só chip: processador, memória e pinos.'], ['Pull-up / Pull-down', 'Resistência que garante um nível definido (HIGH ou LOW) numa entrada.'], ['PWM', 'Modulação por largura de impulso: simular valores intermédios ligando e desligando depressa.'], ['Shield', 'Placa que encaixa por cima do Arduino para lhe dar novas funções.'], ['Sketch', 'Nome dado a um programa Arduino (ficheiro .ino).'], ['Upload', 'Carregar o programa compilado para a placa.']] }
];
