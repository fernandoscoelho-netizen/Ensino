/* Demonstrações animadas de conceitos (canvas 2D). */
var E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82], RVALS = [];
(function () { for (var m = 10; m <= 10000; m *= 10) E12.forEach(function (v) { RVALS.push(v * m); }); RVALS.push(1000000); })();
function fmtR(r) { return r >= 1e6 ? f1(r / 1e6).replace(',0', '') + ' MΩ' : r >= 1000 ? f1(r / 1000).replace(',0', '') + ' kΩ' : Math.round(r) + ' Ω'; }
var BANDC = ['#111111', '#7a4a1e', '#dd2222', '#f07f13', '#f2d21b', '#2e9e3f', '#2563eb', '#8b3fc9', '#8a8f98', '#ffffff'];
function bands(r) { var e = Math.floor(Math.log(r) / Math.LN10 + 1e-9) - 1, two = Math.round(r / Math.pow(10, e)); return [BANDC[Math.floor(two / 10)], BANDC[two % 10], BANDC[e], '#c9a227']; }
function drawRes(g, x, y, w, r, C) {
  g.strokeStyle = C.tx; g.lineWidth = 3; g.beginPath(); g.moveTo(x - w / 2 - 22, y); g.lineTo(x + w / 2 + 22, y); g.stroke();
  g.fillStyle = '#d8c39a'; g.strokeStyle = '#9c865a'; g.lineWidth = 1.5; rr(g, x - w / 2, y - 13, w, 26, 9); g.fill(); g.stroke();
  bands(r).forEach(function (c, i) { g.fillStyle = c; g.fillRect(x - w / 2 + 12 + i * (w - 34) / 3.6 + (i === 3 ? 8 : 0), y - 13, 7, 26); });
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function txt(g, s, x, y, c, f, a) { g.fillStyle = c; g.font = f || '14px "Segoe UI", Arial'; g.textAlign = a || 'left'; g.fillText(s, x, y); }
function ledGlow(g, x, y, r, k, col) {
  var gr = g.createRadialGradient(x, y, 2, x, y, r * 2.2); gr.addColorStop(0, 'rgba(' + col + ',' + (0.75 * k) + ')'); gr.addColorStop(1, 'rgba(' + col + ',0)');
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 2.2, 0, 7); g.fill();
  g.fillStyle = 'rgba(' + col + ',' + (0.18 + 0.82 * k) + ')'; g.strokeStyle = 'rgba(' + col + ',.9)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
}

var DEMOS = [
  {
    id: 'pwm', t: 'PWM: brilho com liga e desliga', intro: 'Um pino digital só sabe dar 0 V ou 5 V. O PWM alterna entre os dois cerca de 490 vezes por segundo. O que muda é a fração do tempo em HIGH (duty cycle). O LED e o motor "sentem" a média.',
    controls: [{ id: 'v', type: 'range', label: 'analogWrite(9, valor)', min: 0, max: 255, step: 1, val: 96 }],
    out: function (s) { var d = s.v / 255; return [['Duty cycle', Math.round(d * 100), '%'], ['Tensão média', f2(5 * d), 'V'], ['Tempo em HIGH por ciclo', f2(2.04 * d), 'ms']]; },
    draw: function (g, W, H, s, t, C) {
      var d = s.v / 255, P = 150, y1 = 60, y0 = 230, x0 = 60, x1 = W - 170, off = (t * 70) % P;
      txt(g, '5 V', 14, y1 + 5, C.mut); txt(g, '0 V', 14, y0 + 5, C.mut);
      g.save(); g.beginPath(); g.rect(x0, 20, x1 - x0, H - 40); g.clip();
      g.fillStyle = 'rgba(0,129,132,.12)'; g.strokeStyle = C.acc; g.lineWidth = 3; g.beginPath(); g.moveTo(x0 - P, y0);
      for (var x = x0 - P - off; x < x1 + P; x += P) { g.lineTo(x, y0); if (d > 0) { g.lineTo(x, y1); g.lineTo(x + P * d, y1); g.lineTo(x + P * d, y0); } g.lineTo(x + P, y0); }
      g.stroke(); g.lineTo(x1 + P, y0); g.fill(); g.restore();
      var ya = y0 - d * (y0 - y1); g.setLineDash([8, 6]); g.strokeStyle = C.acc2; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, ya); g.lineTo(x1, ya); g.stroke(); g.setLineDash([]);
      txt(g, 'média = ' + f2(5 * d) + ' V', x0 + 8, ya - 8, C.acc2, '600 14px "Segoe UI", Arial');
      ledGlow(g, W - 85, 130, 30, d, '255,70,50'); txt(g, 'LED', W - 85, 215, C.mut, null, 'center');
      txt(g, 'um ciclo ≈ 2 ms (490 Hz)', x0, H - 12, C.mut, '13px "Segoe UI", Arial');
    }
  },
  {
    id: 'adc', t: 'ADC: de volts para números', intro: 'O conversor analógico-digital divide a gama de tensões em degraus e devolve o número do degrau. Mais bits significam mais degraus, mais pequenos. Experimenta com 3 bits para veres a "escada" a olho nu.',
    controls: [{ id: 'bits', type: 'select', label: 'Resolução', opts: [['3', '3 bits (didático)'], ['10', '10 bits · UNO (5 V)'], ['12', '12 bits · ESP32 (3,3 V)']], val: '3' }, { id: 'p', type: 'range', label: 'Tensão de entrada', min: 0, max: 1000, step: 1, val: 430, fmt: function (v, s) { return f2(v / 1000 * (s.bits === '12' ? 3.3 : 5)) + ' V'; } }],
    out: function (s) { var b = +s.bits, vr = b === 12 ? 3.3 : 5, n = Math.pow(2, b), code = Math.min(n - 1, Math.floor(s.p / 1000 * n)); return [['Leitura (analogRead)', code, ''], ['Em binário', ('000000000000' + code.toString(2)).slice(-b), ''], ['Tamanho de um degrau', f1(vr / n * 1000), 'mV']]; },
    draw: function (g, W, H, s, t, C) {
      var b = +s.bits, vr = b === 12 ? 3.3 : 5, n = Math.pow(2, b), fr = s.p / 1000, code = Math.min(n - 1, Math.floor(fr * n));
      var x0 = 70, x1 = W - 30, y0 = H - 40, y1 = 30, show = b === 3 ? 8 : 9, first = b === 3 ? 0 : Math.max(0, Math.min(n - show, code - 4));
      var X = function (c) { return x0 + (c - first) / show * (x1 - x0); }, Y = function (c) { return y0 - (c - first + 0.5) / show * (y0 - y1); };
      g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0); g.lineTo(x1, y0); g.stroke();
      for (var c = first; c < first + show; c++) {
        g.fillStyle = c === code ? 'rgba(0,129,132,.25)' : 'rgba(0,129,132,.07)'; g.fillRect(X(c), Y(c), X(c + 1) - X(c), y0 - Y(c));
        g.strokeStyle = C.acc; g.lineWidth = 3; g.beginPath(); g.moveTo(X(c), Y(c)); g.lineTo(X(c + 1), Y(c)); if (c < first + show - 1) g.lineTo(X(c + 1), Y(c + 1)); g.stroke();
        txt(g, c, x0 - 8, Y(c) + 5, c === code ? C.acc : C.mut, (c === code ? '700 ' : '') + '13px Consolas, monospace', 'right');
        txt(g, f2(c * vr / n) + ' V', X(c) + 2, y0 + 18, C.mut, '11px "Segoe UI", Arial');
      }
      var xv = X(fr * n); g.strokeStyle = C.acc2; g.lineWidth = 2; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(xv, y0); g.lineTo(xv, Y(code)); g.lineTo(x0, Y(code)); g.stroke(); g.setLineDash([]);
      g.fillStyle = C.acc2; g.beginPath(); g.arc(xv, Y(code), 6, 0, 7); g.fill();
      txt(g, b === 3 ? 'Toda a gama: 8 degraus' : 'Lupa: 9 dos ' + n + ' degraus, à volta da tensão escolhida', x0 + 10, y1 + 4, C.mut, '13px "Segoe UI", Arial');
      txt(g, 'número devolvido', 16, 18, C.mut, '12px "Segoe UI", Arial'); txt(g, 'tensão de entrada', x1, H - 6, C.mut, '12px "Segoe UI", Arial', 'right');
    }
  },
  {
    id: 'uart', t: 'Porta série: enviar uma letra', intro: 'Serial.print() envia cada carácter bit a bit pelo pino TX. A linha repousa em HIGH; um bit de início (LOW) avisa que vem aí um byte; seguem-se os 8 bits de dados, do menos significativo para o mais significativo, e um bit de fim (HIGH).',
    controls: [{ id: 'ch', type: 'text', label: 'Carácter a enviar', val: 'A', max: 1 }, { id: 'baud', type: 'select', label: 'Velocidade (baud)', opts: [['9600', '9600'], ['115200', '115200']], val: '9600' }],
    out: function (s) { var c = (s.ch || 'A').charCodeAt(0) & 255, bd = +s.baud; return [['Código ASCII', c, ''], ['Em binário', ('0000000' + c.toString(2)).slice(-8), ''], ['Duração de cada bit', f1(1e6 / bd), 'µs']]; },
    draw: function (g, W, H, s, t, C) {
      var c = (s.ch || 'A').charCodeAt(0) & 255, bits = [1, 0], i; for (i = 0; i < 8; i++) bits.push((c >> i) & 1); bits.push(1, 1);
      var lab = ['repouso', 'início'], x0 = 40, x1 = W - 40, sw = (x1 - x0) / bits.length, yh = 80, yl = 190, cur = (t * 3.2) % (bits.length + 1.5);
      for (i = 0; i < 8; i++) lab.push('bit ' + i); lab.push('fim', 'repouso');
      txt(g, 'HIGH', 4, yh + 5, C.mut, '12px "Segoe UI", Arial'); txt(g, 'LOW', 4, yl + 5, C.mut, '12px "Segoe UI", Arial');
      for (i = 0; i < bits.length; i++) {
        var x = x0 + i * sw, on = cur >= i && cur < i + 1, data = i >= 2 && i <= 9;
        g.fillStyle = on ? 'rgba(228,113,40,.22)' : data ? 'rgba(0,129,132,.08)' : 'rgba(127,140,141,.08)'; g.fillRect(x + 1, 50, sw - 2, 175);
        txt(g, lab[i], x + sw / 2, 245, on ? C.acc2 : C.mut, '12px "Segoe UI", Arial', 'center');
        if (i >= 1 && i <= 10) txt(g, bits[i], x + sw / 2, 42, data ? C.acc : C.mut, '700 20px Consolas, monospace', 'center');
      }
      g.strokeStyle = C.acc; g.lineWidth = 3.5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x0, yh);
      for (i = 0; i < bits.length; i++) { var y = bits[i] ? yh : yl; g.lineTo(x0 + i * sw, y); g.lineTo(x0 + (i + 1) * sw, y); }
      g.stroke();
      var xc = x0 + Math.min(cur, bits.length) * sw; g.strokeStyle = C.acc2; g.lineWidth = 2; g.beginPath(); g.moveTo(xc, 50); g.lineTo(xc, 225); g.stroke();
      txt(g, 'Serial.print(\'' + (s.ch || 'A') + '\')  →  10 bits no fio  →  ' + f2(1e4 / +s.baud) + ' ms', x0, H - 12, C.tx, '600 14px Consolas, monospace');
    }
  },
  {
    id: 'ohm', t: 'Lei de Ohm: a resistência do LED', intro: 'A resistência limita a corrente do LED. Parte da tensão da fonte "fica" no LED (depende da cor); a resistência tem de absorver o resto: R = (V fonte − V LED) ÷ corrente. Escolhe-se o valor comercial igual ou logo acima.',
    controls: [{ id: 'vs', type: 'select', label: 'Tensão do pino', opts: [['5', '5 V (UNO, Mega)'], ['3.3', '3,3 V (ESP)']], val: '5' }, { id: 'led', type: 'select', label: 'Cor do LED', opts: [['2.0', 'Vermelho'], ['2.1', 'Amarelo'], ['2.2', 'Verde'], ['3.2', 'Azul']], val: '2.0' }, { id: 'i', type: 'range', label: 'Corrente desejada', min: 1, max: 30, step: 1, val: 15, unit: ' mA' }],
    calc: function (s) { var vs = +s.vs, vf = +s.led, ok = vs - vf > 0.05, r = ok ? (vs - vf) / (s.i / 1000) : 0, rn = ok ? RVALS.filter(function (x) { return x >= r - 0.001; })[0] : 0, ir = ok ? (vs - vf) / rn * 1000 : 0; return { vs: vs, vf: vf, ok: ok, r: r, rn: rn, ir: ir, p: ok ? (vs - vf) * ir : 0 }; },
    out: function (s) { var k = this.calc(s); return k.ok ? [['Resistência calculada', Math.round(k.r), 'Ω'], ['Valor comercial a usar', fmtR(k.rn), ''], ['Corrente real', f1(k.ir), 'mA']] : [['Tensão insuficiente', '—', ''], ['O LED precisa de', f1(k.vf), 'V'], ['A fonte só tem', f1(k.vs), 'V']]; },
    draw: function (g, W, H, s, t, C) {
      var k = this.calc(s), col = { '2.0': '255,60,50', '2.1': '250,200,20', '2.2': '40,210,90', '3.2': '60,120,255' }[s.led], yT = 90, yB = 230, xL = 110, xR = W - 130;
      g.strokeStyle = C.tx; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath(); g.moveTo(xL, yT); g.lineTo(xR, yT); g.lineTo(xR, yB); g.lineTo(xL, yB); g.lineTo(xL, yT); g.stroke();
      g.fillStyle = C.pan; g.fillRect(xL - 30, 130, 60, 60); rr(g, xL - 34, 126, 68, 68, 8); g.strokeStyle = C.acc; g.stroke(); txt(g, f1(k.vs) + ' V', xL, 157, C.acc, '700 17px "Segoe UI", Arial', 'center'); txt(g, 'pino', xL, 177, C.mut, '12px "Segoe UI", Arial', 'center');
      g.fillStyle = C.pan; g.fillRect(W / 2 - 90, yT - 16, 130, 32); if (k.ok) drawRes(g, W / 2 - 25, yT, 100, k.rn, C);
      txt(g, k.ok ? fmtR(k.rn) : '?', W / 2 - 25, yT - 26, C.tx, '700 16px "Segoe UI", Arial', 'center'); txt(g, k.ok ? 'fica com ' + f1(k.vs - k.vf) + ' V' : '', W / 2 - 25, yT + 36, C.mut, '13px "Segoe UI", Arial', 'center');
      g.fillStyle = C.pan; g.fillRect(xR - 34, 126, 68, 68); ledGlow(g, xR, 160, 24, Math.min(1, k.ir / 20), col); txt(g, 'LED: ' + f1(k.vf) + ' V', xR + 40, 165, C.mut, '13px "Segoe UI", Arial');
      txt(g, 'GND', W / 2, yB + 22, C.mut, '13px "Segoe UI", Arial', 'center');
      if (k.ok) { var per = 2 * (xR - xL) + 2 * (yB - yT), nD = 14, sp = k.ir * 9; g.fillStyle = C.acc2; for (var i = 0; i < nD; i++) { var d = ((t * sp + i * per / nD) % per), x, y; if (d < xR - xL) { x = xL + d; y = yT; } else if (d < xR - xL + yB - yT) { x = xR; y = yT + d - (xR - xL); } else if (d < 2 * (xR - xL) + yB - yT) { x = xR - (d - (xR - xL) - (yB - yT)); y = yB; } else { x = xL; y = yB - (d - 2 * (xR - xL) - (yB - yT)); } if (Math.abs(x - (W / 2 - 25)) > 55 || y !== yT) { g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fill(); } } }
      var msg = !k.ok ? 'Esta fonte não chega para acender este LED.' : k.ir > 20 ? '⚠ Acima de 20 mA: ultrapassa o recomendado para um pino do Arduino.' : 'R = (' + f1(k.vs) + ' − ' + f1(k.vf) + ') ÷ ' + (s.i / 1000).toFixed(3).replace('.', ',') + ' = ' + Math.round(k.r) + ' Ω';
      txt(g, msg, W / 2, 40, !k.ok || k.ir > 20 ? '#dc2626' : C.tx, '600 15px "Segoe UI", Arial', 'center');
    }
  },
  {
    id: 'div', t: 'Divisor de tensão', intro: 'Duas resistências em série repartem a tensão na proporção dos seus valores. É assim que se lê um LDR, e é assim que se baixa um sinal de 5 V para os 3,3 V de um ESP32. Fórmula: V saída = V entrada × R2 ÷ (R1 + R2).',
    controls: [{ id: 'vin', type: 'select', label: 'Tensão de entrada', opts: [['5', '5 V'], ['3.3', '3,3 V']], val: '5' }, { id: 'r1', type: 'range', label: 'R1 (de cima)', min: 0, max: 48, step: 1, val: 24, fmt: function (v) { return fmtR(RVALS[v]); } }, { id: 'r2', type: 'range', label: 'R2 (de baixo)', min: 0, max: 48, step: 1, val: 28, fmt: function (v) { return fmtR(RVALS[v]); } }],
    out: function (s) { var a = RVALS[s.r1], b = RVALS[s.r2], vo = +s.vin * b / (a + b); return [['Tensão de saída', f2(vo), 'V'], ['Corrente no divisor', f2(+s.vin / (a + b) * 1000), 'mA'], ['Seguro para um ESP (≤ 3,3 V)?', vo <= 3.3 ? 'SIM' : 'NÃO', '']]; },
    draw: function (g, W, H, s, t, C) {
      var a = RVALS[s.r1], b = RVALS[s.r2], vin = +s.vin, k = b / (a + b), vo = vin * k, x = 170, yT = 30, yB = H - 30, yN = yT + (1 - k) * (yB - yT) * 0.6 + (yB - yT) * 0.2;
      g.strokeStyle = C.tx; g.lineWidth = 3; g.beginPath(); g.moveTo(x, yT); g.lineTo(x, yB); g.stroke();
      [[yT, yN, a, 'R1'], [yN, yB, b, 'R2']].forEach(function (q) { var m = (q[0] + q[1]) / 2; g.save(); g.translate(x, m); g.rotate(Math.PI / 2); g.fillStyle = C.pan; g.fillRect(-36, -14, 72, 28); drawRes(g, 0, 0, 62, q[2], C); g.restore(); txt(g, q[3] + ' = ' + fmtR(q[2]), x - 26, m + 5, C.tx, '600 14px "Segoe UI", Arial', 'right'); });
      txt(g, '+' + f1(vin) + ' V', x, yT - 8, '#dc2626', '700 15px "Segoe UI", Arial', 'center'); txt(g, 'GND', x, yB + 18, '#2563eb', '700 14px "Segoe UI", Arial', 'center');
      g.strokeStyle = C.acc; g.lineWidth = 3; g.beginPath(); g.moveTo(x, yN); g.lineTo(x + 130, yN); g.stroke(); g.fillStyle = C.acc; g.beginPath(); g.arc(x, yN, 6, 0, 7); g.fill();
      txt(g, 'saída = ' + f2(vo) + ' V', x + 140, yN + 6, C.acc, '700 19px Consolas, monospace');
      var bx = W - 150, bh = yB - yT; g.strokeStyle = C.line; g.lineWidth = 2; g.strokeRect(bx, yT, 46, bh);
      g.fillStyle = 'rgba(0,129,132,.3)'; g.fillRect(bx, yB - bh * (vo / 5), 46, bh * (vo / 5)); g.fillStyle = 'rgba(220,38,38,.15)'; g.fillRect(bx, yB - bh * (vin / 5), 46, 2);
      var y33 = yB - bh * 3.3 / 5; g.setLineDash([5, 4]); g.strokeStyle = C.acc2; g.beginPath(); g.moveTo(bx - 8, y33); g.lineTo(bx + 54, y33); g.stroke(); g.setLineDash([]); txt(g, '3,3 V', bx + 58, y33 + 4, C.acc2, '12px "Segoe UI", Arial'); txt(g, '5 V', bx + 58, yT + 8, C.mut, '12px "Segoe UI", Arial'); txt(g, '0 V', bx + 58, yB, C.mut, '12px "Segoe UI", Arial');
      txt(g, f1(vin) + ' × ' + fmtR(b) + ' ÷ (' + fmtR(a) + ' + ' + fmtR(b) + ')', x + 140, yN + 30, C.mut, '13px "Segoe UI", Arial');
    }
  },
  {
    id: 'eco', t: 'Ultrassons: medir pelo eco', intro: 'O HC-SR04 envia um "clique" de ultrassons e cronometra o tempo até o eco regressar. O som viaja a 343 m/s. Aqui o som está muito abrandado para se conseguir ver.',
    controls: [{ id: 'd', type: 'range', label: 'Distância ao obstáculo', min: 10, max: 400, step: 5, val: 150, unit: ' cm' }],
    out: function (s) { var us = s.d * 2 / 0.0343; return [['Tempo do eco', Math.round(us), 'µs'], ['Ou seja', f2(us / 1000), 'ms'], ['Distância calculada', f1(us * 0.0343 / 2), 'cm']]; },
    draw: function (g, W, H, s, t, C) {
      var xs = 90, xw = xs + 60 + (W - 200) * s.d / 400, y = 140, dur = 1.2 + s.d / 400 * 3, ph = (t % (dur + 0.9)) / dur, go = ph < 0.5, k = ph > 1 ? 1 : ph, xp = go ? xs + (xw - xs) * k * 2 : xw - (xw - xs) * (k - 0.5) * 2;
      g.fillStyle = '#1e3a8a'; rr(g, xs - 46, y - 46, 40, 92, 5); g.fill(); g.fillStyle = '#c9ced6'; [-22, 22].forEach(function (dy) { g.beginPath(); g.arc(xs - 12, y + dy, 15, 0, 7); g.fill(); });
      txt(g, 'T', xs - 12, y - 17, '#1e3a8a', '700 13px Arial', 'center'); txt(g, 'R', xs - 12, y + 27, '#1e3a8a', '700 13px Arial', 'center');
      g.fillStyle = C.acc2; g.fillRect(xw, 40, 14, 200); txt(g, 'obstáculo', xw + 7, 258, C.mut, '13px "Segoe UI", Arial', 'center');
      if (ph <= 1) { g.strokeStyle = go ? C.acc : '#7c3aed'; g.lineWidth = 3; for (var i = 0; i < 3; i++) { var x = xp + (go ? -1 : 1) * i * 12; if (x > xs && x < xw) { g.globalAlpha = 1 - i * 0.3; g.beginPath(); g.arc(x - (go ? 40 : -40), y, 40, go ? -0.6 : Math.PI - 0.6, go ? 0.6 : Math.PI + 0.6); g.stroke(); } } g.globalAlpha = 1; }
      var us = s.d * 2 / 0.0343 * Math.min(1, ph); txt(g, 'Echo em HIGH: ' + Math.round(us) + ' µs', xs + 30, 34, C.tx, '700 17px Consolas, monospace');
      txt(g, ph > 1 ? 'Eco recebido → distância = ' + Math.round(us) + ' × 0,0343 ÷ 2 = ' + f1(s.d) + ' cm' : go ? 'ida →' : '← volta', xs + 30, H - 14, ph > 1 ? C.acc : C.mut, '600 15px "Segoe UI", Arial');
      g.strokeStyle = C.line; g.lineWidth = 1; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(xs, 225); g.lineTo(xw, 225); g.stroke(); g.setLineDash([]); txt(g, s.d + ' cm', (xs + xw) / 2, 220, C.mut, '13px "Segoe UI", Arial', 'center');
    }
  }
];
