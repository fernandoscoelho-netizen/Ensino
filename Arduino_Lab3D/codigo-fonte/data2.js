/* Modelação detalhada das placas: contorno real, furos e componentes (posições aproximadas, em mm). */
(function () {
  function pas(list) { return list.map(function (p) { return { k: 'pas', t: p[2], x: p[0], y: p[1], rot: p[3] || 0, w: 1.6, d: 0.8, h: 0.45, color: p[2] === 'r' ? '#141414' : '#b89868' }; }); }
  function apply(B, o, list) {
    var old = {}; B.comps.forEach(function (c) { if (c.id && c.desc && !old[c.id]) old[c.id] = c; });
    list.forEach(function (c) { if (c.id && old[c.id] && !c.name) { c.name = old[c.id].name; c.desc = old[c.id].desc; } });
    B.comps = list; for (var k in o) B[k] = o[k];
  }
  var D = {
    fuse: ['Fusível rearmável', ['Protege a porta USB do computador: se o circuito pedir mais de 500 mA, o fusível aquece e corta a corrente. Depois de arrefecer volta a funcionar sozinho.']],
    icsp2: ['Conector ICSP do conversor USB', ['Serve para reprogramar o chip conversor USB-Série (ATmega16U2). Em utilização normal não se usa.']],
    reg33: ['Regulador de 3,3 V', ['Gera a tensão do pino 3,3 V a partir dos 5 V. É pequeno: fornece no máximo 50 mA.']],
    diode: ['Díodo de proteção', ['Só deixa passar a corrente num sentido. Protege a placa se a fonte externa for ligada com a polaridade trocada.']],
    opamp: ['Comparador de alimentação', ['Compara a tensão do jack com 3,3 V e escolhe sozinho a fonte de energia: se houver alimentação externa suficiente, desliga a do USB.']],
    reson: ['Ressonador de 16 MHz', ['O "relógio" do ATmega328P: marca o ritmo a 16 milhões de impulsos por segundo. É graças a ele que delay(1000) demora mesmo um segundo.']],
    modpcb: null
  };
  var N = function (id, o) { o.id = id; o.name = D[id][0]; o.desc = D[id][1]; return o; };
  var leftAVR = function () {
    return [
      { id: 'usb', k: 'usbB', x: 1.7, y: 37.7, w: 16.2, d: 12, h: 10.9, color: '#c9ced6', metal: 1 },
      { id: 'jack', k: 'jack', x: 5.3, y: 7.8, w: 14.2, d: 9, h: 11, color: '#17181b' },
      { id: 'reg', k: 'sot223', x: 19.6, y: 8.8, w: 6.5, d: 3.5, h: 1.6, color: '#1c1e22', label: ['1117', '5.0'] },
      N('diode', { k: 'diode', x: 14.8, y: 14.4, w: 4.3, d: 2.6, h: 2.1, color: '#1c1e22' }),
      { id: 'caps', k: 'ecap', x: 17.2, y: 20.2, w: 6.3, d: 6.3, h: 5.6, color: '#c9ced6', twin: 7.6 },
      N('fuse', { k: 'fuse', x: 12.4, y: 26.4, w: 4.6, d: 3.2, h: 0.9, color: '#b8922e', label: ['501'] }),
      { id: 'xtal', k: 'xtal', x: 17.2, y: 30.6, w: 10.6, d: 3.8, h: 3.3, color: '#cfd4db', metal: 1, label: ['16.000'] },
      { id: 'usbchip', k: 'qfn', x: 22.8, y: 38.2, w: 5, d: 5, h: 0.9, color: '#17181c', label: ['16U2'] },
      N('icsp2', { k: 'hdr2x3', x: 19.2, y: 45.3, w: 7.8, d: 5.2, h: 2.5, color: '#17181c' }),
      { id: 'reset', k: 'tact', x: 6.1, y: 49.8, w: 6, d: 6, h: 3.4, color: '#b7412f' },
      { id: 'ledL', k: 'led', x: 28.4, y: 41.6, w: 1.6, d: 0.8, h: 0.6, color: '#ffb020' },
      { id: 'ledTX', k: 'led', x: 28.4, y: 37.4, w: 1.6, d: 0.8, h: 0.6, color: '#ffd84a' },
      { id: 'ledTX', k: 'led', x: 28.4, y: 35.1, w: 1.6, d: 0.8, h: 0.6, color: '#ffd84a' },
      N('opamp', { k: 'so8', x: 30.6, y: 28.4, w: 5, d: 4, h: 1.5, color: '#17181c', label: ['358'] }),
      N('reg33', { k: 'sot23', x: 37.2, y: 30.8, w: 3, d: 1.7, h: 1.1, color: '#17181c' }),
      { k: 'rn', x: 31.6, y: 33.6, w: 3.2, d: 1.6, h: 0.6, color: '#141414' }, { k: 'rn', x: 35.4, y: 39.6, w: 3.2, d: 1.6, h: 0.6, color: '#141414', rot: 90 }
    ];
  };
  apply(BOARDS.uno, {
    outline: [[0, 0], [64.516, 0], [66.04, 1.524], [66.04, 12.954], [68.58, 15.494], [68.58, 48.26], [66.04, 50.8], [66.04, 53.34], [0, 53.34]], holes: [[13.97, 2.54], [15.24, 50.8], [66.04, 7.62], [66.04, 35.56]], holeR: 1.6, L: 68.58, W: 53.34
  }, leftAVR().concat([
    N('reson', { k: 'reson', x: 36, y: 27.2, w: 3.6, d: 1.5, h: 1.3, color: '#c7a36b' }),
    { id: 'mcu', k: 'dip', x: 45.4, y: 19.2, w: 35.6, d: 7.2, h: 4.4, n: 14, color: '#17181c', label: ['ATMEGA328P-PU'] },
    { id: 'icsp', k: 'hdr2x3', x: 64.2, y: 28.4, w: 5.2, d: 7.8, h: 2.5, color: '#17181c' },
    { id: 'ledON', k: 'led', x: 58.4, y: 40.4, w: 1.6, d: 0.8, h: 0.6, color: '#35e06b' }
  ]).concat(pas([[25, 31.6, 'r'], [25, 29.6, 'c'], [31.8, 41.6, 'r'], [31.8, 37.4, 'r'], [31.8, 35.1, 'r'], [55, 40.4, 'r'], [41, 30.2, 'c', 90], [25.4, 24.2, 'c'], [12.6, 44.6, 'c', 90], [26.8, 44.8, 'c'], [20.4, 34, 'c', 90], [33.2, 26.2, 'r'], [42, 27.2, 'c'], [60.6, 34.6, 'c'], [60.8, 33, 'r', 90], [52.6, 26.4, 'c'], [24.4, 13.4, 'c', 90], [27.2, 8.6, 'c', 90], [10.6, 20, 'r', 90], [45.2, 35.4, 'r'], [45.2, 33.4, 'c']])));
  BOARDS.uno.silk.forEach(function (s) { if (s.t === 'UNO') { s.x = 49.5; s.y = 33.4; s.s = 5.6; } if (s.t === 'modelo didático') { s.x = 49.5; s.y = 28.6; s.s = 1.4; } if (s.t === 'POWER' || s.t === 'ANALOG IN') { s.y = 12.4; s.s = 1.35; } });

  apply(BOARDS.mega, {
    outline: [[0, 0], [96.52, 0], [99.06, 2.54], [99.06, 12.954], [101.6, 15.494], [101.6, 48.26], [99.06, 50.8], [97.536, 53.34], [0, 53.34]], holes: [[13.97, 2.54], [15.24, 50.8], [66.04, 7.62], [66.04, 35.56], [90.17, 50.8], [96.52, 2.54]], holeR: 1.6, L: 101.6, W: 53.34
  }, leftAVR().concat([
    { k: 'xtal', x: 41.5, y: 33.6, w: 10.6, d: 3.8, h: 3.3, color: '#cfd4db', metal: 1, label: ['16.000'] },
    { id: 'mcu', k: 'qfp', x: 53.4, y: 24.6, w: 14, d: 14, h: 1.3, color: '#17181c', label: ['ATMEGA2560', '16AU'] },
    { id: 'icsp', k: 'hdr2x3', x: 64.2, y: 27.9, w: 5.2, d: 7.8, h: 2.5, color: '#17181c' },
    { id: 'ledON', k: 'led', x: 80, y: 38, w: 1.6, d: 0.8, h: 0.6, color: '#35e06b' }
  ]).concat(pas([[25, 31.6, 'r'], [25, 29.6, 'c'], [31.8, 41.6, 'r'], [31.8, 37.4, 'r'], [31.8, 35.1, 'r'], [76.8, 38, 'r'], [41, 28.2, 'c', 90], [27.6, 24.2, 'c'], [12.6, 44.6, 'c', 90], [26.8, 44.8, 'c'], [20.4, 34, 'c', 90], [43.4, 20.2, 'c'], [43.4, 17.8, 'c'], [63.6, 18.4, 'c', 90], [53.4, 14.4, 'c'], [53.4, 35, 'c'], [24.4, 13.4, 'c', 90], [27.2, 8.6, 'c', 90], [10.6, 20, 'r', 90], [72, 24, 'r'], [72, 22, 'r'], [78, 30, 'c', 90], [84, 24, 'r', 90]])));
  BOARDS.mega.silk.forEach(function (s) { if (s.t === 'MEGA') { s.x = 36; s.y = 22.4; s.s = 5; } if (s.t === 'modelo didático') { s.x = 36; s.y = 17.6; } if (s.t === 'POWER' || s.t === 'ANALOG IN') { s.y = 12.4; s.s = 1.35; } });

  apply(BOARDS.esp32, { outline: [[0, 0], [52, 0], [52, 28], [0, 28]], holes: [[2, 2], [2, 26], [50, 2], [50, 26]], holeR: 1.1 }, [
    { id: 'usb', k: 'usbMicro', x: 2.6, y: 14, w: 5.6, d: 7.6, h: 2.6, color: '#c9ced6', metal: 1 },
    { id: 'reset', k: 'tact', x: 6.6, y: 6.6, w: 3.6, d: 3.6, h: 1.7, color: '#15161a', sl: 'EN' }, { id: 'boot', k: 'tact', x: 6.6, y: 21.4, w: 3.6, d: 3.6, h: 1.7, color: '#15161a', sl: 'BOOT' },
    { id: 'reg', k: 'sot223', x: 13.8, y: 8, w: 6.5, d: 3.5, h: 1.6, color: '#1c1e22', label: ['1117', '3.3'] },
    { id: 'usbchip', k: 'qfn', x: 13.8, y: 19.4, w: 4.2, d: 4.2, h: 0.9, color: '#17181c', label: ['CP2102'] },
    { id: 'ledON', k: 'led', x: 20.2, y: 5.4, w: 1.6, d: 0.8, h: 0.6, color: '#ff4d4d' }, { id: 'ledL', k: 'led', x: 20.2, y: 22.6, w: 1.6, d: 0.8, h: 0.6, color: '#4d8dff' },
    { k: 'modpcb', x: 38.3, y: 14, w: 25.4, d: 18, h: 0.8, color: '#101114', n: 14 },
    { id: 'mcu', k: 'shield', x: 34.5, y: 14, w: 17.6, d: 15.6, h: 2.4, color: '#d3d7dd', metal: 1, label: ['ESP-WROOM-32', 'Wi-Fi + Bluetooth', '2,4 GHz'] },
    { id: 'ant', k: 'ant', x: 47.7, y: 14, w: 6, d: 17, h: 0.82, color: '#101114' }
  ].concat(pas([[10.4, 12.4, 'c', 90], [10.4, 15.6, 'c', 90], [18, 12.2, 'r'], [18, 14, 'c'], [18, 15.8, 'r'], [22.4, 9, 'c', 90], [22.4, 19, 'r', 90], [17.6, 5.4, 'r'], [17.6, 22.6, 'r'], [9.6, 19.8, 'c', 90], [9.8, 8, 'c', 90]])));
  BOARDS.esp32.silk = [];

  apply(BOARDS.esp8266, { outline: [[0, 0], [49, 0], [49, 26], [0, 26]], holes: [[2, 2], [2, 24], [47, 2], [47, 24]], holeR: 1.1 }, [
    { id: 'usb', k: 'usbMicro', x: 2.6, y: 13, w: 5.6, d: 7.6, h: 2.6, color: '#c9ced6', metal: 1 },
    { id: 'reset', k: 'tact', x: 6.4, y: 5.6, w: 3.6, d: 3.6, h: 1.7, color: '#15161a', sl: 'RST' }, { id: 'boot', k: 'tact', x: 6.4, y: 20.4, w: 3.6, d: 3.6, h: 1.7, color: '#15161a', sl: 'FLASH' },
    { id: 'reg', k: 'sot223', x: 13.4, y: 6.6, w: 6.5, d: 3.5, h: 1.6, color: '#1c1e22', label: ['1117', '3.3'] },
    { id: 'usbchip', k: 'qfn', x: 14.6, y: 14.4, w: 4.2, d: 4.2, h: 0.9, color: '#17181c', label: ['CP2102'] },
    { k: 'modpcb', x: 36.7, y: 13, w: 24, d: 16, h: 0.8, color: '#101114', n: 8, pitch: 2 },
    { id: 'mcu', k: 'shield', x: 33, y: 13, w: 15, d: 12, h: 2.3, color: '#d3d7dd', metal: 1, label: ['ESP-12E', 'ESP8266MOD', 'Wi-Fi 2,4 GHz'] },
    { id: 'ant', k: 'ant', x: 45, y: 13, w: 5.6, d: 15, h: 0.82, color: '#101114' },
    { id: 'ledL', k: 'led', x: 41.4, y: 20, w: 1.6, d: 0.8, h: 0.6, color: '#4d8dff', lift: 0.8 }
  ].concat(pas([[10.2, 11.4, 'c', 90], [10.2, 14.8, 'c', 90], [18.6, 11.6, 'r'], [18.6, 13.4, 'c'], [18.6, 15.2, 'r'], [19.4, 6.4, 'c', 90], [12, 19.6, 'r'], [15.6, 19.6, 'c'], [19.4, 19.4, 'r', 90]])));
  BOARDS.esp8266.silk = [];
})();
