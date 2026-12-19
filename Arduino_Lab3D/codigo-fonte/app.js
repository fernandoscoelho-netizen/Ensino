/* Interface: separadores, painéis, vista 2D leve, pull-up/pull-down e programação. */
var $ = function (q, r) { return (r || document).querySelector(q); };
var $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }

var S = { colors: false, tab: 'placas', board: 'uno', sel: null, filter: null, use3D: false, exp: 0, es: {}, tour: -1, t0: Date.now() };
var V = null, PINS2D = {};

/* ---------- Realce de código ---------- */
var KW = 'void|int|float|long|unsigned|const|bool|char|String|if|else|for|while|return|byte|double';
var CN = 'HIGH|LOW|INPUT_PULLUP|INPUT|OUTPUT|LED_BUILTIN|true|false|RISING|FALLING|CHANGE|A[0-5]|DHT11|WL_CONNECTED|EXTERNAL';
var RX = new RegExp('(\\/\\/.*$)|("(?:[^"\\\\]|\\\\.)*"|\'(?:[^\'\\\\]|\\\\.)*\')|(^\\s*#\\w+)|(&lt;\\w+\\.h&gt;)|\\b(' + KW + ')\\b|\\b(' + CN + ')\\b|\\b(\\d+(?:\\.\\d+)?)\\b|\\b([A-Za-z_]\\w*)(?=\\s*\\()', 'gm');
function hl(code) {
  return esc(code).replace(RX, function (m, com, str, pre, inc, kw, cn, num, fn) {
    var c = com ? 'cm' : str ? 'st' : pre ? 'pp' : inc ? 'st' : kw ? 'kw' : cn ? 'cn' : num ? 'nu' : 'fn';
    return '<span class="' + c + '">' + m + '</span>';
  });
}
function codeBox(code, title) {
  var b = el('div', 'code');
  b.innerHTML = '<div class="code-h"><span>' + (title || 'sketch.ino') + '</span><button class="mini" type="button">Copiar</button></div><pre>' + hl(code) + '</pre>';
  $('button', b).onclick = function () {
    var btn = this, done = function () { btn.textContent = 'Copiado ✓'; setTimeout(function () { btn.textContent = 'Copiar'; }, 1400); };
    var fb = function () { var ta = el('textarea'); ta.value = code; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { } ta.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(code).then(done, fb); else fb();
  };
  return b;
}

/* ---------- Cores dos pinos ---------- */
function pinPaint(p) {
  var off = (S.tab === 'exp' ? BOARDS.uno : board()).female ? '#141518' : '#c9a23a', own = TAGS[p.tags[0]].c;
  if (S.tab === 'exp') { var u = EXPS[S.exp].pins.indexOf(p.key) >= 0; return { c: u ? own : off, on: u }; }
  if (S.filter) { var m = p.tags.indexOf(S.filter) >= 0; return { c: m ? TAGS[S.filter].c : off, on: m }; }
  if (S.sel === 'p:' + p.key) return { c: own, on: true };
  return { c: S.colors ? own : off, on: false };
}
function paint() {
  if (S.use3D) V.paint(pinPaint);
  else for (var k in PINS2D) { var r = pinPaint(PINS2D[k].p); PINS2D[k].e.setAttribute('fill', r.c); PINS2D[k].e.setAttribute('stroke', r.on ? '#fff' : 'rgba(0,0,0,.5)'); PINS2D[k].e.setAttribute('stroke-width', r.on ? 0.35 : 0.15); }
}

/* ---------- Vista 2D leve ---------- */
function svg(tag, a, txt) { var e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in a) e.setAttribute(k, a[k]); if (txt !== undefined) e.textContent = txt; return e; }
function draw2D(B, E) {
  var host = $('#view2d'); host.innerHTML = ''; PINS2D = {};
  var hw = B.L / 2, hd = B.W / 2, x0 = -hw - 10, z0 = -hd - 4, w = B.L + 16, h = B.W + 8;
  if (E) { x0 = -52; w = 104; h = 78 + hd + 8; if (E.id === 'sonar') h += 6; }
  var s = svg('svg', { viewBox: [x0, z0, w, h].join(' '), 'class': 'svg2d' });
  var lx = function (x) { return x - hw; }, lz = function (y) { return hd - y; };
  s.appendChild(svg('rect', { x: -hw, y: -hd, width: B.L, height: B.W, rx: 1.6, fill: B.pcb, stroke: 'rgba(255,255,255,.25)', 'stroke-width': 0.3 }));
  (B.silk || []).forEach(function (t) { s.appendChild(svg('text', { x: lx(t.x), y: lz(t.y), 'font-size': t.s, 'text-anchor': 'middle', 'dominant-baseline': 'middle', fill: 'rgba(255,255,255,' + (t.b ? 0.9 : 0.6) + ')', 'font-weight': t.b ? 800 : 600 }, t.t)); });
  B.comps.forEach(function (c) {
    var r = c.k === 'ecap' ? svg('circle', { cx: lx(c.x), cy: lz(c.y), r: c.w / 2, fill: c.color }) : svg('rect', { x: lx(c.x) - (c.rot ? c.d : c.w) / 2, y: lz(c.y) - (c.rot ? c.w : c.d) / 2, width: c.rot ? c.d : c.w, height: c.rot ? c.w : c.d, rx: 0.4, fill: c.color });
    r.setAttribute('stroke', 'rgba(255,255,255,.35)'); r.setAttribute('stroke-width', 0.2);
    if (c.name) { r.setAttribute('class', 'hit'); r.appendChild(svg('title', {}, c.name)); r.onclick = function () { if (S.tab === 'placas') select('c:' + c.id); }; }
    s.appendChild(r);
    if (c.twin) s.appendChild(svg('circle', { cx: lx(c.x) + c.twin, cy: lz(c.y), r: c.w / 2, fill: c.color, stroke: 'rgba(255,255,255,.35)', 'stroke-width': 0.2 }));
    if (c.label) s.appendChild(svg('text', { x: lx(c.x), y: lz(c.y), 'font-size': Math.min(2.2, c.w / [].concat(c.label)[0].length * 1.3), 'text-anchor': 'middle', 'dominant-baseline': 'middle', fill: c.metal ? '#30343b' : '#cfd6e0', 'pointer-events': 'none' }, [].concat(c.label)[0]));
  });
  B.pins.forEach(function (p) {
    var x = lx(p.x), z = lz(p.y), e = B.female ? svg('rect', { x: x - 1.05, y: z - 1.05, width: 2.1, height: 2.1, rx: 0.3 }) : svg('circle', { cx: x, cy: z, r: 1.05 });
    e.setAttribute('class', 'hit'); e.appendChild(svg('title', {}, p.label + ' · ' + TAGS[p.tags[0]].n)); e.onclick = function () { if (S.tab === 'placas') select('p:' + p.key); };
    s.appendChild(e); PINS2D[p.key] = { e: e, p: p, x: x, z: z };
    var t = (p.pwmMark ? '~' : '') + p.label, a = { 'font-size': 1.45, fill: '#f4f7fb', 'dominant-baseline': 'middle', 'font-weight': 700, 'pointer-events': 'none' };
    if (p.lab === 'down') { a.transform = 'translate(' + x + ' ' + (z + 2) + ') rotate(-90)'; a['text-anchor'] = 'end'; }
    else if (p.lab === 'up') { a.transform = 'translate(' + x + ' ' + (z - 2) + ') rotate(-90)'; a['text-anchor'] = 'start'; }
    else if (p.lab === 'left') { a.x = x - 2; a.y = z; a['text-anchor'] = 'end'; } else { a.x = x + 2; a.y = z; a['text-anchor'] = 'start'; }
    s.appendChild(svg('text', a, t));
  });
  if (E) {
    s.appendChild(svg('rect', { x: SLAB.x - SLAB.w / 2, y: SLAB.z - SLAB.d / 2, width: SLAB.w, height: SLAB.d, rx: 1.5, fill: '#e6e3d8' }));
    var end = function (ref) { var q = ref.split(':'); if (q[0] === 'p') return [PINS2D[q[1]].x, PINS2D[q[1]].z]; var m = q[1].split('.'), d = E.parts.filter(function (x) { return x.id === m[0]; })[0], t = partTerm(d, m[1]); return [t[0], t[2]]; };
    E.parts.forEach(function (d) {
      var f = FOOT[d.t]; if (!f[0]) return; if (d.rot) f = [f[1], f[0]];
      var r = svg('rect', { x: d.x - f[0] / 2, y: d.z - f[1] / 2, width: f[0], height: f[1], rx: 1, fill: d.t === 'led' ? (d.color || '#f33') : { rgb: '#d8dde6', buzzer: '#17181c', pir: '#15803d', lm35: '#17181c', lcd: '#166534', res: '#d8c39a', btn: '#1c1f25', pot: '#2563eb', ldr: '#b45309', dht: '#1d9bf0', sonar: '#1e3a8a', servo: '#2563eb' }[d.t], stroke: '#111', 'stroke-width': 0.25, id: 'p2-' + d.id });
      s.appendChild(r);
      if (d.label) s.appendChild(svg('text', { x: d.x, y: d.z + f[1] / 2 + 3.2, 'font-size': 2.6, 'text-anchor': 'middle', fill: '#1b2333', 'font-weight': 700 }, d.label));
    });
    E.wires.forEach(function (wr, i) {
      var a = end(wr.a), b = end(wr.b), mx = (a[0] + b[0]) / 2 + (i % 2 ? 5 : -5), mz = (a[1] + b[1]) / 2;
      s.appendChild(svg('path', { d: 'M' + a[0] + ' ' + a[1] + ' Q' + mx + ' ' + mz + ' ' + b[0] + ' ' + b[1], fill: 'none', stroke: wr.c === '#111827' ? '#0b0f17' : wr.c, 'stroke-width': 1, 'stroke-linecap': 'round', opacity: 0.92 }));
      [a, b].forEach(function (p) { s.appendChild(svg('circle', { cx: p[0], cy: p[1], r: 0.7, fill: '#d9dde4', stroke: '#111', 'stroke-width': 0.15 })); });
    });
  }
  host.appendChild(s);
}
function fx2D(f) { for (var k in f.led || {}) { var e = document.getElementById('p2-' + k); if (e) e.setAttribute('fill-opacity', 0.25 + 0.75 * f.led[k]); } }

/* ---------- Placas ---------- */
function board() { return BOARDS[S.board]; }
function showScene() {
  var B = S.tab === 'exp' ? BOARDS.uno : board(), E = S.tab === 'exp' ? EXPS[S.exp] : null;
  $('#view').style.display = S.use3D ? '' : 'none'; $('.vbtns').style.display = S.use3D ? '' : 'none'; $('#view2d').style.display = S.use3D ? 'none' : '';
  if (S.use3D) { V.active = true; if (E) V.setExperiment(E); else V.setBoard(B); V.resize(); } else draw2D(B, E);
  paint(); markSel();
}
function markSel() {
  if (!S.use3D) return;
  if (!S.sel || S.tab !== 'placas') return V.mark(null);
  var q = S.sel.split(':'); V.mark(q[0] === 'p' ? V.pins[q[1]].top : V.compTop(q[1]));
}
function select(sel, focus) {
  S.sel = sel; paint(); markSel(); renderInfo();
  if (focus && S.use3D && sel) { var q = sel.split(':'), v = q[0] === 'p' ? V.pins[q[1]].top : V.compTop(q[1]); V.goal.t.set(v.x * 0.6, 4, v.z * 0.6); V.dirty = true; }
}
function setFilter(f) { S.filter = S.filter === f ? null : f; renderLeft(); paint(); }
function chips(tags) { return '<div class="chips">' + tags.map(function (t) { return '<button type="button" class="chip" data-f="' + t + '" style="--c:' + TAGS[t].c + '">' + TAGS[t].n + '</button>'; }).join('') + '</div>'; }

function renderLeft() {
  var L = $('#left'); L.innerHTML = '';
  if (S.tab === 'placas') {
    var B = board();
    L.appendChild(el('div', 'ttl', 'Placas'));
    Object.keys(BOARDS).forEach(function (id) {
      var b = BOARDS[id], c = el('button', 'card' + (id === S.board ? ' on' : ''), '<b>' + b.short + '</b><span>' + b.tagline + '</span>'); c.type = 'button';
      c.onclick = function () { S.board = id; S.sel = null; S.filter = null; endTour(); renderLeft(); showScene(); renderInfo(); }; L.appendChild(c);
    });
    L.appendChild(el('div', 'ttl', 'Tipos de pinos <small>clica para realçar</small>'));
    var cnt = {}; B.pins.forEach(function (p) { p.tags.forEach(function (t) { cnt[t] = (cnt[t] || 0) + 1; }); });
    var box = el('div', 'legend');
    Object.keys(TAGS).forEach(function (t) {
      if (!cnt[t]) return;
      var b = el('button', 'leg' + (S.filter === t ? ' on' : ''), '<i style="background:' + TAGS[t].c + '"></i><span>' + TAGS[t].n + '</span><em>' + cnt[t] + '</em>'); b.type = 'button'; b.title = TAGS[t].d;
      b.onclick = function () { setFilter(t); if (S.filter) { S.sel = null; markSel(); renderInfo(); } }; box.appendChild(b);
    });
    L.appendChild(box);
    if (S.board === 'uno') { var tb = el('button', 'btn wide', '▶ Visita guiada ao UNO'); tb.type = 'button'; tb.onclick = function () { tourGo(0); }; L.appendChild(tb); }
  } else {
    L.appendChild(el('div', 'ttl', 'Experiências no UNO'));
    EXPS.forEach(function (e, i) {
      var c = el('button', 'card' + (i === S.exp ? ' on' : ''), '<b><span class="ico">' + e.icon + '</span>' + e.title + '</b><span>' + e.sub + '</span>'); c.type = 'button';
      c.onclick = function () { S.exp = i; initExp(); renderLeft(); showScene(); renderInfo(); }; L.appendChild(c);
    });
  }
}

function renderInfo() {
  var R = $('#right'); R.innerHTML = ''; R.scrollTop = 0;
  if (S.tab === 'exp') return renderExp(R);
  var B = board(), q = S.sel ? S.sel.split(':') : null;
  if (q && !(q[0] === 'p' ? B.pin(q[1]) : B.comp(q[1]))) { S.sel = null; q = null; }
  if (S.filter && !q) {
    var T = TAGS[S.filter], list = B.pins.filter(function (p) { return p.tags.indexOf(S.filter) >= 0; });
    R.appendChild(el('div', 'kicker', 'Tipo de pino'));
    R.appendChild(el('h2', '', '<i class="dot" style="background:' + T.c + '"></i>' + T.n));
    R.appendChild(el('p', '', T.d));
    R.appendChild(el('div', 'ttl', list.length + ' pinos nesta placa'));
    var w = el('div', 'pinlist'); list.forEach(function (p) { var b = el('button', 'mini', (p.pwmMark ? '~' : '') + p.label); b.type = 'button'; b.onclick = function () { select('p:' + p.key); }; w.appendChild(b); }); R.appendChild(w);
    return;
  }
  if (!q) {
    R.appendChild(el('div', 'kicker', 'Placa'));
    R.appendChild(el('h2', '', B.name)); R.appendChild(el('p', '', B.about));
    R.appendChild(el('div', 'tipbox', '👆 Clica num pino ou num componente da placa para veres o que é, a tensão, a corrente e um exemplo de código.'));
    R.appendChild(el('table', 'tb', B.specs.map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('')));
    return;
  }
  var back = el('button', 'mini back', '← ' + B.short); back.type = 'button'; back.onclick = function () { select(null); }; R.appendChild(back);
  if (q[0] === 'c') {
    var c = B.comp(q[1]);
    R.appendChild(el('div', 'kicker', 'Componente')); R.appendChild(el('h2', '', c.name));
    (c.desc || []).forEach(function (d) { R.appendChild(el('p', '', d)); });
    return;
  }
  var p = B.pin(q[1]);
  R.appendChild(el('div', 'kicker', 'Pino ' + (p.pwmMark ? '~' : '') + p.label)); R.appendChild(el('h2', '', p.name));
  var ch = el('div', '', chips(p.tags)); R.appendChild(ch);
  $$('.chip', ch).forEach(function (b) { b.onclick = function () { S.sel = null; S.filter = null; setFilter(b.dataset.f); markSel(); renderInfo(); }; });
  R.appendChild(el('div', 'kv', '<div><span>Tensão</span><b>' + p.volt + '</b></div><div><span>Corrente</span><b>' + p.cur + '</b></div>'));
  p.desc.forEach(function (d) { R.appendChild(el('p', '', d)); });
  if (p.code) R.appendChild(codeBox(p.code, 'exemplo'));
}

/* ---------- Visita guiada ---------- */
function tourGo(i) {
  S.tour = i; var st = TOUR[i], T = $('#tour'); T.hidden = false;
  T.innerHTML = '<div class="tour-n">' + (i + 1) + ' / ' + TOUR.length + '</div><b>' + st.t + '</b><p>' + st.d + '</p><div class="row"><button class="mini" id="tp" type="button"' + (i ? '' : ' disabled') + '>← Anterior</button><button class="mini" id="tx" type="button">Fechar</button><button class="btn" id="tn" type="button">' + (i < TOUR.length - 1 ? 'Seguinte →' : 'Terminar') + '</button></div>';
  $('#tp').onclick = function () { tourGo(i - 1); }; $('#tx').onclick = endTour; $('#tn').onclick = function () { if (i < TOUR.length - 1) tourGo(i + 1); else endTour(); };
  S.filter = null; S.sel = null;
  if (st.sel && st.sel[0] === 'f') { S.filter = st.sel.slice(2); if (S.use3D) { V.goal.t.set(0, 4, 0); V.dirty = true; } }
  renderLeft();
  if (st.sel && st.sel[0] === 'c') select(st.sel, true); else { paint(); markSel(); renderInfo(); if (!st.sel && S.use3D) V.view(-0.45, 0.8, 150, [0, 4, 0]); }
}
function endTour() { S.tour = -1; $('#tour').hidden = true; }

/* ---------- Controlos partilhados (experiências e demonstrações) ---------- */
function ctrls(cw, list, st, cb) {
  cw.innerHTML = '';
  list.forEach(function (c) {
    if (c.show && !c.show(st)) return;
    var w = el('div', 'ctrl');
    if (c.type === 'range') {
      var fmt = c.fmt || function (v) { return String(v).replace('.', ',') + (c.unit || ''); };
      w.innerHTML = '<label><span>' + c.label + '</span><b>' + fmt(st[c.id], st) + '</b></label><input type="range" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + st[c.id] + '">';
      $('input', w).oninput = function () { st[c.id] = +this.value; $('b', w).textContent = fmt(st[c.id], st); cb(); };
    } else if (c.type === 'select') {
      w.innerHTML = '<label><span>' + c.label + '</span></label><div class="seg">' + c.opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" class="' + (st[c.id] === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>';
      $$('button', w).forEach(function (b) { b.onclick = function () { st[c.id] = b.dataset.v; ctrls(cw, list, st, cb); cb(); }; });
    } else if (c.type === 'text') {
      w.innerHTML = '<label><span>' + c.label + '</span></label><input type="text" class="txt" maxlength="' + c.max + '">';
      var inp = $('input', w); inp.value = st[c.id]; inp.oninput = function () { st[c.id] = this.value.replace(/[^\x20-\x7e]/g, ''); cb(); };
    } else {
      w.innerHTML = '<button type="button" class="btn wide hold">' + c.label + ' <small>(manter premido)</small></button>';
      var b = $('button', w), set = function (v) { return function (e) { if (e.type.indexOf('key') === 0 && e.key !== ' ' && e.key !== 'Enter') return; st[c.id] = v; b.classList.toggle('down', v); cb(); }; };
      b.addEventListener('pointerdown', set(true)); b.addEventListener('pointerup', set(false)); b.addEventListener('pointerleave', set(false)); b.addEventListener('keydown', set(true)); b.addEventListener('keyup', set(false));
    }
    cw.appendChild(w);
  });
}
/* Som do buzzer (Web Audio) */
var AU = { ctx: null, osc: null, f: 0 };
function toneSet(f) {
  if (f === AU.f) return; AU.f = f;
  try {
    if (AU.osc) { AU.osc.stop(); AU.osc = null; }
    if (!f) return;
    if (!AU.ctx) AU.ctx = new (window.AudioContext || window.webkitAudioContext)();
    var o = AU.ctx.createOscillator(), g = AU.ctx.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.value = 0.04; o.connect(g); g.connect(AU.ctx.destination); o.start(); AU.osc = o;
  } catch (e) { }
}

/* ---------- Experiências ---------- */
var serialBuf = [], lastSerial = 0;
function initExp() { var E = EXPS[S.exp]; S.es = {}; E.controls.forEach(function (c) { S.es[c.id] = c.val; }); serialBuf = []; lastSerial = 0; }
function renderExp(R) {
  var E = EXPS[S.exp];
  R.appendChild(el('div', 'kicker', 'Experiência')); R.appendChild(el('h2', '', E.icon + ' ' + E.title));
  var cw = el('div', 'ctrls'); R.appendChild(cw);
  ctrls(cw, E.controls, S.es, function () { tick(true); });
  R.appendChild(el('div', 'ttl', 'Medições'));
  R.appendChild(el('div', 'meters', '')).id = 'meters';
  R.appendChild(el('div', 'ttl', 'Serial Monitor'));
  R.appendChild(el('pre', 'serial', '')).id = 'serial';
  R.appendChild(el('div', 'ttl', 'Código'));
  R.appendChild(el('div', '', '')).id = 'expcode';
  R.appendChild(el('div', 'ttl', 'Como funciona'));
  E.explain.forEach(function (d) { R.appendChild(el('p', '', d)); });
  lastCode = null; tick(true);
}
var lastCode = '';
function tick(force) {
  if (S.tab !== 'exp') return;
  var E = EXPS[S.exp], t = (Date.now() - S.t0) / 1000, r = E.run(S.es, t), m = $('#meters'); if (!m) return;
  m.innerHTML = r.read.map(function (x) { return '<div class="meter"><span>' + x[0] + '</span><b>' + x[1] + '<small>' + x[2] + '</small></b></div>'; }).join('');
  if (S.use3D) V.fx(r.fx); else fx2D(r.fx);
  toneSet(r.fx.tone || 0);
  if (r.serial && (t - lastSerial >= 1 || (force && t - lastSerial > 0.25))) { lastSerial = t; serialBuf.push(r.serial); if (serialBuf.length > 7) serialBuf.shift(); $('#serial').textContent = serialBuf.join('\n'); }
  var code = E.code(S.es); if (code !== lastCode) { lastCode = code; var h = $('#expcode'); h.innerHTML = ''; h.appendChild(codeBox(code)); }
}

/* ---------- Pull-up / Pull-down ---------- */
var PU = { mode: 'float', r: 10, press: false, con: false, bn: 0, v: 2.5, lvl: 'LOW', i: 0, buf: [], ph: 0 };
var PUM = {
  float: { n: 'Sem resistência', s: 'Entrada flutuante (errado)', mode: 'INPUT', d: ['Com o botão solto, o pino não está ligado a nada: fica "no ar" (flutuante). Funciona como uma pequena antena e apanha ruído elétrico do ambiente, da rede de 230 V e até da tua mão.', 'O resultado é uma tensão que passeia entre 0 e 5 V. O digitalRead() devolve HIGH e LOW ao acaso. O programa parece "avariado", mas o problema é a ligação.', 'Solução: garantir que o pino tem SEMPRE um caminho definido, para 0 V ou para 5 V. É para isso que servem as resistências de pull-down e pull-up.'] },
  down: { n: 'Pull-down', s: 'Resistência a GND', mode: 'INPUT', d: ['A resistência "puxa" o pino para baixo (GND). Com o botão solto, o pino fica ligado a 0 V através da resistência: lê LOW, sem dúvidas.', 'Ao premir, o botão liga o pino diretamente aos 5 V: lê HIGH. Uma pequena corrente passa pela resistência até ao GND (I = 5 V ÷ R).', 'Porquê 10 kΩ? Com uma resistência pequena gastava-se corrente a mais; sem resistência nenhuma (um fio) premir o botão fazia um curto-circuito entre 5 V e GND.'] },
  up: { n: 'Pull-up', s: 'Resistência a 5 V', mode: 'INPUT', d: ['A resistência "puxa" o pino para cima (5 V). Com o botão solto, o pino lê HIGH.', 'Ao premir, o botão liga o pino ao GND: lê LOW. A corrente passa pela resistência e pelo botão até ao GND (I = 5 V ÷ R).', 'A lógica fica invertida: premido = LOW. É a montagem mais usada, porque o botão só precisa de um fio até ao GND.'] },
  int: { n: 'INPUT_PULLUP', s: 'Resistência interna do chip', mode: 'INPUT_PULLUP', d: ['O microcontrolador já tem resistências de pull-up dentro do chip (20 a 50 kΩ no UNO). Ligam-se por programa com pinMode(pino, INPUT_PULLUP).', 'Fica igual à montagem pull-up, mas sem resistência externa: basta o botão entre o pino e o GND. Solto = HIGH, premido = LOW.', 'No UNO não existe pull-down interno. No ESP32 existem os dois: INPUT_PULLUP e INPUT_PULLDOWN.'] }
};
function puCalc() {
  var m = PU.mode, p = PU.press, c, R = m === 'int' ? 35 : PU.r;
  /* ressalto dos contactos: durante uns instantes o botão liga e desliga sozinho */
  if (PU.bn > 0) { PU.bn--; c = Math.random() < 0.5; } else c = p;
  PU.con = c; PU.ph += 0.16;
  if (c) PU.v += (((m === 'float' || m === 'down') ? 5 : 0) - PU.v) * 0.85;
  else if (m === 'float') { var n = 2.5 + 1.9 * Math.sin(PU.ph * 1.31) + 0.8 * Math.sin(PU.ph * 0.23 + 1) + 0.5 * Math.sin(PU.ph * 4.1) + (Math.random() - 0.5) * 0.9; PU.v += (Math.max(0, Math.min(5, n)) - PU.v) * 0.7; }
  else PU.v += ((m === 'down' ? 0 : 5) - PU.v) / (1 + R * 0.05);   /* com R maior, a tensão demora mais a estabilizar */
  PU.v = Math.max(0, Math.min(5, PU.v)); if (PU.v > 4.995) PU.v = 5; if (PU.v < 0.005) PU.v = 0;
  if (PU.v > 3) PU.lvl = 'HIGH'; else if (PU.v < 1.5) PU.lvl = 'LOW';
  PU.i = (c && m !== 'float') ? 5 / R : 0;
  PU.buf.push([PU.v, PU.lvl === 'HIGH' ? 1 : 0, p ? 1 : 0]); if (PU.buf.length > 300) PU.buf.shift();
}
function vcol(v) {
  var a = [59, 130, 246], b = [245, 158, 11], c = [239, 68, 68], t = Math.max(0, Math.min(1, v / 5)), p = t < 0.5 ? a : b, q = t < 0.5 ? b : c, k = t < 0.5 ? t * 2 : t * 2 - 1;
  return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(p[i] + (q[i] - p[i]) * k); }).join(',') + ')';
}
var RCOL = ['#111827', '#7c4a1e', '#dc2626', '#f97316', '#facc15', '#16a34a', '#2563eb', '#7c3aed', '#6b7280', '#f8fafc'];
function rbands(k) { var ohm = k * 1000, e = Math.floor(Math.log(ohm) / Math.LN10) - 1, d = Math.round(ohm / Math.pow(10, e)); if (d >= 100) { d = Math.round(d / 10); e++; } return [RCOL[Math.floor(d / 10)], RCOL[d % 10], RCOL[e]]; }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function puDraw() {
  var cv = $('#pusvg'), g = cv.getContext('2d'), m = PU.mode, p = PU.press, con = PU.con, cs = getComputedStyle(document.documentElement), C = {};
  ['tx', 'mut', 'pan', 'pan2', 'line', 'acc'].forEach(function (k) { C[k] = cs.getPropertyValue('--' + k).trim(); });
  var sc = cv.clientWidth ? cv.clientWidth / 760 : 1, fm = Math.max(1, Math.min(1.45, 0.62 / sc));
  var F = function (px, w, mono) { return (w || 600) + ' ' + Math.round(px * fm) + 'px ' + (mono ? 'Consolas,"Courier New",monospace' : '"Segoe UI","Open Sans",Arial,sans-serif'); };
  var hot = '#ef4444', cold = '#3b82f6', gold = '#d4a72c', nc = vcol(PU.v), X = 170, YT = 46, YN = 205, YB = 378, inv = m === 'up' || m === 'int';
  var top = inv ? 'R' : 'SW', bot = m === 'down' ? 'R' : m === 'float' ? 'X' : 'SW';
  var wire = function (pts, col, w, dash) { g.beginPath(); pts.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.strokeStyle = col; g.lineWidth = w || 5; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]); };
  var txt = function (s, x, y, font, col, al) { g.font = font; g.fillStyle = col; g.textAlign = al || 'left'; g.fillText(s, x, y); };
  g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, 760, 446); g.lineCap = 'round'; g.lineJoin = 'round';

  /* alimentação */
  wire([[70, YT], [270, YT]], hot, 8); txt('+5 V', 170, 28, F(15, 700), hot, 'center');
  wire([[70, YB], [380, YB]], cold, 8); wire([[150, YB + 11], [190, YB + 11]], cold, 3); wire([[159, YB + 18], [181, YB + 18]], cold, 3); txt('GND (0 V)', 392, YB + 5, F(14, 700), cold);

  var resistor = function (y1, y2, c1, c2) {
    var mid = (y1 + y2) / 2, bd = rbands(m === 'int' ? 33 : PU.r);
    wire([[X, y1], [X, mid - 32]], c1); wire([[X, mid + 32], [X, y2]], c2);
    if (m === 'int') { g.strokeStyle = C.acc; g.lineWidth = 1.6; g.setLineDash([6, 5]); rr(g, X - 30, mid - 46, 60, 92, 10); g.stroke(); g.setLineDash([]); }
    if (PU.i > 0) { var gl = g.createRadialGradient(X, mid, 6, X, mid, 50); gl.addColorStop(0, 'rgba(249,115,22,' + Math.min(0.6, 0.18 + PU.i * 0.1) + ')'); gl.addColorStop(1, 'rgba(249,115,22,0)'); g.fillStyle = gl; g.fillRect(X - 52, mid - 52, 104, 104); }
    rr(g, X - 12, mid - 31, 24, 62, 10); g.fillStyle = '#e8d3a2'; g.fill(); g.strokeStyle = '#a98b52'; g.lineWidth = 1.5; g.stroke();
    [bd[0], bd[1], bd[2], gold].forEach(function (col, i) { g.fillStyle = col; g.fillRect(X - 12, mid - 21 + i * 10 + (i === 3 ? 6 : 0), 24, 6); });
    txt(m === 'int' ? 'R interna' : 'R = ' + PU.r + ' kΩ', X - 38, mid - 1, F(14, 700), C.tx, 'right');
    txt(m === 'int' ? 'dentro do chip' : (m === 'down' ? 'pull-down' : 'pull-up'), X - 38, mid + 16 * fm, F(12), C.mut, 'right');
  };
  var button = function (y1, y2, c1, c2) {
    var mid = (y1 + y2) / 2, bx = con ? X + 13 : X + 24, cx = p ? X + 40 : X + 51;
    wire([[X, y1], [X, mid - 18]], c1); wire([[X, mid + 18], [X, y2]], c2);
    rr(g, X - 9, mid - 31, 48, 62, 7); g.fillStyle = C.pan2; g.fill(); g.strokeStyle = C.mut; g.lineWidth = 1.8; g.stroke();
    wire([[X, mid - 18], [X + 11, mid - 18]], gold, 6); wire([[X, mid + 18], [X + 11, mid + 18]], gold, 6);
    g.fillStyle = '#4b5563'; g.fillRect(bx + 2, mid - 4, cx - bx, 8);
    wire([[bx, mid - 21], [bx, mid + 21]], gold, 5);
    rr(g, cx, mid - 15, 14, 30, 5); g.fillStyle = '#1f2937'; g.fill();
    if (PU.bn > 0) { g.strokeStyle = '#facc15'; g.lineWidth = 2; [-18, 18].forEach(function (dy) { for (var a = 0; a < 6; a++) { var an = a * 1.05 + PU.ph, r1 = 4, r2 = 9 + Math.random() * 5; g.beginPath(); g.moveTo(X + 13 + Math.cos(an) * r1, mid + dy + Math.sin(an) * r1); g.lineTo(X + 13 + Math.cos(an) * r2, mid + dy + Math.sin(an) * r2); g.stroke(); } }); }
    if (p) { g.font = Math.round(26 * Math.min(fm, 1.2)) + 'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'left'; g.fillStyle = C.tx; g.fillText('👈', cx + 16, mid + 9); }
    txt('Botão ' + (p ? 'premido' : 'solto'), X - 20, mid - 1, F(14, 700), C.tx, 'right');
    txt(p ? 'circuito fechado' : 'circuito aberto', X - 20, mid + 16 * fm, F(12), C.mut, 'right');
  };
  var open = function (y1, y2, c1) {
    var mid = (y1 + y2) / 2, t = PU.ph;
    wire([[X, y1], [X, y1 + 20]], c1); g.beginPath(); g.arc(X, y1 + 24, 4, 0, 7); g.strokeStyle = c1; g.lineWidth = 2.5; g.stroke();
    txt('nada ligado', X + 14, y1 + 30, F(12), C.mut);
    if (!con) {
      [['⚡', 48, mid - 18, 'rede 230 V'], ['📱', 48, mid + 34, 'telemóvel'], ['✋', 118, mid + 62, 'mão']].forEach(function (s, k) {
        g.font = '22px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'center'; g.fillStyle = C.tx; g.fillText(s[0], s[1], s[2] + 7);
        var an = Math.atan2(y1 + 12 - s[2], X - s[1]);
        for (var a = 0; a < 3; a++) { var r = ((t * 7 + a * 20 + k * 9) % 60) + 16; g.beginPath(); g.arc(s[1], s[2], r, an - 0.55, an + 0.55); g.strokeStyle = 'rgba(245,158,11,' + (0.85 * (1 - (r - 16) / 60)).toFixed(2) + ')'; g.lineWidth = 2.2; g.stroke(); }
      });
      txt('ruído elétrico do ambiente', 20, mid - 46, F(12, 700), '#d97706');
    }
  };
  var part = function (kind, y1, y2, c1, c2) { if (kind === 'R') resistor(y1, y2, c1, c2); else if (kind === 'SW') button(y1, y2, c1, c2); else open(y1, y2, c1); };
  part(top, YT, YN, hot, nc); part(bot, YN, YB, nc, cold);

  /* corrente: pontos a descer dos 5 V para o GND */
  if (PU.i > 0) {
    PU.off = ((PU.off || 0) + 0.9 + Math.min(4.5, PU.i * 0.9)) % 24;
    for (var y = YT + PU.off; y < YB; y += 24) { g.beginPath(); g.arc(X, y, 3.4, 0, 7); g.fillStyle = '#fde047'; g.fill(); g.strokeStyle = '#854d0e'; g.lineWidth = 1; g.stroke(); }
    txt('I = ' + f2(PU.i) + ' mA ↓', X + 16, YT + 26 * Math.min(fm, 1.15), F(13, 700), '#b45309');
  }

  /* nó do pino, chip e LED */
  wire([[X, YN], [476, YN]], nc, 5); g.beginPath(); g.arc(X, YN, 7, 0, 7); g.fillStyle = nc; g.fill();
  txt('I ≈ 0', 436, YN - 9, F(11), C.mut, 'center');
  for (var i = 0; i < 6; i++) { g.fillStyle = (i === 3) ? nc : '#b6bcc6'; g.fillRect(474, 123 + i * 26, 14, 8); g.fillStyle = '#b6bcc6'; g.fillRect(652, 123 + i * 26, 14, 8); }
  rr(g, 486, 110, 168, 166, 10); g.fillStyle = '#1f2428'; g.fill(); g.beginPath(); g.arc(570, 110, 9, 0, Math.PI); g.fillStyle = '#3a4148'; g.fill();
  txt('ATmega328P', 570, 140, F(11), '#9aa4ae', 'center'); txt('pino 2 · ' + PUM[m].mode, 570, 162, F(m === 'int' ? 11.5 : 13, 700), '#f1f5f9', 'center');
  txt('digitalRead(2)', 570, 200, F(11, 500, 1), '#9aa4ae', 'center'); txt(PU.lvl, 570, 240, F(28, 700, 1), PU.lvl === 'HIGH' ? '#f87171' : '#60a5fa', 'center');
  var on = inv ? PU.lvl === 'LOW' : PU.lvl === 'HIGH';
  wire([[570, 276], [570, 300]], '#9aa4ae', 2.5);
  if (on) { var lg = g.createRadialGradient(570, 314, 3, 570, 314, 34); lg.addColorStop(0, 'rgba(250,204,21,.75)'); lg.addColorStop(1, 'rgba(250,204,21,0)'); g.fillStyle = lg; g.fillRect(532, 276, 76, 76); }
  g.beginPath(); g.arc(570, 314, 11, 0, 7); g.fillStyle = on ? '#facc15' : '#9ca3af'; g.fill(); g.strokeStyle = on ? '#a16207' : '#6b7280'; g.lineWidth = 1.5; g.stroke();
  txt('LED 13 ' + (on ? 'aceso' : 'apagado'), 570, 348 + 4 * fm, F(12, 700), C.tx, 'center');

  /* escala de níveis lógicos */
  var GY = function (v) { return 276 - v / 5 * 166; };
  g.fillStyle = 'rgba(239,68,68,.75)'; g.fillRect(698, GY(5), 22, GY(3) - GY(5)); g.fillStyle = 'rgba(148,163,184,.55)'; g.fillRect(698, GY(3), 22, GY(1.5) - GY(3)); g.fillStyle = 'rgba(59,130,246,.8)'; g.fillRect(698, GY(1.5), 22, GY(0) - GY(1.5));
  g.save(); g.translate(709, GY(4)); g.rotate(-Math.PI / 2); txt('HIGH', 0, 4, F(11, 700), '#fff', 'center'); g.restore();
  g.save(); g.translate(709, GY(0.75)); g.rotate(-Math.PI / 2); txt('LOW', 0, 4, F(11, 700), '#fff', 'center'); g.restore();
  txt('?', 709, GY(2.25) + 5, F(13, 700), C.tx, 'center');
  [[5, '5 V'], [3, '3 V'], [1.5, '1,5'], [0, '0 V']].forEach(function (q) { txt(q[1], 725, GY(q[0]) + (q[0] === 5 ? 9 : q[0] === 0 ? 0 : 4), F(10), C.mut); });
  var gy = GY(PU.v); g.beginPath(); g.moveTo(696, gy); g.lineTo(680, gy - 8); g.lineTo(680, gy + 8); g.closePath(); g.fillStyle = nc; g.fill(); g.strokeStyle = C.tx; g.lineWidth = 1; g.stroke();

  /* multímetro */
  wire([[320, YN], [320, 262]], '#dc2626', 2.5); g.beginPath(); g.arc(320, YN, 5, 0, 7); g.fillStyle = '#dc2626'; g.fill();
  wire([[356, 346], [356, YB]], '#111827', 2.5); g.beginPath(); g.arc(356, YB, 5, 0, 7); g.fillStyle = '#111827'; g.fill();
  rr(g, 288, 262, 100, 86, 10); g.fillStyle = '#f5b800'; g.fill(); g.strokeStyle = '#a37a00'; g.lineWidth = 2; g.stroke();
  rr(g, 296, 270, 84, 34, 4); g.fillStyle = '#cfdcbd'; g.fill(); txt(f2(PU.v) + ' V', 338, 295, F(19, 700, 1).replace(Math.round(19 * fm) + 'px', '19px'), '#16240e', 'center');
  g.beginPath(); g.arc(338, 326, 12, 0, 7); g.fillStyle = '#1f2937'; g.fill(); wire([[338, 326], [338 + 9 * Math.sin(-0.6), 326 - 9 * Math.cos(-0.6)]], '#f8fafc', 2.5);
  txt('V', 312, 331, '700 12px Arial', '#1f2937', 'center'); txt('COM', 366, 330, '700 9px Arial', '#1f2937', 'center');
  txt('voltímetro', 396, 300, F(12), C.mut);

  /* legenda do estado */
  var cap = m === 'float' ? (p ? 'Botão premido: o pino fica ligado aos 5 V e lê HIGH' : 'Pino "no ar": a tensão varia com o ruído e a leitura muda ao acaso')
    : m === 'down' ? (p ? 'Botão premido: o pino recebe 5 V (HIGH) e passa corrente na resistência' : 'Botão solto: a resistência puxa o pino para 0 V (LOW)')
    : (p ? 'Botão premido: o pino fica ligado ao GND (LOW). Lógica invertida!' : 'Botão solto: a resistência puxa o pino para 5 V (HIGH)');
  txt(cap, 380, 432, F(13.5, 700), C.tx, 'center');

  if (!(PU.fr = ((PU.fr || 0) + 1) % 5)) $('#pum').innerHTML = [['Tensão no pino', f2(PU.v), 'V'], ['digitalRead(2)', PU.lvl, ''], ['Corrente na resistência', PU.i ? f2(PU.i) : '0', 'mA']].map(function (x) { return '<div class="meter"><span>' + x[0] + '</span><b>' + x[1] + '<small>' + x[2] + '</small></b></div>'; }).join('');
  puScope(fm);
}
function puScope(fm) {
  var c = $('#scope'), g = c.getContext('2d'), x0 = 52, x1 = 744, n = PU.buf.length, dx = (x1 - x0) / 300, tr = 0, i;
  var F = function (px, w) { return (w || 600) + ' ' + Math.round(px * fm) + 'px "Segoe UI","Open Sans",Arial,sans-serif'; };
  var Y = function (v) { return 172 - v / 5 * 124; }, PX = function (k) { return x1 - (n - 1 - k) * dx; };
  var txt = function (s, x, y, font, col, al) { g.font = font; g.fillStyle = col; g.textAlign = al || 'left'; g.fillText(s, x, y); };
  g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, 760, 250); g.lineJoin = 'round'; g.lineCap = 'butt'; g.shadowBlur = 0;
  rr(g, 0, 0, 760, 250, 10); g.fillStyle = '#232b36'; g.fill(); rr(g, 7, 7, 746, 236, 7); g.fillStyle = '#05140f'; g.fill();
  g.fillStyle = 'rgba(239,68,68,.16)'; g.fillRect(x0, Y(5), x1 - x0, Y(3) - Y(5)); g.fillStyle = 'rgba(59,130,246,.2)'; g.fillRect(x0, Y(1.5), x1 - x0, Y(0) - Y(1.5));
  g.lineWidth = 1; g.strokeStyle = 'rgba(120,255,190,.13)';
  for (i = 0; i <= 10; i++) { g.beginPath(); g.moveTo(x1 - i * 30 * dx, Y(5)); g.lineTo(x1 - i * 30 * dx, 226); g.stroke(); }
  for (i = 0; i <= 5; i++) { g.beginPath(); g.moveTo(x0, Y(i)); g.lineTo(x1, Y(i)); g.stroke(); }
  g.setLineDash([6, 5]); g.strokeStyle = '#f87171'; g.beginPath(); g.moveTo(x0, Y(3)); g.lineTo(x1, Y(3)); g.stroke(); g.strokeStyle = '#60a5fa'; g.beginPath(); g.moveTo(x0, Y(1.5)); g.lineTo(x1, Y(1.5)); g.stroke(); g.setLineDash([]);
  txt('acima de 3 V lê HIGH', x0 + 6, Y(3) - 5, F(11), '#fca5a5'); txt('abaixo de 1,5 V lê LOW', x0 + 6, Y(1.5) + 12 * fm, F(11), '#93c5fd'); txt('zona indefinida', x0 + 6, Y(2.25) + 4, F(11), '#fcd34d');
  txt('5 V', x0 - 6, Y(5) + 9, F(11), '#9fb3ad', 'right'); txt('0 V', x0 - 6, Y(0) + 2, F(11), '#9fb3ad', 'right'); txt('1', x0 - 6, 204, F(11, 700), '#fde047', 'right'); txt('0', x0 - 6, 226, F(11, 700), '#fde047', 'right');
  if (n > 1) {
    g.fillStyle = 'rgba(255,255,255,.75)'; for (i = 0; i < n; i++) if (PU.buf[i][2]) g.fillRect(PX(i) - dx, 232, dx + 0.6, 4);
    g.strokeStyle = '#5ef2a0'; g.shadowColor = '#5ef2a0'; g.shadowBlur = 7; g.lineWidth = 2.2; g.beginPath();
    for (i = 0; i < n; i++) { if (i) g.lineTo(PX(i), Y(PU.buf[i][0])); else g.moveTo(PX(i), Y(PU.buf[i][0])); } g.stroke();
    g.strokeStyle = '#fde047'; g.shadowColor = '#fde047'; g.shadowBlur = 5; g.lineWidth = 2; g.beginPath();
    for (i = 0; i < n; i++) { var yd = PU.buf[i][1] ? 200 : 222; if (i) { if (PU.buf[i][1] !== PU.buf[i - 1][1]) { tr++; g.lineTo(PX(i), PU.buf[i - 1][1] ? 200 : 222); } g.lineTo(PX(i), yd); } else g.moveTo(PX(i), yd); } g.stroke(); g.shadowBlur = 0;
  }
  txt('CH1 tensão no pino: ' + f2(PU.v) + ' V', x0, 26, F(12, 700), '#5ef2a0'); txt('CH2 digitalRead: ' + PU.lvl, 290, 26, F(12, 700), '#fde047');
  txt('mudanças em 10 s: ' + tr, x1 - 4, 26, F(12, 700), tr > 6 ? '#fca5a5' : '#e2e8f0', 'right');
  txt('▬ botão premido', x0, 240, F(9.5), '#cbd5e1');
}
var puLast = 0;
function puLoop(ts) { requestAnimationFrame(puLoop); if (S.tab !== 'pull' || document.hidden || ts - puLast < 30) return; puLast = ts; puCalc(); puDraw(); }
function puCode() {
  var m = PU.mode, inv = m === 'up' || m === 'int';
  return 'const int BOTAO = 2;\n\nvoid setup() {\n  // ' + (m === 'float' ? 'sem resistência: leitura ao acaso!' : m === 'int' ? 'liga a resistência de pull-up interna' : 'resistência externa de ' + PU.r + ' kΩ') + '\n  pinMode(BOTAO, ' + PUM[m].mode + ');\n  pinMode(LED_BUILTIN, OUTPUT);\n}\n\nvoid loop() {\n  // botão premido = ' + (inv ? 'LOW' : 'HIGH') + '\n  if (digitalRead(BOTAO) == ' + (inv ? 'LOW' : 'HIGH') + ') {\n    digitalWrite(LED_BUILTIN, HIGH);\n  } else {\n    digitalWrite(LED_BUILTIN, LOW);\n  }\n}';
}
function puRender() {
  var M = $('#pumodes'); M.innerHTML = '';
  Object.keys(PUM).forEach(function (k) { var b = el('button', 'card' + (k === PU.mode ? ' on' : ''), '<b>' + PUM[k].n + '</b><span>' + PUM[k].s + '</span>'); b.type = 'button'; b.onclick = function () { PU.mode = k; PU.buf = []; puRender(); }; M.appendChild(b); });
  $('#purw').style.display = (PU.mode === 'down' || PU.mode === 'up') ? '' : 'none';
  var X = $('#putext'); X.innerHTML = '<div class="kicker">' + PUM[PU.mode].s + '</div><h2>' + PUM[PU.mode].n + '</h2>' + PUM[PU.mode].d.map(function (d) { return '<p>' + d + '</p>'; }).join('');
  X.appendChild(codeBox(puCode()));
  puCalc(); puDraw();
}
function puInit() {
  var b = $('#pupress'), set = function (v) { return function (e) { if (e.type.indexOf('key') === 0 && e.key !== ' ' && e.key !== 'Enter') return; if ($('#pulock').checked && !v) return; if (PU.press !== v) PU.bn = 3; PU.press = v; b.classList.toggle('down', v); }; };
  b.addEventListener('pointerdown', set(true)); b.addEventListener('pointerup', set(false)); b.addEventListener('pointerleave', set(false)); b.addEventListener('keydown', set(true)); b.addEventListener('keyup', set(false));
  $('#pulock').onchange = function () { if (PU.press !== this.checked) PU.bn = 3; PU.press = this.checked; b.classList.toggle('down', PU.press); };
  $('#pur').oninput = function () { PU.r = +this.value; $('#purv').textContent = PU.r + ' kΩ'; puRender(); };
  puRender(); requestAnimationFrame(puLoop);
}

/* ---------- Programar ---------- */
var PG = { i: 0, step: -1, run: false, loops: 0, timer: null, speed: 1 };
var BSTEPS = []; BLINK.forEach(function (l, i) { if (l.a) BSTEPS.push(i); });
function blinkShow() {
  var li = PG.step < 0 ? -1 : BSTEPS[PG.step], L = li < 0 ? null : BLINK[li];
  $$('#blines div').forEach(function (d, i) { d.className = (i === li ? 'cur ' : '') + (BLINK[i].z || ''); });
  if (L && L.a === 'on') PG.led = true; if (L && L.a === 'off') PG.led = false; if (!L) PG.led = false;
  $('#bled').classList.toggle('on', !!PG.led);
  $('#bmsg').textContent = L ? L.m : 'Carrega em Executar ou em Passo a passo. O programa começa sempre pelo setup().';
  $('#bphase').innerHTML = '<span class="' + (L && L.z === 's' ? 'on' : '') + '">setup() · 1 vez</span><span class="' + (L && L.z === 'l' ? 'on' : '') + '">loop() · volta nº ' + (PG.loops + (L && L.z === 'l' ? 1 : 0)) + '</span>';
}
function blinkNext() {
  if (PG.step >= 0 && BLINK[BSTEPS[PG.step]].a === 'end') { PG.loops++; PG.step = 1; } else PG.step++;
  blinkShow();
  if (PG.run) { var L = BLINK[BSTEPS[PG.step]]; PG.timer = setTimeout(blinkNext, (L.a === 'wait' ? 1000 : 650) / PG.speed); }
}
function blinkStop() { PG.run = false; clearTimeout(PG.timer); var b = $('#brun'); if (b) b.textContent = '▶ Executar'; }
function progRender() {
  blinkStop();
  var N = $('#prognav'); N.innerHTML = '<div class="ttl">Programação</div>';
  PROG.forEach(function (p, i) { var b = el('button', 'card' + (i === PG.i ? ' on' : ''), '<b>' + (i + 1) + '. ' + p.t + '</b>'); b.type = 'button'; b.onclick = function () { PG.i = i; progRender(); }; N.appendChild(b); });
  var P = PROG[PG.i], M = $('#progmain'); M.innerHTML = ''; M.scrollTop = 0;
  M.appendChild(el('div', 'kicker', 'Tema ' + (PG.i + 1) + ' de ' + PROG.length)); M.appendChild(el('h2', '', P.t));
  if (P.h) M.appendChild(el('div', 'prose', P.h));
  if (P.blink) {
    PG.step = -1; PG.loops = 0;
    var w = el('div', 'blink', '<div class="bl-code"><div class="code-h"><span>Blink.ino</span></div><div id="blines">' + BLINK.map(function (l) { return '<div>' + (hl(l.c) || '&nbsp;') + '</div>'; }).join('') + '</div></div><div class="bl-side"><div id="bphase" class="phase"></div><div class="ledbox"><div id="bled" class="bled"></div><span>LED no pino 13</span></div><p id="bmsg" class="bmsg"></p><div class="row"><button class="btn" id="brun" type="button">▶ Executar</button><button class="mini" id="bstep" type="button">Passo a passo</button><button class="mini" id="breset" type="button">Reset</button></div><label class="spd">Velocidade <select id="bspd"><option value="0.5">Lenta</option><option value="1" selected>Normal</option><option value="3">Rápida</option></select></label></div>');
    M.appendChild(w); blinkShow();
    $('#brun').onclick = function () { if (PG.run) return blinkStop(); PG.run = true; this.textContent = '❚❚ Pausa'; blinkNext(); };
    $('#bstep').onclick = function () { blinkStop(); blinkNext(); };
    $('#breset').onclick = function () { blinkStop(); PG.step = -1; PG.loops = 0; blinkShow(); };
    $('#bspd').onchange = function () { PG.speed = +this.value; };
  }
  if (P.des) { var dg = el('div', 'fcards'); DESAFIOS.forEach(function (d, i) { dg.appendChild(el('div', 'fcard', '<code>' + (i + 1) + '. ' + d[1] + '</code><em class="lvl">' + d[0] + '</em><span>' + d[2] + '</span>')); }); M.appendChild(dg); }
  if (P.cards) { var g = el('div', 'fcards'); P.cards.forEach(function (c) { g.appendChild(el('div', 'fcard', '<code>' + esc(c[0]) + '</code><span>' + c[1] + '</span>')); }); M.appendChild(g); }
  if (P.code) M.appendChild(codeBox(P.code));
  if (P.extra) M.appendChild(el('div', 'prose', P.extra));
  if (P.code2) M.appendChild(codeBox(P.code2, 'main.cpp (escondido)'));
  var nav = el('div', 'row end');
  if (PG.i > 0) { var a = el('button', 'mini', '← Tema anterior'); a.type = 'button'; a.onclick = function () { PG.i--; progRender(); }; nav.appendChild(a); }
  if (PG.i < PROG.length - 1) { var b2 = el('button', 'btn', 'Tema seguinte →'); b2.type = 'button'; b2.onclick = function () { PG.i++; progRender(); }; nav.appendChild(b2); }
  M.appendChild(nav);
}

/* ---------- Demonstrações ---------- */
var DM = { i: 0, st: {}, raf: 0 };
function demoRender() {
  var N = $('#demonav'); N.innerHTML = '<div class="ttl">Demonstrações</div>';
  DEMOS.forEach(function (d, i) { var b = el('button', 'card' + (i === DM.i ? ' on' : ''), '<b>' + d.t + '</b>'); b.type = 'button'; b.onclick = function () { DM.i = i; demoRender(); }; N.appendChild(b); });
  var D = DEMOS[DM.i]; if (!DM.st[D.id]) { DM.st[D.id] = {}; D.controls.forEach(function (c) { DM.st[D.id][c.id] = c.val; }); }
  var st = DM.st[D.id], M = $('#demomain'); M.innerHTML = '';
  M.appendChild(el('div', 'kicker', 'Demonstração ' + (DM.i + 1) + ' de ' + DEMOS.length)); M.appendChild(el('h2', '', D.t)); M.appendChild(el('p', '', D.intro));
  M.appendChild(el('div', 'pu-card demo-c', '<canvas id="democv" width="860" height="280"></canvas>'));
  var row = el('div', 'demo-row'), cw = el('div', 'ctrls'), mt = el('div', 'meters'); mt.id = 'demom'; row.appendChild(cw); row.appendChild(mt); M.appendChild(row);
  var upd = function () { if (st.ch === '') return; mt.innerHTML = D.out(st).map(function (x) { return '<div class="meter"><span>' + x[0] + '</span><b>' + x[1] + '<small>' + x[2] + '</small></b></div>'; }).join(''); };
  ctrls(cw, D.controls, st, upd); upd();
  cancelAnimationFrame(DM.raf);
  var frame = function (ts) {
    if (S.tab !== 'demo') return; DM.raf = requestAnimationFrame(frame);
    var c = $('#democv'); if (!c) return; var g = c.getContext('2d'), cs = getComputedStyle(document.documentElement), C = {};
    ['tx', 'mut', 'acc', 'acc2', 'line', 'pan'].forEach(function (k) { C[k] = cs.getPropertyValue('--' + k).trim(); });
    g.clearRect(0, 0, c.width, c.height); g.textBaseline = 'alphabetic'; D.draw(g, c.width, c.height, st, ts / 1000, C);
  };
  DM.raf = requestAnimationFrame(frame);
}

/* ---------- Comparar ---------- */
function compRender() {
  var h = '<div class="kicker">Guia técnico</div><h2>Comparação das placas</h2><div class="tbw"><table class="tb cmp">';
  COMPARE.forEach(function (r, i) { h += '<tr>' + r.map(function (c, j) { return (i === 0 || j === 0 ? '<th>' : '<td>') + c + (i === 0 || j === 0 ? '</th>' : '</td>'); }).join('') + '</tr>'; });
  h += '</table></div><div class="fcards">' + Object.keys(BOARDS).map(function (id) { var b = BOARDS[id]; return '<div class="fcard"><code>' + b.name + '</code><span>' + b.about + '</span><button class="mini" type="button" data-b="' + id + '">Ver em 3D →</button></div>'; }).join('') + '</div>';
  h += '<div class="docs"><a class="btn" href="Guia_Aluno.pdf" target="_blank" rel="noopener">Guia do aluno (PDF)</a><a class="btn" href="Guia_Professor.pdf" target="_blank" rel="noopener">Guia do professor (PDF)</a><span>Os guias têm de estar na mesma pasta que este ficheiro.</span></div>';
  GUIA.forEach(function (s) {
    h += '<h3>' + s.t + '</h3><div class="tbw"><table class="tb">' + (s.head ? '<tr>' + s.head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>' : '');
    s.rows.forEach(function (r) { h += '<tr>' + r.map(function (c, j) { return (j === 0 && !s.head ? '<th>' : '<td>') + esc(c) + (j === 0 && !s.head ? '</th>' : '</td>'); }).join('') + '</tr>'; });
    h += '</table></div>';
  });
  h += '<div class="tipbox">⚠️ Regra de segurança: UNO e Mega trabalham a 5 V; ESP32 e ESP8266 trabalham a 3,3 V. Um sensor que devolve 5 V (como o Echo do HC-SR04) não pode ser ligado diretamente a um ESP.</div><p class="fine">Modelos 3D estilizados, criados para fins didáticos. As dimensões e a disposição dos pinos seguem as placas reais, mas a posição dos componentes é aproximada. Dados técnicos baseados na documentação oficial (docs.arduino.cc) e nas fichas técnicas da Espressif. Arduino, ESP32 e ESP8266 são marcas dos respetivos titulares.</p>';
  $('#compmain').innerHTML = h;
  $$('#compmain [data-b]').forEach(function (b) { b.onclick = function () { S.board = b.dataset.b; S.sel = null; S.filter = null; setTab('placas'); }; });
}

/* ---------- Separadores e arranque ---------- */
function setTab(t) {
  S.tab = t; endTour(); blinkStop();
  $$('#tabs button').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === t); });
  var lab = t === 'placas' || t === 'exp';
  $('#lab').hidden = !lab; $('#pull').hidden = t !== 'pull'; $('#prog').hidden = t !== 'prog'; $('#comp').hidden = t !== 'comp'; $('#demo').hidden = t !== 'demo'; toneSet(0);
  if (V) V.active = lab && S.use3D;
  if (lab) { if (t === 'exp') initExp(); renderLeft(); showScene(); renderInfo(); $('#hint').textContent = S.use3D ? 'Arrastar: rodar · Roda do rato: zoom · Botão direito: mover' + (t === 'placas' ? ' · Clique: explorar' : '') : 'Vista 2D leve' + (t === 'placas' ? ' · Clica num pino ou componente' : ''); }
  if (t === 'pull') puRender(); if (t === 'prog') progRender(); if (t === 'comp') compRender(); if (t === 'demo') demoRender();
}
function init() {
  S.use3D = hasWebGL();
  if (S.use3D) {
    try {
      V = new Viewer($('#view'));
      V.onPick = function (u) { if (S.tab !== 'placas') return; if (S.tour >= 0) endTour(); if (!u) return select(null); if (S.filter) { S.filter = null; renderLeft(); } select(u.kind === 'pin' ? 'p:' + u.key : 'c:' + u.id); };
      V.onHover = function (u, x, y) {
        var tip = $('#tip'); if (!u) { tip.hidden = true; return; }
        var B = V.board, o = u.kind === 'pin' ? B.pin(u.key) : B.comp(u.id);
        tip.innerHTML = u.kind === 'pin' ? '<b>' + (o.pwmMark ? '~' : '') + o.label + '</b> ' + o.tags.map(function (t) { return '<i style="background:' + TAGS[t].c + '"></i>'; }).join('') + '<span>' + o.name + '</span>' : '<b>' + o.name + '</b>';
        tip.hidden = false; tip.style.left = Math.min(window.innerWidth - 260, x + 14) + 'px'; tip.style.top = (y + 16) + 'px';
      };
      window.addEventListener('resize', function () { V.resize(); });
      if (window.ResizeObserver) new ResizeObserver(function () { V.resize(); }).observe($('#view'));
    } catch (e) { S.use3D = false; V = null; }
  }
  if (!V) { $('#b3d').disabled = true; $('#b3d').title = 'Este computador não suporta 3D (WebGL). A usar a vista 2D.'; }
  $('#b3d').textContent = S.use3D ? 'Vista 2D leve' : 'Vista 3D';
  $('#b3d').onclick = function () { if (!V) return; S.use3D = !S.use3D; V.active = S.use3D; this.textContent = S.use3D ? 'Vista 2D leve' : 'Vista 3D'; if (S.tab !== 'placas' && S.tab !== 'exp') return; setTab(S.tab); };
  $('#bth').onclick = function () { var d = document.documentElement; d.dataset.theme = d.dataset.theme === 'light' ? 'dark' : 'light'; try { localStorage.setItem('a3d-tema2', d.dataset.theme); } catch (e) { } if (S.tab === 'pull') puDraw(); };
  try { var th = localStorage.getItem('a3d-tema2'); if (th) document.documentElement.dataset.theme = th; } catch (e) { }
  $$('#tabs button').forEach(function (b) { b.onclick = function () { setTab(b.dataset.tab); }; });
  $$('[data-view]').forEach(function (b) { b.onclick = function () { if (!S.use3D) return; var v = b.dataset.view, r = S.tab === 'exp' ? 235 : Math.max(150, V.board.L * 2.2), t = S.tab === 'exp' ? [0, 6, 20] : [0, 4, 0]; if (v === 'top') V.view(0, 0.08, r, t); else if (v === 'front') V.view(0, 1.25, r, t); else V.view(S.tab === 'exp' ? -0.5 : -0.45, 0.8, r, t); }; });
  $('#bcol').onclick = function () { S.colors = !S.colors; this.classList.toggle('act', S.colors); paint(); };
  puInit(); setTab('placas');
  setInterval(function () { if (document.hidden) return; if (S.tab === 'exp') tick(); }, 120);
}
document.addEventListener('DOMContentLoaded', init);
