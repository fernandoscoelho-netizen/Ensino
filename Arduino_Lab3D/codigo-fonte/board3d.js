/* Modelos detalhados das placas (substitui a construção simples de scene.js). */
function rbox(w, h, d, r, m) { return new THREE.Mesh(new THREE.RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01)), m); }
function xcyl(r, len, m, seg) { var c = cyl(r, len, m, seg); c.rotation.z = Math.PI / 2; return c; }
function markTex(lines, w, d, fg, bg) {
  var W = 512, H = Math.max(48, Math.round(512 * d / w));
  return canvasTex(W, H, function (g) {
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, W, H); }
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    var n = lines.length, longest = Math.max.apply(null, lines.map(function (l) { return l.length; })), fs = Math.min(H / n * 0.62, W / longest * 1.45);
    g.font = '600 ' + fs + 'px Consolas, "DejaVu Sans Mono", "Courier New", monospace';
    lines.forEach(function (l, i) { g.fillText(l, W / 2, H * (i + 0.5) / n); });
  });
}
function mark(g, lines, w, d, y, fg) {
  var m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: markTex([].concat(lines), w, d, fg), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.userData.noShadow = 1; g.add(m); return m;
}
var MT = {};
function M(name) {
  if (!MT.ok) {
    MT = { ok: 1, steel: mat('#cfd4db', { metal: 1 }), tin: mat('#d9dde3', { metal: 1 }), gold: mat('#d9b44a', { metal: 1 }), ic: mat('#17181c', { rough: 0.55 }), dark: mat('#0a0b0d', { rough: 0.9 }), plastic: mat('#16171a', { rough: 0.75 }), white: mat('#eef0f2', { rough: 0.6 }), grey: mat('#8f959d', { rough: 0.6 }) };
    MT.steel.roughness = 0.28; MT.tin.roughness = 0.4; MT.gold.roughness = 0.3;
  }
  return MT[name];
}
function ends(g, w, h, d) { [-1, 1].forEach(function (s) { g.add(at(box(0.32, h + 0.04, d + 0.04, M('tin')), s * (w / 2 - 0.14), h / 2, 0)); }); }

var KIND = {
  usbB: function (c, g) {
    g.add(at(rbox(c.w, c.h, c.d, 0.7, M('steel')), 0, c.h / 2, 0));
    g.add(at(box(0.3, c.h - 2.6, c.d - 2.4, M('dark')), -c.w / 2 - 0.02, c.h / 2, 0));
    g.add(at(box(0.34, 3, c.d - 6, M('white')), -c.w / 2 - 0.05, c.h / 2 + 1, 0));
    [-1, 1].forEach(function (s) { g.add(at(box(c.w * 0.5, 0.06, 0.5, M('dark')), 1, c.h + 0.01, s * 2.6)); });
  },
  jack: function (c, g) {
    g.add(at(rbox(c.w, c.h, c.d, 0.6, mat(c.color, { rough: 0.6 })), 0, c.h / 2, 0));
    g.add(at(xcyl(3.3, 0.3, M('dark'), 24), -c.w / 2 - 0.02, c.h / 2 + 0.6, 0)); g.add(at(xcyl(1.05, 1.2, M('steel'), 12), -c.w / 2 + 0.3, c.h / 2 + 0.6, 0));
    g.add(at(box(4, 0.3, 3, M('tin')), c.w / 2 + 1.6, 0.15, 0));
  },
  dip: function (c, g) {
    g.add(at(box(c.w + 0.8, 2.1, c.d + 3, mat('#24272c', { rough: 0.8 })), 0, 1.05, 0));
    g.add(at(rbox(c.w, c.h - 2.1, c.d, 0.25, M('ic')), 0, 2.1 + (c.h - 2.1) / 2, 0));
    g.add(at(cyl(0.95, 0.06, M('dark'), 16), -c.w / 2 + 0.2, c.h + 0.01, 0)); g.add(at(cyl(0.45, 0.06, M('dark'), 12), -c.w / 2 + 2.6, c.h + 0.01, c.d / 2 - 1.3));
    for (var i = 0; i < c.n; i++)[-1, 1].forEach(function (s) { g.add(at(box(0.55, 2.3, 0.28, M('tin')), -(c.n - 1) * 1.27 + i * 2.54, 2.7, s * (c.d / 2 + 0.42))); g.add(at(box(1.3, 0.3, 0.6, M('tin')), -(c.n - 1) * 1.27 + i * 2.54, 3.7, s * (c.d / 2 + 0.2))); });
    mark(g, c.label, c.w * 0.62, 2.2, c.h + 0.03, '#b9c0c9');
  },
  qfp: function (c, g) {
    var tx = canvasTex(256, 256, function (q) { q.fillStyle = '#d9dde3'; var n = 25, p = 200 / n; for (var i = 0; i < n; i++) { q.fillRect(28 + i * p, 2, p * 0.55, 30); q.fillRect(28 + i * p, 224, p * 0.55, 30); q.fillRect(2, 28 + i * p, 30, p * 0.55); q.fillRect(224, 28 + i * p, 30, p * 0.55); } });
    var legs = new THREE.Mesh(new THREE.PlaneGeometry(c.w + 3.4, c.d + 3.4), new THREE.MeshStandardMaterial({ map: tx, transparent: true, metalness: 0.8, roughness: 0.4 })); legs.rotation.x = -Math.PI / 2; legs.position.y = 0.12; legs.userData.noShadow = 1; g.add(legs);
    g.add(at(box(c.w, c.h, c.d, M('ic')), 0, c.h / 2 + 0.1, 0)); g.add(at(cyl(0.6, 0.05, M('dark'), 12), -c.w / 2 + 1.5, c.h + 0.11, c.d / 2 - 1.5));
    mark(g, c.label, c.w * 0.8, c.d * 0.42, c.h + 0.13, '#b9c0c9');
  },
  qfn: function (c, g) { g.add(at(box(c.w, c.h, c.d, M('ic')), 0, c.h / 2, 0)); g.add(at(cyl(0.3, 0.04, M('grey'), 10), -c.w / 2 + 0.8, c.h + 0.01, c.d / 2 - 0.8)); if (c.label) mark(g, c.label, c.w * 0.86, c.d * 0.36, c.h + 0.03, '#aab2bc'); },
  xtal: function (c, g) { g.add(at(box(c.w + 0.8, 0.4, c.d + 0.6, M('tin')), 0, 0.2, 0)); g.add(at(rbox(c.w, c.h, c.d, c.d / 2 - 0.05, M('steel')), 0, c.h / 2 + 0.2, 0)); mark(g, c.label, c.w * 0.6, c.d * 0.5, c.h + 0.23, '#4a5058'); },
  ecap: function (c, g) {
    var top = canvasTex(128, 128, function (q) { q.fillStyle = '#d5d9df'; q.beginPath(); q.arc(64, 64, 64, 0, 7); q.fill(); q.fillStyle = '#17181c'; q.beginPath(); q.arc(64, 64, 62, -0.55, Math.PI + 0.55, true); q.fill(); q.fillStyle = '#d5d9df'; q.font = '700 22px Arial'; q.textAlign = 'center'; q.fillText('47', 64, 34); });
    [0, c.twin || 0].forEach(function (dx, i) {
      if (i && !c.twin) return;
      g.add(at(box(c.w + 0.5, 1.1, c.w + 0.5, M('plastic')), dx, 0.55, 0)); var b = at(cyl(c.w / 2, c.h - 1.1, M('steel'), 28), dx, 1.1 + (c.h - 1.1) / 2, 0); g.add(b);
      var t = new THREE.Mesh(new THREE.CircleGeometry(c.w / 2 - 0.15, 28), new THREE.MeshStandardMaterial({ map: top, metalness: 0.5, roughness: 0.45 })); t.rotation.x = -Math.PI / 2; g.add(at(t, dx, c.h + 0.02, 0));
    });
  },
  sot223: function (c, g) { g.add(at(box(c.w, c.h, c.d, M('ic')), 0, c.h / 2, 0)); g.add(at(box(3, 0.3, 1.6, M('tin')), 0, 0.5, -c.d / 2 - 0.7)); [-2.3, 0, 2.3].forEach(function (x) { g.add(at(box(0.7, 0.3, 1.6, M('tin')), x, 0.5, c.d / 2 + 0.7)); }); if (c.label) mark(g, c.label, c.w * 0.7, c.d * 0.8, c.h + 0.02, '#aab2bc'); },
  so8: function (c, g) { g.add(at(box(c.w, c.h, c.d, M('ic')), 0, c.h / 2 + 0.1, 0)); for (var i = 0; i < 4; i++)[-1, 1].forEach(function (s) { g.add(at(box(0.42, 0.25, 1.1, M('tin')), -1.905 + i * 1.27, 0.3, s * (c.d / 2 + 0.5))); }); if (c.label) mark(g, c.label, c.w * 0.7, c.d * 0.5, c.h + 0.13, '#aab2bc'); },
  sot23: function (c, g) { g.add(at(box(c.w, c.h, c.d, M('ic')), 0, c.h / 2, 0)); [-0.95, 0.95].forEach(function (x) { g.add(at(box(0.4, 0.2, 0.7, M('tin')), x, 0.2, c.d / 2 + 0.35)); }); g.add(at(box(0.4, 0.2, 0.7, M('tin')), 0, 0.2, -c.d / 2 - 0.35)); },
  tact: function (c, g) { g.add(at(rbox(c.w, c.h * 0.55, c.d, 0.3, M('steel')), 0, c.h * 0.275, 0)); g.add(at(cyl(c.w * 0.29, c.h * 0.5, mat(c.color, { rough: 0.5 }), 20), 0, c.h * 0.78, 0)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { g.add(at(cyl(c.w * 0.07, 0.06, M('dark'), 8), q[0] * c.w * 0.36, c.h * 0.56, q[1] * c.d * 0.36)); }); },
  hdr2x3: function (c, g) { g.add(at(box(c.w, c.h, c.d, M('plastic')), 0, c.h / 2, 0)); var nx = c.w < c.d ? 2 : 3, nz = 6 / nx; for (var i = 0; i < nx; i++) for (var j = 0; j < nz; j++) g.add(at(box(0.64, 6, 0.64, M('gold')), (i - (nx - 1) / 2) * 2.54, c.h + 3, (j - (nz - 1) / 2) * 2.54)); },
  led: function (c, g, V) {
    var m = mat(c.color, { em: c.color, ei: 0.25, rough: 0.3, op: 0.92 }); g.add(at(box(c.w * 0.62, c.h, c.d, m), 0, c.h / 2 + (c.lift || 0), 0)); g.position.y += 0;
    [-1, 1].forEach(function (s) { g.add(at(box(0.32, c.h, c.d, M('tin')), s * (c.w / 2 - 0.16), c.h / 2 + (c.lift || 0), 0)); });
    if (!V.leds[c.id]) V.leds[c.id] = []; V.leds[c.id].push(m);
  },
  pas: function (c, g) { g.add(at(box(c.w - 0.5, c.h, c.d, mat(c.color, { rough: 0.7 })), 0, c.h / 2, 0)); ends(g, c.w, c.h, c.d); },
  fuse: function (c, g) { g.add(at(box(c.w - 0.8, c.h, c.d, mat(c.color, { rough: 0.5 })), 0, c.h / 2, 0)); ends(g, c.w, c.h, c.d); mark(g, c.label, c.w * 0.5, c.d * 0.5, c.h + 0.02, '#3b2e08'); },
  diode: function (c, g) { g.add(at(box(c.w, c.h, c.d, M('ic')), 0, c.h / 2, 0)); g.add(at(box(0.5, c.h + 0.02, c.d + 0.02, M('grey')), -c.w / 2 + 0.7, c.h / 2, 0)); [-1, 1].forEach(function (s) { g.add(at(box(0.8, 0.3, 1.4, M('tin')), s * (c.w / 2 + 0.3), 0.3, 0)); }); },
  rn: function (c, g) { g.add(at(box(c.w, c.h, c.d - 0.3, mat(c.color, { rough: 0.7 })), 0, c.h / 2, 0)); for (var i = 0; i < 4; i++)[-1, 1].forEach(function (s) { g.add(at(box(0.4, c.h + 0.02, 0.3, M('tin')), -1.2 + i * 0.8, c.h / 2, s * (c.d / 2 - 0.12))); }); },
  reson: function (c, g) { g.add(at(rbox(c.w, c.h, c.d, 0.2, mat(c.color, { rough: 0.6 })), 0, c.h / 2, 0)); ends(g, c.w + 0.2, 0.5, c.d); },
  usbMicro: function (c, g) { g.add(at(rbox(c.w, c.h, c.d, 0.35, M('steel')), 0, c.h / 2 + 0.05, 0)); g.add(at(box(0.3, c.h - 1.1, c.d - 1.3, M('dark')), -c.w / 2 - 0.02, c.h / 2 + 0.05, 0)); g.add(at(box(0.34, 0.5, c.d - 2.6, M('plastic')), -c.w / 2 - 0.04, c.h / 2 - 0.1, 0)); },
  modpcb: function (c, g) { g.add(at(box(c.w, c.h, c.d, mat(c.color, { rough: 0.6 })), 0, c.h / 2, 0)); var p = c.pitch || 1.27, x0 = -c.w / 2 + 1.2; for (var i = 0; i < c.n; i++)[-1, 1].forEach(function (s) { g.add(at(box(p * 0.62, c.h + 0.06, 0.7, M('gold')), x0 + i * p, c.h / 2, s * (c.d / 2 - 0.3))); }); },
  shield: function (c, g) { g.add(at(rbox(c.w, c.h, c.d, 0.3, M('tin')), 0, 0.8 + c.h / 2, 0)); mark(g, c.label, c.w * 0.82, c.d * 0.6, 0.8 + c.h + 0.02, '#6a7079'); },
  ant: function (c, g) {
    var tx = canvasTex(96, 272, function (q, W, H) { q.fillStyle = '#101114'; q.fillRect(0, 0, W, H); q.strokeStyle = '#d9b44a'; q.lineWidth = 9; q.lineJoin = 'miter'; q.beginPath(); q.moveTo(18, 14); for (var j = 0; j < 7; j++) { var yy = 14 + j * 35; q.lineTo(78, yy); q.lineTo(78, yy + 17.5); q.lineTo(18, yy + 17.5); q.lineTo(18, yy + 35); } q.stroke(); });
    var pl = new THREE.Mesh(new THREE.PlaneGeometry(c.w, c.d), new THREE.MeshStandardMaterial({ map: tx, metalness: 0.4, roughness: 0.45 })); pl.rotation.x = -Math.PI / 2; pl.position.y = c.h; g.add(pl);
    var hit = at(box(c.w, c.h, c.d, mat(c.color)), 0, c.h / 2 - 0.02, 0); g.add(hit);
  }
};

/* Serigrafia e cobre da face superior */
function makeSilk(B) {
  var S = 16;
  return canvasTex(Math.round(B.L * S), Math.round(B.W * S), function (g, W, H) {
    var X = function (x) { return x * S; }, Y = function (y) { return (B.W - y) * S; }, i, k;
    g.fillStyle = B.pcb; g.fillRect(0, 0, W, H);
    var r = rng((B.L * 100 | 0) + 7); g.lineCap = 'round'; g.lineJoin = 'round';
    for (i = 0; i < 70; i++) {
      var x = r() * W, y = r() * H; g.lineWidth = S * (r() < 0.25 ? 0.5 : 0.24); g.strokeStyle = 'rgba(255,255,255,' + (B.female ? 0.085 : 0.05) + ')'; g.beginPath(); g.moveTo(x, y);
      for (k = 0; k < 4; k++) { var len = (r() * 8 + 2) * S, dir = Math.floor(r() * 8) * Math.PI / 4; x += Math.cos(dir) * len; y += Math.sin(dir) * len; g.lineTo(x, y); }
      g.stroke(); g.fillStyle = 'rgba(217,180,74,.55)'; g.beginPath(); g.arc(x, y, S * 0.36, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.arc(x, y, S * 0.15, 0, 7); g.fill();
    }
    (B.holes || []).forEach(function (h) { g.fillStyle = '#d8bf6a'; g.beginPath(); g.arc(X(h[0]), Y(h[1]), S * (B.holeR + 0.75), 0, 7); g.fill(); });
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = S * 0.16;
    B.headers.forEach(function (h) { var n = h.labels.length, x0 = h.x - 1.5, x1 = h.x + h.dx * (n - 1) + 1.5, y0 = h.y + 1.5, y1 = h.y + h.dy * (n - 1) - 1.5; g.strokeRect(X(Math.min(x0, x1)), Y(Math.max(y0, y1)), Math.abs(x1 - x0) * S, Math.abs(y1 - y0) * S); });
    if (!B.female) B.pins.forEach(function (p) { g.fillStyle = '#d8bf6a'; g.fillRect(X(p.x) - S * 0.95, Y(p.y) - S * 0.95, S * 1.9, S * 1.9); });
    g.fillStyle = '#d8bf6a'; B.comps.forEach(function (c) { if (c.k === 'pas' || c.k === 'led') { var rw = c.rot ? c.d : c.w, rd = c.rot ? c.w : c.d; g.fillRect(X(c.x) - (rw / 2 + 0.25) * S, Y(c.y) - (rd / 2 + 0.2) * S, (rw + 0.5) * S, (rd + 0.4) * S); } });
    var silk = (B.silk || []).slice();
    B.comps.forEach(function (c) {
      if (B.female && c.id === 'ledL') silk.push({ t: 'L', x: c.x - 2.4, y: c.y, s: 1.3 });
      if (B.female && c.id === 'ledTX') silk.push({ t: silk.some(function (q) { return q.t === 'TX'; }) ? 'RX' : 'TX', x: c.x - 2.9, y: c.y, s: 1.3 });
      if (B.female && c.id === 'ledON') silk.push({ t: 'ON', x: c.x + 3.2, y: c.y, s: 1.3 });
      if (B.female && c.id === 'reset') silk.push({ t: 'RESET', x: c.x + 0.4, y: c.y - 4.6, s: 1.2 });
      if (c.id === 'icsp') silk.push({ t: 'ICSP', x: c.x - 0.4, y: c.y + 5.4, s: 1.2 });
      if (c.id === 'icsp2') silk.push({ t: 'ICSP2', x: c.x + 7.4, y: c.y, s: 1.1 });
      if (c.sl) silk.push({ t: c.sl, x: c.x + 4.6 + c.sl.length * 0.25, y: c.y, s: 1.1 });
      if (c.name && (c.k === 'dip' || c.k === 'qfp' || c.k === 'ecap' || c.k === 'xtal' || c.k === 'sot223')) { g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = S * 0.12; var ww = c.w + (c.twin || 0) + (c.k === 'dip' ? 1.6 : 1.4), dd = c.d + (c.k === 'dip' ? 4 : c.k === 'sot223' ? 4.2 : 1.4); g.strokeRect(X(c.x + (c.twin || 0) / 2 - ww / 2), Y(c.y + dd / 2), ww * S, dd * S); }
    });
    silk.forEach(function (s) {
      g.font = (s.b ? '800 ' : '600 ') + (s.s * S) + 'px "Segoe UI", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = s.b ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.85)'; g.fillText(s.t, X(s.x), Y(s.y));
    });
    g.fillStyle = '#ffffff'; g.font = '700 ' + ((B.female ? 1.38 : 1.12) * S) + 'px "Segoe UI", Arial, sans-serif'; g.textBaseline = 'middle';
    B.pins.forEach(function (p) {
      var t = (p.pwmMark ? '~' : '') + p.label, off = (B.female ? 2.15 : 1.75) * S;
      g.save();
      if (p.lab === 'down') { g.translate(X(p.x), Y(p.y) + off); g.rotate(-Math.PI / 2); g.textAlign = 'right'; }
      else if (p.lab === 'up') { g.translate(X(p.x), Y(p.y) - off); g.rotate(-Math.PI / 2); g.textAlign = 'left'; }
      else if (p.lab === 'left') { g.translate(X(p.x) - off, Y(p.y)); g.textAlign = 'right'; }
      else { g.translate(X(p.x) + off, Y(p.y)); g.textAlign = 'left'; }
      g.fillText(t, 0, 0); g.restore();
    });
  });
}

Viewer.prototype.shadowAll = function () { this.root.traverse(function (m) { if (m.isMesh && !m.userData.noShadow && !m.material.transparent) { m.castShadow = true; m.receiveShadow = true; } else if (m.isMesh) m.receiveShadow = !m.userData.noShadow; }); };

Viewer.prototype.setBoard = function (B) {
  this.clear(); this.board = B; MT = {};
  var G = new THREE.Group(), self = this, lift = B.female ? 3.2 : 9.6;
  G.position.y = lift; this.boardG = G; this.root.add(G);
  var lx = function (x) { return x - B.L / 2; }, lz = function (y) { return B.W / 2 - y; };

  /* Placa com contorno e furos reais */
  var sh = new THREE.Shape(), out = B.outline;
  out.forEach(function (p, i) { if (i) sh.lineTo(p[0], p[1]); else sh.moveTo(p[0], p[1]); }); sh.closePath();
  (B.holes || []).forEach(function (h) { var c = new THREE.Path(); c.absarc(h[0], h[1], B.holeR, 0, Math.PI * 2, true); sh.holes.push(c); });
  var geo = new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false, curveSegments: 20 }); geo.rotateX(-Math.PI / 2); geo.translate(-B.L / 2, -1.6, B.W / 2);
  var tex = makeSilk(B); tex.repeat.set(1 / B.L, 1 / B.W); tex.anisotropy = 8;
  var edge = new THREE.Color(B.pcb).multiplyScalar(0.72);
  G.add(new THREE.Mesh(geo, [new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.08 }), new THREE.MeshStandardMaterial({ color: edge, roughness: 0.6 })]));
  if (B.female) (B.holes || []).slice(0, 4).forEach(function (h) { G.add(at(cyl(2.6, 1.6, mat('#e8e6df', { rough: 0.6, op: 0.85 }), 14), lx(h[0]), -2.4, lz(h[1]))); });

  /* Barras de pinos */
  var housing = mat('#141518', { rough: 0.85 });
  B.headers.forEach(function (h) {
    var nn = h.labels.length, len = nn * 2.54, cx = h.x + h.dx * (nn - 1) / 2, cy = h.y + h.dy * (nn - 1) / 2, ax = h.dx !== 0;
    if (B.female) G.add(at(box(ax ? len : 2.5, 8.5, ax ? 2.5 : len, housing), lx(cx), 4.25, lz(cy)));
    else G.add(at(box(ax ? len : 2.5, 2.5, ax ? 2.5 : len, housing), lx(cx), -2.85, lz(cy)));
  });
  var capG = B.female ? new THREE.BoxGeometry(2.28, 0.14, 2.28) : new THREE.CylinderGeometry(1.02, 1.02, 0.1, 16);
  var holeG = new THREE.BoxGeometry(1.02, 0.16, 1.02), holeM = mat('#2a2110', { rough: 0.5, metal: 1 }), legG = new THREE.BoxGeometry(0.64, 8.8, 0.64), jointG = new THREE.CylinderGeometry(0.22, 0.72, 0.75, 12), tipG = new THREE.BoxGeometry(0.5, 0.5, 0.5);
  B.pins.forEach(function (p) {
    var m = mat('#141518', { rough: 0.6 }), y = B.female ? 8.56 : 0.07, cap = at(new THREE.Mesh(capG, m), lx(p.x), y, lz(p.y));
    cap.userData = { kind: 'pin', key: p.key }; G.add(cap); self.pick.push(cap);
    if (B.female) G.add(at(new THREE.Mesh(holeG, holeM), lx(p.x), y + 0.005, lz(p.y)));
    else {
      G.add(at(new THREE.Mesh(legG, M('gold')), lx(p.x), -4.4, lz(p.y)));
      var j = at(new THREE.Mesh(jointG, M('tin')), lx(p.x), 0.48, lz(p.y)); j.userData = cap.userData; G.add(j); self.pick.push(j); G.add(at(new THREE.Mesh(tipG, M('gold')), lx(p.x), 0.95, lz(p.y)));
    }
    self.pins[p.key] = { m: m, top: new THREE.Vector3(lx(p.x), lift + (B.female ? 8.9 : 1.3), lz(p.y)), p: p };
  });

  /* Componentes */
  B.comps.forEach(function (c) {
    var g = new THREE.Group(); g.position.set(lx(c.x), 0, lz(c.y)); if (c.rot) g.rotation.y = -c.rot * Math.PI / 180;
    (KIND[c.k] || function (c, g) { g.add(at(box(c.w, c.h, c.d, mat(c.color)), 0, c.h / 2, 0)); })(c, g, self);
    if (c.name) g.traverse(function (m) { if (m.isMesh) { m.userData.kind = 'comp'; m.userData.id = c.id; self.pick.push(m); } });
    G.add(g);
  });
  this.shadowAll();
  this.view(-0.45, 0.8, Math.max(150, B.L * 2.2), [0, 4, 0]); this.dirty = true;
};
