/* Dados das placas: pinos, componentes e especificações. Unidades em mm. */
var TAGS = {
  power:   { n: 'Alimentação',  c: '#ef4444', d: 'Pinos que fornecem ou recebem energia (5 V, 3,3 V, VIN).' },
  gnd:     { n: 'GND (massa)',  c: '#7c8aa0', d: 'Referência de 0 V. Todos os circuitos têm de partilhar o GND.' },
  digital: { n: 'Digital',      c: '#3b82f6', d: 'Só dois estados: HIGH ou LOW. digitalWrite() e digitalRead().' },
  pwm:     { n: 'PWM (~)',      c: '#f59e0b', d: 'Saída "quase analógica": liga e desliga muito depressa. analogWrite().' },
  analog:  { n: 'Analógico',    c: '#22c55e', d: 'Entradas que medem tensão com o conversor ADC. analogRead().' },
  i2c:     { n: 'I2C',          c: '#8b5cf6', d: 'Barramento de 2 fios (SDA dados, SCL relógio) para vários sensores e ecrãs.' },
  spi:     { n: 'SPI',          c: '#d946ef', d: 'Barramento rápido de 4 fios (MOSI, MISO, SCK, SS): cartões SD, ecrãs, RFID.' },
  uart:    { n: 'Série (UART)', c: '#06b6d4', d: 'Comunicação série (RX recebe, TX transmite). Serial Monitor e módulos.' },
  int:     { n: 'Interrupção',  c: '#fb7185', d: 'Pinos que conseguem interromper o programa quando o sinal muda.' },
  touch:   { n: 'Toque',        c: '#84cc16', d: 'Sensores capacitivos do ESP32: detetam o toque de um dedo. touchRead().' },
  dac:     { n: 'DAC',          c: '#f97316', d: 'Saída analógica verdadeira (0 a 3,3 V) do ESP32. dacWrite().' },
  special: { n: 'Especial',     c: '#cbd5e1', d: 'Reset, referências e pinos de arranque.' },
  nc:      { n: 'Reservado',    c: '#475569', d: 'Pinos sem ligação ou reservados à memória interna.' }
};

function seq(a, b) { var r = []; for (var i = a; a <= b ? i <= b : i >= b; i += a <= b ? 1 : -1) r.push(String(i)); return r; }

/* ---------- Pinos das placas AVR (UNO e Mega) ---------- */
function avrInfo(label, B) {
  var V = '5 V', CUR = '20 mA recomendados por pino (40 mA é o máximo absoluto)';
  var p = { tags: [], name: label, desc: [], volt: '', cur: '', code: '' };
  var fixed = {
    'NC': { tags: ['nc'], name: 'Sem ligação', volt: 'n/a', cur: 'n/a', desc: ['Este pino não está ligado a nada. Existe apenas para alinhar os shields.'] },
    'IOREF': { tags: ['special'], name: 'IOREF: referência de tensão', volt: '5 V', cur: 'só referência', desc: ['Indica aos shields a tensão de trabalho da placa (5 V nesta placa). Assim um shield sabe se deve trabalhar a 5 V ou a 3,3 V.'] },
    'RESET': { tags: ['special'], name: 'RESET: reiniciar', volt: '5 V em repouso', cur: 'n/a', desc: ['Ligado a 5 V por uma resistência de pull-up interna da placa. Se o ligares a GND, o microcontrolador reinicia e o programa recomeça no setup().', 'É o mesmo que carregar no botão RESET.'] },
    '3V3': { tags: ['power'], name: 'Saída de 3,3 V', volt: '3,3 V', cur: 'máx. 50 mA', desc: ['Saída do regulador de 3,3 V da placa. Serve para alimentar sensores e módulos de 3,3 V.', 'Atenção: só fornece 50 mA. Não chega para um módulo Wi-Fi ESP.'] },
    '5V': { tags: ['power'], name: 'Saída de 5 V', volt: '5 V', cur: 'até ~500 mA por USB', desc: ['Saída regulada de 5 V. É daqui que se alimentam a maioria dos sensores (DHT11, HC-SR04, potenciómetros).', 'Por USB o limite é ~500 mA. Com fonte externa depende do regulador e do calor que ele dissipa.'] },
    'GND': { tags: ['gnd'], name: 'GND: massa (0 V)', volt: '0 V', cur: 'retorno da corrente', desc: ['É a referência de 0 V. Toda a corrente que sai de um pino tem de regressar pelo GND.', 'Regra de ouro: o GND do sensor e o GND da placa têm de estar sempre ligados entre si.'] },
    'VIN': { tags: ['power'], name: 'VIN: entrada de alimentação', volt: '7 a 12 V', cur: 'depende da fonte', desc: ['Está ligado diretamente à ficha de alimentação (jack). Podes alimentar a placa por aqui com 7 a 12 V, ou ir aqui buscar a tensão da fonte externa.', 'Cuidado: nunca ligues mais de 12 V e respeita a polaridade.'] },
    'AREF': { tags: ['special'], name: 'AREF: referência analógica', volt: '0 a 5 V', cur: 'só referência', desc: ['Permite definir a tensão máxima medida pelo analogRead(). Por defeito a referência são os 5 V da placa.', 'Usa-se com analogReference(EXTERNAL) para medições mais precisas.'], code: 'analogReference(EXTERNAL);' }
  };
  if (fixed[label]) { var f = fixed[label]; for (var k in f) p[k] = f[k]; return p; }
  if (label === 'SDA' || label === 'SCL') {
    var alt = B.id === 'uno' ? (label === 'SDA' ? 'A4' : 'A5') : (label === 'SDA' ? '20' : '21');
    p.tags = ['i2c']; p.name = label + ' (I2C)'; p.volt = V; p.cur = CUR;
    p.desc = [(label === 'SDA' ? 'SDA: linha de dados' : 'SCL: linha de relógio') + ' do barramento I2C. É o mesmo sinal do pino ' + alt + '.', 'No I2C vários dispositivos (ecrã LCD, sensor BMP280, relógio RTC) partilham os mesmos 2 fios. Cada um tem o seu endereço.'];
    p.code = '#include <Wire.h>\nWire.begin();';
    return p;
  }
  var an = /^A(\d+)$/.exec(label);
  if (an) {
    var i = +an[1], dn = B.aBase + i;
    p.tags = ['analog', 'digital']; p.name = 'Entrada analógica ' + label; p.volt = '0 a 5 V'; p.cur = CUR;
    p.desc = ['Mede uma tensão entre 0 e 5 V e converte-a num número de 0 a 1023 (ADC de 10 bits). Cada degrau vale cerca de 4,9 mV.', 'Também pode ser usado como pino digital normal (é o pino ' + dn + ').'];
    p.code = 'int valor = analogRead(' + label + ');      // 0 a 1023\nfloat tensao = valor * 5.0 / 1023.0;';
    if (B.id === 'uno' && (i === 4 || i === 5)) { p.tags.push('i2c'); p.desc.push('Também é o ' + (i === 4 ? 'SDA (dados)' : 'SCL (relógio)') + ' do barramento I2C. Se usares I2C, não o uses como entrada analógica.'); }
    return p;
  }
  var n = +label;
  p.tags = ['digital']; p.name = 'Pino digital ' + n; p.volt = '0 V (LOW) ou 5 V (HIGH)'; p.cur = CUR;
  p.desc = ['Pode ser entrada ou saída, conforme o pinMode(). Como saída: HIGH = 5 V e LOW = 0 V. Como entrada: lê HIGH acima de ~3 V e LOW abaixo de ~1,5 V.'];
  p.code = 'pinMode(' + n + ', OUTPUT);\ndigitalWrite(' + n + ', HIGH);';
  if (B.pwm.indexOf(n) >= 0) {
    p.tags.push('pwm'); p.name += ' (PWM ~)';
    p.desc.push('PWM: analogWrite(' + n + ', 0 a 255) liga e desliga o pino muito depressa (' + (B.pwmFast.indexOf(n) >= 0 ? '980' : '490') + ' Hz). O valor define a percentagem de tempo em HIGH, o que dá uma tensão média entre 0 e 5 V. Serve para regular o brilho de LEDs e a velocidade de motores.');
    p.code = 'pinMode(' + n + ', OUTPUT);\nanalogWrite(' + n + ', 128);   // 50 %';
  }
  if (B.uart[n]) { p.tags.push('uart'); p.name += ' · ' + B.uart[n]; p.desc.push('Porta série ' + B.uart[n] + (n < 2 ? '. É usada pelo cabo USB para carregar o programa e pelo Serial Monitor. Evita ligar sensores aqui, porque atrapalham o carregamento.' : '. Porta série extra, livre para módulos GPS, Bluetooth ou outro Arduino.')); if (n < 2) p.code = 'Serial.begin(9600);\nSerial.println("Olá!");'; }
  if (B.intr[n] !== undefined) { p.tags.push('int'); p.desc.push('Interrupção externa INT' + B.intr[n] + ': o programa reage de imediato quando o sinal muda, sem ter de estar sempre a verificar.'); if (!B.uart[n] && B.pwm.indexOf(n) < 0) p.code = 'attachInterrupt(digitalPinToInterrupt(' + n + '), contar, RISING);'; }
  if (B.spi[n]) { p.tags.push('spi'); p.name += ' · ' + B.spi[n]; p.desc.push('SPI: ' + { SS: 'SS (seleção do dispositivo)', MOSI: 'MOSI (dados da placa para o dispositivo)', MISO: 'MISO (dados do dispositivo para a placa)', SCK: 'SCK (relógio)' }[B.spi[n]] + '.'); }
  if (B.i2c && B.i2c[n]) { p.tags.push('i2c'); p.name += ' · ' + B.i2c[n]; p.desc.push('I2C: ' + (B.i2c[n] === 'SDA' ? 'SDA (dados)' : 'SCL (relógio)') + '.'); }
  if (n === 13) p.desc.push('Está ligado ao LED "L" da placa (LED_BUILTIN). É por isso que o exemplo Blink funciona sem ligar nada.');
  return p;
}

/* ---------- Pinos ESP32 ---------- */
var ESP32_MAP = {
  'VIN': { tags: ['power'], name: 'VIN: entrada de 5 V', volt: '5 V (até ~12 V)', cur: 'depende da fonte', desc: ['Entrada de alimentação. Quando a placa está ligada por USB, este pino tem os 5 V do USB.', 'O regulador da placa transforma esta tensão nos 3,3 V que o ESP32 usa.'] },
  '3V3': { tags: ['power'], name: 'Saída de 3,3 V', volt: '3,3 V', cur: 'algumas centenas de mA', desc: ['Saída do regulador de 3,3 V. É a tensão de trabalho do ESP32.', 'Alimenta os sensores de 3,3 V a partir daqui.'] },
  'GND': { tags: ['gnd'], name: 'GND: massa (0 V)', volt: '0 V', cur: 'retorno da corrente', desc: ['Referência de 0 V. Tem de estar ligada ao GND de todos os sensores.'] },
  'EN': { tags: ['special'], name: 'EN: ativar / reset', volt: '3,3 V em repouso', cur: 'n/a', desc: ['Enable. Ligado a GND desliga o chip. Ao voltar a 3,3 V a placa reinicia. É o que faz o botão EN.'] }
};
var ESP32_GPIO = {
  1: ['TX0', ['uart'], 'TX da porta série principal (USB). Evita usar.'], 3: ['RX0', ['uart'], 'RX da porta série principal (USB). Evita usar.'],
  2: ['', ['analog', 'touch', 'special'], 'Ligado ao LED azul da placa. Pino de arranque: tem de estar em LOW ou desligado para carregar o programa.'],
  4: ['', ['analog', 'touch'], ''], 5: ['SS', ['spi', 'special'], 'SS do barramento SPI por defeito. Pino de arranque: emite um sinal PWM breve quando a placa liga.'],
  12: ['', ['analog', 'touch', 'special'], 'Pino de arranque: se estiver em HIGH quando a placa liga, o arranque falha. Evita para botões com pull-up.'],
  13: ['', ['analog', 'touch'], ''], 14: ['', ['analog', 'touch'], 'Emite um sinal PWM breve no arranque.'],
  15: ['', ['analog', 'touch', 'special'], 'Pino de arranque: emite um sinal PWM breve quando a placa liga.'],
  16: ['RX2', ['uart'], 'RX da segunda porta série (Serial2), livre para módulos.'], 17: ['TX2', ['uart'], 'TX da segunda porta série (Serial2), livre para módulos.'],
  18: ['SCK', ['spi'], 'Relógio do barramento SPI por defeito.'], 19: ['MISO', ['spi'], 'MISO do barramento SPI por defeito.'], 23: ['MOSI', ['spi'], 'MOSI do barramento SPI por defeito.'],
  21: ['SDA', ['i2c'], 'SDA (dados) do barramento I2C por defeito.'], 22: ['SCL', ['i2c'], 'SCL (relógio) do barramento I2C por defeito.'],
  25: ['', ['analog', 'dac'], 'DAC1: saída analógica verdadeira com dacWrite(25, 0 a 255).'], 26: ['', ['analog', 'dac'], 'DAC2: saída analógica verdadeira com dacWrite(26, 0 a 255).'],
  27: ['', ['analog', 'touch'], ''], 32: ['', ['analog', 'touch'], ''], 33: ['', ['analog', 'touch'], ''],
  34: ['', ['analog'], ''], 35: ['', ['analog'], ''], 36: ['VP', ['analog'], ''], 39: ['VN', ['analog'], '']
};
var ADC2 = [0, 2, 4, 12, 13, 14, 15, 25, 26, 27];
function esp32Info(label) {
  if (ESP32_MAP[label]) return JSON.parse(JSON.stringify(ESP32_MAP[label]));
  var alias = { 'VP': 36, 'VN': 39, 'TX0': 1, 'RX0': 3, 'TX2': 17, 'RX2': 16 };
  var n = alias[label] !== undefined ? alias[label] : +label, g = ESP32_GPIO[n], inOnly = n >= 34;
  var p = { tags: [], name: 'GPIO ' + n + (g[0] ? ' · ' + g[0] : ''), desc: [], volt: '0 V (LOW) ou 3,3 V (HIGH)', cur: '~20 mA recomendados (40 mA máx. absoluto)', code: '' };
  if (inOnly) { p.tags = ['digital'].concat(g[1]); p.desc.push('Só funciona como ENTRADA. Não tem pull-up nem pull-down internos, por isso um botão aqui precisa de resistência externa.'); p.cur = 'só entrada'; }
  else { p.tags = ['digital', 'pwm'].concat(g[1]); p.desc.push('Entrada ou saída digital a 3,3 V. No ESP32 quase todos os pinos de saída conseguem gerar PWM.'); }
  if (g[1].indexOf('analog') >= 0) p.desc.push('Entrada analógica de 12 bits: analogRead() devolve 0 a 4095 para 0 a 3,3 V.' + (ADC2.indexOf(n) >= 0 ? ' Pertence ao ADC2, que NÃO funciona enquanto o Wi-Fi está ligado.' : ' Pertence ao ADC1, que funciona sempre, mesmo com Wi-Fi.'));
  if (g[1].indexOf('touch') >= 0) p.desc.push('Sensor de toque capacitivo: touchRead(' + n + ') baixa de valor quando lhe tocas com o dedo.');
  if (g[2]) p.desc.push(g[2]);
  p.desc.push('Atenção: o ESP32 não tolera 5 V nos pinos. Um sinal de 5 V pode queimá-lo.');
  p.code = inOnly ? 'int valor = analogRead(' + n + ');   // 0 a 4095' : 'pinMode(' + n + ', OUTPUT);\ndigitalWrite(' + n + ', HIGH);   // 3,3 V';
  return p;
}

/* ---------- Pinos ESP8266 NodeMCU ---------- */
var NODE_D = {
  'D0': [16, [], 'Não tem PWM, I2C nem interrupções. Usa-se para acordar a placa do sono profundo (ligado a RST). HIGH no arranque.'],
  'D1': [5, ['i2c'], 'SCL (relógio) do I2C por defeito. É um dos pinos mais seguros para usar.'],
  'D2': [4, ['i2c'], 'SDA (dados) do I2C por defeito. É um dos pinos mais seguros para usar.'],
  'D3': [0, ['special'], 'Ligado ao botão FLASH. Pino de arranque: se estiver em LOW quando a placa liga, entra em modo de programação.'],
  'D4': [2, ['special'], 'Ligado ao LED azul do módulo (acende com LOW). Pino de arranque: tem de estar em HIGH quando a placa liga.'],
  'D5': [14, ['spi'], 'SCK (relógio) do SPI.'], 'D6': [12, ['spi'], 'MISO do SPI.'], 'D7': [13, ['spi'], 'MOSI do SPI.'],
  'D8': [15, ['spi', 'special'], 'SS do SPI. Pino de arranque: tem de estar em LOW quando a placa liga (tem pull-down na placa).'],
  'RX': [3, ['uart'], 'RX da porta série (USB). Evita usar.'], 'TX': [1, ['uart'], 'TX da porta série (USB). Evita usar.']
};
function nodeInfo(label) {
  var m = {
    'VIN': { tags: ['power'], name: 'VIN: entrada de 5 V', volt: '5 V', cur: 'depende da fonte', desc: ['Entrada de alimentação. Com o cabo USB ligado tem os 5 V do USB.'] },
    '3V3': { tags: ['power'], name: 'Saída de 3,3 V', volt: '3,3 V', cur: 'algumas centenas de mA', desc: ['Saída do regulador de 3,3 V, a tensão de trabalho do ESP8266.'] },
    'GND': { tags: ['gnd'], name: 'GND: massa (0 V)', volt: '0 V', cur: 'retorno da corrente', desc: ['Referência de 0 V. Tem de estar ligada ao GND de todos os sensores.'] },
    'RST': { tags: ['special'], name: 'RST: reset', volt: '3,3 V em repouso', cur: 'n/a', desc: ['Ligado a GND reinicia a placa.'] },
    'EN': { tags: ['special'], name: 'EN: ativar chip', volt: '3,3 V em repouso', cur: 'n/a', desc: ['Enable. Ligado a GND desliga o chip.'] },
    'A0': { tags: ['analog'], name: 'A0: a única entrada analógica', volt: '0 a 3,3 V', cur: 'só entrada', desc: ['O ESP8266 só tem UMA entrada analógica, de 10 bits (0 a 1023).', 'O chip mede 0 a 1 V, mas a placa NodeMCU tem um divisor de tensão que permite ligar até 3,3 V.'], code: 'int valor = analogRead(A0);   // 0 a 1023' },
    'RSV': { tags: ['nc'], name: 'Reservado', volt: 'n/a', cur: 'n/a', desc: ['Pino reservado. Não ligar.'] }
  };
  if (m[label]) return m[label];
  if (/^(SD\d|CMD|CLK)$/.test(label)) return { tags: ['nc'], name: label + ': memória flash', volt: '3,3 V', cur: 'n/a', desc: ['Pino ligado à memória flash interna do módulo, onde fica guardado o programa. Não deve ser usado nos teus circuitos.'] };
  var d = NODE_D[label], isU = d[1].indexOf('uart') >= 0;
  var p = { tags: ['digital'].concat(label === 'D0' ? [] : ['pwm']).concat(d[1]), name: label + ' = GPIO ' + d[0], volt: '0 V (LOW) ou 3,3 V (HIGH)', cur: '12 mA no máximo', desc: [], code: 'pinMode(' + label + ', OUTPUT);\ndigitalWrite(' + label + ', HIGH);   // 3,3 V' };
  p.desc.push('No programa podes escrever ' + label + ' ou o número do GPIO (' + d[0] + '). Os números impressos na placa NÃO são os números dos GPIO, o que confunde muita gente.');
  p.desc.push(d[2]);
  if (!isU) p.desc.push('Atenção: trabalha a 3,3 V e fornece pouca corrente (12 mA). Um LED precisa sempre de resistência.');
  return p;
}

/* ---------- Componentes comuns ---------- */
var C = {
  usbB: function (x, y) { return { id: 'usb', name: 'Ficha USB', shape: 'box', x: x, y: y, w: 16, d: 12, h: 10.8, color: '#c9ced6', metal: 1, desc: ['Liga a placa ao computador. Serve para três coisas: alimentar a placa com 5 V, carregar o programa (upload) e trocar mensagens com o Serial Monitor.', 'O USB fornece no máximo cerca de 500 mA. A placa tem um fusível rearmável que protege a porta do computador.'] }; },
  jack: function (x, y) { return { id: 'jack', name: 'Ficha de alimentação (jack)', shape: 'box', x: x, y: y, w: 14, d: 9, h: 10.9, color: '#1b1d22', desc: ['Entrada para um transformador ou pilha de 9 V. Tensão recomendada: 7 a 12 V, com o positivo no centro.', 'Abaixo de 7 V o pino de 5 V pode ficar instável. Acima de 12 V o regulador aquece demasiado.'] }; },
  reg: function (x, y, v) { return { id: 'reg', name: 'Regulador de tensão', shape: 'box', x: x, y: y, w: 6.5, d: 3.6, h: 1.7, color: '#22252b', desc: ['Transforma a tensão de entrada numa tensão estável de ' + v + '. Sem ele, o microcontrolador queimava com 9 V ou 12 V.', 'A tensão a mais é transformada em calor. Por isso o regulador aquece quando a entrada é alta ou quando se pede muita corrente.'] }; },
  led: function (id, x, y, col, name, desc) { return { id: id, name: name, shape: 'led', x: x, y: y, w: 1.8, d: 1, h: 0.8, color: col, desc: desc }; },
  btn: function (id, x, y, name, desc, col) { return { id: id, name: name, shape: 'btn', x: x, y: y, w: 5.5, d: 5.5, h: 2.4, color: col || '#d7dbe2', desc: desc }; }
};

/* ---------- Placas ---------- */
var BOARDS = {};

BOARDS.uno = {
  id: 'uno', name: 'Arduino UNO R3', short: 'UNO', tagline: 'A placa clássica para começar', L: 68.6, W: 53.4, pcb: '#0e7c86', female: true,
  pwm: [3, 5, 6, 9, 10, 11], pwmFast: [5, 6], uart: { 0: 'RX', 1: 'TX' }, intr: { 2: 0, 3: 1 }, spi: { 10: 'SS', 11: 'MOSI', 12: 'MISO', 13: 'SCK' }, aBase: 14,
  info: avrInfo,
  headers: [
    { x: 18.796, y: 50.8, dx: 2.54, dy: 0, lab: 'down', labels: ['SCL', 'SDA', 'AREF', 'GND'].concat(seq(13, 8)) },
    { x: 45.72, y: 50.8, dx: 2.54, dy: 0, lab: 'down', labels: seq(7, 0) },
    { x: 27.94, y: 2.54, dx: 2.54, dy: 0, lab: 'up', labels: ['NC', 'IOREF', 'RESET', '3V3', '5V', 'GND', 'GND', 'VIN'] },
    { x: 50.8, y: 2.54, dx: 2.54, dy: 0, lab: 'up', labels: ['A0', 'A1', 'A2', 'A3', 'A4', 'A5'] }
  ],
  silk: [{ t: 'DIGITAL (PWM ~)', x: 43, y: 42.2, s: 1.7 }, { t: 'POWER', x: 36.8, y: 11.2, s: 1.7 }, { t: 'ANALOG IN', x: 57.2, y: 11.2, s: 1.7 }, { t: 'UNO', x: 47, y: 31.5, s: 6.2, b: 1 }, { t: 'modelo didático', x: 47, y: 26.3, s: 1.6 }],
  holes: [[14, 2.5], [15.3, 50.7], [66.1, 7.6], [66.1, 35.5]],
  comps: [
    C.usbB(2, 38.5), C.jack(4.5, 7.5), C.reg(18, 8.5, '5 V'),
    { id: 'mcu', name: 'Microcontrolador ATmega328P', shape: 'dip', x: 46.5, y: 17.2, w: 35.5, d: 7.6, h: 3.8, color: '#17181c', label: 'ATmega328P', desc: ['É o "cérebro" da placa: um pequeno computador completo num só chip. Tem processador, memória e os circuitos que controlam os pinos.', 'Memória: 32 KB de Flash (onde fica o programa), 2 KB de SRAM (variáveis) e 1 KB de EEPROM (dados que ficam guardados sem energia). Trabalha a 16 MHz.', 'No UNO o chip está num suporte e pode ser substituído se queimar.'] },
    { id: 'usbchip', name: 'Conversor USB-Série (ATmega16U2)', shape: 'box', x: 21.5, y: 37.5, w: 5.5, d: 5.5, h: 1.1, color: '#17181c', label: '16U2', desc: ['Traduz a linguagem do USB do computador para a comunicação série (pinos 0 RX e 1 TX) que o ATmega328P entende.', 'É por aqui que o programa chega ao microcontrolador e que as mensagens do Serial.print() chegam ao computador.'] },
    { id: 'xtal', name: 'Oscilador de 16 MHz', shape: 'box', x: 14.5, y: 29.2, w: 10.5, d: 3.8, h: 3.4, color: '#c9ced6', metal: 1, label: '16.000', desc: ['É o "relógio" da placa: marca o ritmo a 16 milhões de impulsos por segundo. Cada instrução do programa avança ao compasso deste relógio.', 'É graças a ele que delay(1000) demora mesmo um segundo.'] },
    { id: 'caps', name: 'Condensadores', shape: 'cyl', x: 17, y: 18.5, w: 6.3, d: 6.3, h: 6, color: '#2b2f36', twin: 7.2, desc: ['Funcionam como pequenos reservatórios de energia: alisam a tensão de alimentação e absorvem picos e quebras rápidas.'] },
    C.btn('reset', 6.2, 49.6, 'Botão RESET', ['Reinicia o microcontrolador: o programa volta ao início e o setup() corre outra vez.', 'Não apaga o programa. O programa fica guardado na memória Flash mesmo sem energia.'], '#d64545'),
    { id: 'icsp', name: 'Conector ICSP', shape: 'icsp', x: 64.8, y: 27.4, w: 5.2, d: 7.8, h: 2.5, color: '#17181c', desc: ['Seis pinos que dão acesso direto ao SPI (MISO, MOSI, SCK), a 5 V, GND e RESET.', 'Serve para programar o chip com um programador externo e é usado por alguns shields.'] },
    C.led('ledL', 28.6, 40.2, '#ffb020', 'LED "L" (pino 13)', ['LED de teste ligado ao pino digital 13. No programa chama-se LED_BUILTIN.', 'É o LED que pisca no exemplo Blink, o primeiro programa de quem começa.']),
    C.led('ledTX', 28.6, 35.6, '#ffd84a', 'LEDs TX e RX', ['Piscam quando há dados a passar na porta série: TX quando a placa envia, RX quando recebe.', 'Durante o carregamento de um programa piscam os dois muito depressa.']),
    C.led('ledTX', 28.6, 33.2, '#ffd84a', 'LEDs TX e RX', null),
    C.led('ledON', 58.2, 39.6, '#35e06b', 'LED ON', ['Fica aceso sempre que a placa tem alimentação. Se estiver apagado, a placa não está a receber energia.'])
  ],
  specs: [['Microcontrolador', 'ATmega328P (8 bits)'], ['Velocidade', '16 MHz'], ['Tensão de trabalho', '5 V'], ['Alimentação (jack/VIN)', '7 a 12 V'], ['Pinos digitais', '14 (6 com PWM)'], ['Entradas analógicas', '6 (10 bits: 0 a 1023)'], ['Corrente por pino', '20 mA'], ['Memória Flash', '32 KB'], ['SRAM / EEPROM', '2 KB / 1 KB'], ['Wi-Fi / Bluetooth', 'Não'], ['Tamanho', '68,6 × 53,4 mm']],
  about: 'A placa mais usada para aprender. Trabalha a 5 V, é robusta e tem milhares de exemplos. Ideal para os primeiros programas, sensores simples e robótica básica.'
};

BOARDS.mega = {
  id: 'mega', name: 'Arduino Mega 2560', short: 'Mega', tagline: 'Muitos pinos e mais memória', L: 101.6, W: 53.3, pcb: '#0e7c86', female: true,
  pwm: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 44, 45, 46], pwmFast: [4, 13], uart: { 0: 'RX0', 1: 'TX0', 19: 'RX1', 18: 'TX1', 17: 'RX2', 16: 'TX2', 15: 'RX3', 14: 'TX3' },
  intr: { 2: 0, 3: 1, 21: 2, 20: 3, 19: 4, 18: 5 }, spi: { 50: 'MISO', 51: 'MOSI', 52: 'SCK', 53: 'SS' }, i2c: { 20: 'SDA', 21: 'SCL' }, aBase: 54,
  info: avrInfo,
  headers: [
    { x: 18.796, y: 50.8, dx: 2.54, dy: 0, lab: 'down', labels: ['SCL', 'SDA', 'AREF', 'GND'].concat(seq(13, 8)) },
    { x: 45.72, y: 50.8, dx: 2.54, dy: 0, lab: 'down', labels: seq(7, 0) },
    { x: 68.58, y: 50.8, dx: 2.54, dy: 0, lab: 'down', labels: seq(14, 21) },
    { x: 27.94, y: 2.54, dx: 2.54, dy: 0, lab: 'up', labels: ['NC', 'IOREF', 'RESET', '3V3', '5V', 'GND', 'GND', 'VIN'] },
    { x: 50.8, y: 2.54, dx: 2.54, dy: 0, lab: 'up', labels: ['A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7'] },
    { x: 73.66, y: 2.54, dx: 2.54, dy: 0, lab: 'up', labels: ['A8', 'A9', 'A10', 'A11', 'A12', 'A13', 'A14', 'A15'] },
    { x: 93.98, y: 50.8, dx: 0, dy: -2.54, lab: 'left', labels: ['5V'].concat(seq(22, 52).filter(function (v) { return v % 2 === 0; })).concat(['GND']) },
    { x: 96.52, y: 50.8, dx: 0, dy: -2.54, lab: 'right', labels: ['5V'].concat(seq(23, 53).filter(function (v) { return v % 2 === 1; })).concat(['GND']) }
  ],
  silk: [{ t: 'PWM ~', x: 41, y: 42.2, s: 1.7 }, { t: 'COMUNICAÇÃO', x: 77.5, y: 42.2, s: 1.5 }, { t: 'POWER', x: 36.8, y: 11.2, s: 1.7 }, { t: 'ANALOG IN', x: 71, y: 11.2, s: 1.7 }, { t: 'MEGA', x: 40, y: 22, s: 5.6, b: 1 }, { t: 'modelo didático', x: 40, y: 17.2, s: 1.6 }],
  holes: [[14, 2.5], [15.3, 50.7], [66.1, 7.6], [66.1, 35.5], [90.2, 50.7], [96.5, 2.5]],
  comps: [
    C.usbB(2, 38.5), C.jack(4.5, 7.5), C.reg(18, 8.5, '5 V'),
    { id: 'mcu', name: 'Microcontrolador ATmega2560', shape: 'box', x: 58, y: 27, w: 14.5, d: 14.5, h: 1.3, color: '#17181c', label: 'ATmega2560', desc: ['O "cérebro" do Mega. É da mesma família do chip do UNO, mas com muito mais pinos e memória: 256 KB de Flash, 8 KB de SRAM e 4 KB de EEPROM.', 'Tem 4 portas série, o que permite falar com o computador e com vários módulos ao mesmo tempo.'] },
    { id: 'usbchip', name: 'Conversor USB-Série (ATmega16U2)', shape: 'box', x: 21.5, y: 37.5, w: 5.5, d: 5.5, h: 1.1, color: '#17181c', label: '16U2', desc: ['Traduz o USB do computador para a comunicação série (pinos 0 e 1) que o microcontrolador entende.'] },
    { id: 'xtal', name: 'Oscilador de 16 MHz', shape: 'box', x: 14.5, y: 29.2, w: 10.5, d: 3.8, h: 3.4, color: '#c9ced6', metal: 1, label: '16.000', desc: ['O "relógio" da placa: marca o ritmo a 16 milhões de impulsos por segundo.'] },
    { id: 'caps', name: 'Condensadores', shape: 'cyl', x: 17, y: 18.5, w: 6.3, d: 6.3, h: 6, color: '#2b2f36', twin: 7.2, desc: ['Pequenos reservatórios de energia que alisam a tensão de alimentação.'] },
    C.btn('reset', 6.2, 49.6, 'Botão RESET', ['Reinicia o microcontrolador: o programa recomeça no setup(). Não apaga o programa.'], '#d64545'),
    { id: 'icsp', name: 'Conector ICSP', shape: 'icsp', x: 72, y: 27.4, w: 5.2, d: 7.8, h: 2.5, color: '#17181c', desc: ['Acesso direto ao SPI, 5 V, GND e RESET. No Mega o SPI está nos pinos 50 a 53 e neste conector.'] },
    C.led('ledL', 28.6, 40.2, '#ffb020', 'LED "L" (pino 13)', ['LED de teste ligado ao pino 13 (LED_BUILTIN).']),
    C.led('ledTX', 28.6, 35.6, '#ffd84a', 'LEDs TX e RX', ['Piscam quando há dados a passar na porta série.']),
    C.led('ledTX', 28.6, 33.2, '#ffd84a', 'LEDs TX e RX', null),
    C.led('ledON', 80, 37, '#35e06b', 'LED ON', ['Aceso sempre que a placa tem alimentação.'])
  ],
  specs: [['Microcontrolador', 'ATmega2560 (8 bits)'], ['Velocidade', '16 MHz'], ['Tensão de trabalho', '5 V'], ['Alimentação (jack/VIN)', '7 a 12 V'], ['Pinos digitais', '54 (15 com PWM)'], ['Entradas analógicas', '16 (10 bits)'], ['Portas série', '4'], ['Corrente por pino', '20 mA'], ['Memória Flash', '256 KB'], ['SRAM / EEPROM', '8 KB / 4 KB'], ['Wi-Fi / Bluetooth', 'Não'], ['Tamanho', '101,6 × 53,3 mm']],
  about: 'O "irmão grande" do UNO: programa-se da mesma maneira, mas tem 54 pinos digitais, 16 analógicos e 4 portas série. Para projetos com muitos sensores, ecrãs e motores (impressoras 3D, robôs maiores).'
};

BOARDS.esp32 = {
  id: 'esp32', name: 'ESP32 DevKit (30 pinos)', short: 'ESP32', tagline: 'Wi-Fi e Bluetooth, muito rápida', L: 52, W: 28, pcb: '#15171c', female: false,
  info: esp32Info,
  headers: [
    { x: 8.2, y: 26.7, dx: 2.54, dy: 0, lab: 'down', labels: ['VIN', 'GND', '13', '12', '14', '27', '26', '25', '33', '32', '35', '34', 'VN', 'VP', 'EN'] },
    { x: 8.2, y: 1.3, dx: 2.54, dy: 0, lab: 'up', labels: ['3V3', 'GND', '15', '2', '4', 'RX2', 'TX2', '5', '18', '19', '21', 'RX0', 'TX0', '22', '23'] }
  ],
  silk: [{ t: 'ESP32', x: 16, y: 13, s: 2.6, b: 1 }],
  holes: [],
  comps: [
    { id: 'usb', name: 'Ficha micro-USB', shape: 'box', x: 2.3, y: 14, w: 5.8, d: 7.8, h: 2.8, color: '#c9ced6', metal: 1, desc: ['Alimenta a placa com 5 V e serve para carregar o programa e usar o Serial Monitor.'] },
    { id: 'modpcb', shape: 'box', x: 38.2, y: 14, w: 25.4, d: 18, h: 0.8, color: '#0c0d10' },
    { id: 'mcu', name: 'Módulo ESP-WROOM-32', shape: 'box', x: 34.6, y: 14, w: 17.6, d: 15.8, h: 3.1, color: '#c9ced6', metal: 1, label: 'ESP32', desc: ['Debaixo desta blindagem metálica está o chip ESP32: processador de 2 núcleos a 240 MHz, 520 KB de RAM, 4 MB de Flash, rádio Wi-Fi e Bluetooth.', 'É dezenas de vezes mais rápido que o UNO, mas trabalha a 3,3 V e os pinos NÃO toleram 5 V.'] },
    { id: 'ant', name: 'Antena Wi-Fi / Bluetooth', shape: 'ant', x: 47.5, y: 14, w: 6, d: 17, h: 0.9, color: '#0c0d10', desc: ['Pista de cobre em ziguezague que funciona como antena de 2,4 GHz para o Wi-Fi e o Bluetooth.', 'Não a tapes com metal nem com os dedos: o alcance diminui muito.'] },
    { id: 'reg', name: 'Regulador de 3,3 V', shape: 'box', x: 12.5, y: 7.6, w: 6.5, d: 3.6, h: 1.7, color: '#22252b', desc: ['Transforma os 5 V do USB nos 3,3 V que o ESP32 usa. O Wi-Fi tem picos de consumo de centenas de mA, por isso este regulador é mais forte que o de 3,3 V do UNO.'] },
    { id: 'usbchip', name: 'Conversor USB-Série', shape: 'box', x: 13, y: 20, w: 4.2, d: 4.2, h: 1, color: '#17181c', desc: ['Traduz o USB do computador para a comunicação série do ESP32 (pinos TX0 e RX0). Em muitas placas é um CP2102 ou um CH340 e pode ser preciso instalar o controlador (driver) no Windows.'] },
    C.btn('reset', 4.2, 4.6, 'Botão EN (reset)', ['Reinicia o ESP32. O programa recomeça no setup().']),
    C.btn('boot', 4.2, 23.4, 'Botão BOOT', ['Ligado ao GPIO 0. Se o carregamento do programa falhar com "Connecting...", mantém este botão premido até começar a carregar.']),
    C.led('ledON', 19, 5.2, '#ff4d4d', 'LED de alimentação', ['Aceso sempre que a placa tem energia.']),
    C.led('ledL', 19, 22.8, '#4d8dff', 'LED azul (GPIO 2)', ['LED de teste ligado ao GPIO 2. No ESP32 o Blink usa o pino 2.'])
  ],
  specs: [['Microcontrolador', 'ESP32 (32 bits, 2 núcleos)'], ['Velocidade', '240 MHz'], ['Tensão de trabalho', '3,3 V (não tolera 5 V)'], ['Alimentação', '5 V por USB ou VIN'], ['Pinos GPIO', '25 disponíveis (4 só entrada)'], ['Entradas analógicas', '15 (12 bits: 0 a 4095)'], ['Saídas DAC', '2 (GPIO 25 e 26)'], ['Sensores de toque', '9'], ['Memória Flash / RAM', '4 MB / 520 KB'], ['Wi-Fi', '2,4 GHz (802.11 b/g/n)'], ['Bluetooth', 'Clássico e BLE'], ['Tamanho', '~52 × 28 mm']],
  about: 'Placa muito potente e barata com Wi-Fi e Bluetooth integrados. É a escolha para Internet das Coisas (IoT): enviar dados de sensores para a Internet, criar páginas web, controlar coisas pelo telemóvel. Programa-se no mesmo Arduino IDE.'
};

BOARDS.esp8266 = {
  id: 'esp8266', name: 'ESP8266 NodeMCU', short: 'ESP8266', tagline: 'Wi-Fi simples e económica', L: 49, W: 26, pcb: '#15171c', female: false,
  info: nodeInfo,
  headers: [
    { x: 6.7, y: 24.4, dx: 2.54, dy: 0, lab: 'down', labels: ['VIN', 'GND', 'RST', 'EN', '3V3', 'GND', 'CLK', 'SD0', 'CMD', 'SD1', 'SD2', 'SD3', 'RSV', 'RSV', 'A0'] },
    { x: 6.7, y: 1.6, dx: 2.54, dy: 0, lab: 'up', labels: ['3V3', 'GND', 'TX', 'RX', 'D8', 'D7', 'D6', 'D5', 'GND', '3V3', 'D4', 'D3', 'D2', 'D1', 'D0'] }
  ],
  silk: [{ t: 'NodeMCU', x: 16.5, y: 18.6, s: 1.9, b: 1 }],
  holes: [],
  comps: [
    { id: 'usb', name: 'Ficha micro-USB', shape: 'box', x: 2.3, y: 13, w: 5.8, d: 7.8, h: 2.8, color: '#c9ced6', metal: 1, desc: ['Alimenta a placa com 5 V e serve para carregar o programa e usar o Serial Monitor.'] },
    { id: 'modpcb', shape: 'box', x: 36.6, y: 13, w: 24, d: 16, h: 0.8, color: '#0c0d10' },
    { id: 'mcu', name: 'Módulo ESP-12E (ESP8266)', shape: 'box', x: 33, y: 13, w: 15, d: 12.4, h: 2.6, color: '#c9ced6', metal: 1, label: 'ESP8266', desc: ['Debaixo da blindagem está o chip ESP8266: processador de 32 bits a 80 MHz, 4 MB de Flash e rádio Wi-Fi.', 'Foi o chip que tornou o Wi-Fi barato para todos. Tem menos pinos e menos recursos que o ESP32, e não tem Bluetooth.'] },
    { id: 'ant', name: 'Antena Wi-Fi', shape: 'ant', x: 45, y: 13, w: 5.6, d: 15, h: 0.9, color: '#0c0d10', desc: ['Pista de cobre em ziguezague que funciona como antena de 2,4 GHz. Não a tapes com metal.'] },
    { id: 'reg', name: 'Regulador de 3,3 V', shape: 'box', x: 11.5, y: 6.4, w: 6.5, d: 3.6, h: 1.7, color: '#22252b', desc: ['Transforma os 5 V do USB nos 3,3 V que o ESP8266 usa.'] },
    { id: 'usbchip', name: 'Conversor USB-Série', shape: 'box', x: 15, y: 13, w: 4.2, d: 4.2, h: 1, color: '#17181c', desc: ['Traduz o USB para a comunicação série do ESP8266. Costuma ser um CP2102 ou um CH340 e pode precisar de controlador (driver) no Windows.'] },
    C.btn('reset', 4.2, 4.2, 'Botão RST (reset)', ['Reinicia a placa. O programa recomeça no setup().']),
    C.btn('boot', 4.2, 21.8, 'Botão FLASH', ['Ligado ao GPIO 0 (D3). Serve para forçar o modo de programação se o carregamento falhar.']),
    C.led('ledL', 40.6, 18.6, '#4d8dff', 'LED azul (D4 / GPIO 2)', ['LED de teste ligado ao D4. Funciona ao contrário: acende com LOW e apaga com HIGH.'])
  ],
  specs: [['Microcontrolador', 'ESP8266 (32 bits)'], ['Velocidade', '80 MHz'], ['Tensão de trabalho', '3,3 V (não tolera 5 V)'], ['Alimentação', '5 V por USB ou VIN'], ['Pinos GPIO', '11 (D0 a D8, RX, TX)'], ['Entradas analógicas', '1 (10 bits)'], ['Corrente por pino', '12 mA'], ['Memória Flash', '4 MB'], ['Wi-Fi', '2,4 GHz (802.11 b/g/n)'], ['Bluetooth', 'Não'], ['Tamanho', '~49 × 26 mm']],
  about: 'A placa Wi-Fi mais económica. Tem poucos pinos e só uma entrada analógica, mas chega perfeitamente para um sensor ligado à Internet, uma tomada inteligente ou uma pequena estação meteorológica.'
};

/* Compilar pinos */
Object.keys(BOARDS).forEach(function (id) {
  var B = BOARDS[id], seen = {};
  B.pins = [];
  B.headers.forEach(function (h, hi) {
    h.labels.forEach(function (lab, i) {
      var inf = B.info(lab, B);
      seen[lab] = (seen[lab] || 0) + 1;
      var p = { key: lab + (seen[lab] > 1 ? '#' + seen[lab] : ''), label: lab, x: h.x + h.dx * i, y: h.y + h.dy * i, lab: h.lab, h: hi };
      for (var k in inf) p[k] = inf[k];
      p.pwmMark = B.female && p.tags.indexOf('pwm') >= 0;
      B.pins.push(p);
    });
  });
  B.pin = function (key) { for (var i = 0; i < B.pins.length; i++) if (B.pins[i].key === key) return B.pins[i]; return null; };
  B.comp = function (cid) { for (var i = 0; i < B.comps.length; i++) if (B.comps[i].id === cid) return B.comps[i]; return null; };
});

/* Visita guiada ao UNO */
var TOUR = [
  { sel: null, t: 'Visão geral', d: 'O Arduino UNO é um pequeno computador numa placa. Recebe energia, lê sensores pelos pinos de entrada, decide com o programa e atua pelos pinos de saída. Roda a placa com o rato para a veres de todos os lados.' },
  { sel: 'c:usb', t: '1. Energia e programa: USB', d: 'Tudo começa aqui. O cabo USB dá 5 V à placa e é por ele que o programa viaja do computador para o chip.' },
  { sel: 'c:jack', t: '2. Energia sem computador', d: 'Depois de programada, a placa trabalha sozinha com uma pilha de 9 V ou um transformador de 7 a 12 V.' },
  { sel: 'c:reg', t: '3. Regulador: baixar para 5 V', d: 'O regulador transforma os 7 a 12 V em 5 V estáveis. O chip só aguenta 5 V.' },
  { sel: 'c:mcu', t: '4. O cérebro', d: 'O microcontrolador ATmega328P guarda e executa o programa. Lê os pinos de entrada e comanda os de saída, milhares de vezes por segundo.' },
  { sel: 'c:xtal', t: '5. O relógio', d: 'O oscilador de 16 MHz marca o ritmo a que o chip executa as instruções.' },
  { sel: 'c:usbchip', t: '6. O tradutor', d: 'Este chip traduz o USB para a porta série do microcontrolador (pinos 0 e 1).' },
  { sel: 'f:power', t: '7. Pinos de alimentação', d: 'Daqui sai energia para os teus circuitos: 5 V, 3,3 V e GND. O VIN dá acesso à tensão da fonte externa.' },
  { sel: 'f:digital', t: '8. Pinos digitais (0 a 13)', d: 'Trabalham com dois estados: HIGH (5 V) e LOW (0 V). Ligam LEDs, leem botões, comandam relés. Cada pino fornece no máximo 20 mA.' },
  { sel: 'f:pwm', t: '9. Pinos PWM (~)', d: 'Seis dos pinos digitais (3, 5, 6, 9, 10, 11) conseguem "imitar" tensões intermédias ligando e desligando muito depressa.' },
  { sel: 'f:analog', t: '10. Entradas analógicas (A0 a A5)', d: 'Medem tensões entre 0 e 5 V e devolvem um número de 0 a 1023. É aqui que se ligam potenciómetros, LDR e sensores analógicos.' },
  { sel: 'f:i2c', t: '11. Comunicação I2C', d: 'SDA e SCL (também A4 e A5): dois fios onde se ligam vários sensores e ecrãs ao mesmo tempo.' },
  { sel: 'f:spi', t: '12. Comunicação SPI', d: 'Pinos 10 a 13 (e o conector ICSP): barramento rápido para cartões SD, ecrãs e leitores RFID.' },
  { sel: 'f:uart', t: '13. Porta série', d: 'Pinos 0 (RX) e 1 (TX): a ligação ao computador. Evita usá-los para sensores.' },
  { sel: 'c:ledL', t: '14. LED de teste', d: 'O LED "L" está ligado ao pino 13. Permite testar a placa sem ligar nada.' },
  { sel: 'c:reset', t: '15. Reset', d: 'Recomeça o programa do início. Fim da visita: clica agora em qualquer pino para veres os detalhes.' }
];
