/* Motor 3D: visualizador com órbita própria, construção das placas e das peças. */
var SILK_S = 14;

function hasWebGL() {
  try { var c = document.createElement('canvas'); return !!(window.THREE && window.WebGL2RenderingContext && c.getContext('webgl2')); } catch (e) { return false; }
}
function canvasTex(w, h, draw) {
  var c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function mat(color, o) {
  o = o || {};
  return new THREE.MeshStandardMaterial({ color: color, metalness: o.metal ? 0.85 : 0.05, roughness: o.metal ? 0.35 : (o.rough === undefined ? 0.65 : o.rough), emissive: o.em || 0x000000, emissiveIntensity: o.ei === undefined ? 1 : o.ei, transparent: !!o.op, opacity: o.op || 1 });
}
function box(w, h, d, m) { return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); }
function cyl(r, h, m, seg) { return new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg || 20), m); }
function at(o, x, y, z) { o.position.set(x, y, z); return o; }
function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

function textPlane(text, w, d, fg, bg) {
  var t = canvasTex(256, Math.max(32, Math.round(256 * d / w)), function (g, W, H) {
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, W, H); }
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    var fs = Math.min(H * 0.6, W / text.length * 1.5); g.font = '600 ' + fs + 'px Consolas, "Courier New", monospace'; g.fillText(text, W / 2, H / 2);
  });
  var m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
  m.rotation.x = -Math.PI / 2; return m;
}
function labelSprite(text, col) {
  var W = Math.max(96, text.length * 19 + 30);
  var t = canvasTex(W, 48, function (g) {
    g.fillStyle = 'rgba(55,65,70,.94)'; g.strokeStyle = col || '#7fcbcd'; g.lineWidth = 3;
    g.beginPath(); var r = 14; g.moveTo(r, 2); g.arcTo(W - 2, 2, W - 2, 46, r); g.arcTo(W - 2, 46, 2, 46, r); g.arcTo(2, 46, 2, 2, r); g.arcTo(2, 2, W - 2, 2, r); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.font = '600 28px "Segoe UI", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, W / 2, 25);
  });
  var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  s.scale.set(W / 9, 48 / 9, 1); s.renderOrder = 10; return s;
}

/* ---------- Serigrafia da placa ---------- */
function makeSilk(B) {
  var S = SILK_S;
  return canvasTex(Math.round(B.L * S), Math.round(B.W * S), function (g, W, H) {
    var X = function (x) { return x * S; }, Y = function (y) { return (B.W - y) * S; };
    g.fillStyle = B.pcb; g.fillRect(0, 0, W, H);
    var r = rng(B.L * 100 | 0); g.lineWidth = S * 0.28; g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = B.female ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.05)';
    for (var i = 0; i < 46; i++) {
      var x = r() * W, y = r() * H; g.beginPath(); g.moveTo(x, y);
      for (var k = 0; k < 3; k++) { var len = (r() * 9 + 3) * S, dir = Math.floor(r() * 8) * Math.PI / 4; x += Math.cos(dir) * len; y += Math.sin(dir) * len; g.lineTo(x, y); }
      g.stroke(); g.fillStyle = 'rgba(255,255,255,.10)'; g.beginPath(); g.arc(x, y, S * 0.45, 0, 7); g.fill();
    }
    (B.holes || []).forEach(function (h) { g.fillStyle = '#d8c27a'; g.beginPath(); g.arc(X(h[0]), Y(h[1]), S * 2.3, 0, 7); g.fill(); g.fillStyle = '#05080d'; g.beginPath(); g.arc(X(h[0]), Y(h[1]), S * 1.6, 0, 7); g.fill(); });
    g.fillStyle = '#f4f7fb';
    var silk = (B.silk || []).slice();
    if (B.female) B.comps.forEach(function (c) {
      if (c.id === 'ledL') silk.push({ t: 'L', x: c.x + 2.6, y: c.y, s: 1.4 });
      if (c.id === 'ledON') silk.push({ t: 'ON', x: c.x + 3.2, y: c.y, s: 1.4 });
      if (c.id === 'reset') silk.push({ t: 'RESET', x: c.x + 0.6, y: c.y - 5.2, s: 1.3 });
      if (c.id === 'icsp') silk.push({ t: 'ICSP', x: c.x - 0.6, y: c.y + 5.6, s: 1.3 });
    });
    silk.forEach(function (s) {
      g.font = (s.b ? '800 ' : '600 ') + (s.s * S) + 'px "Segoe UI", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = s.b ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.75)'; g.fillText(s.t, X(s.x), Y(s.y));
    });
    g.fillStyle = '#f4f7fb'; g.font = '700 ' + (1.42 * S) + 'px "Segoe UI", Arial, sans-serif'; g.textBaseline = 'middle';
    B.pins.forEach(function (p) {
      var t = (p.pwmMark ? '~' : '') + p.label, off = 2.0 * S;
      g.save();
      if (p.lab === 'down') { g.translate(X(p.x), Y(p.y) + off); g.rotate(-Math.PI / 2); g.textAlign = 'right'; }
      else if (p.lab === 'up') { g.translate(X(p.x), Y(p.y) - off); g.rotate(-Math.PI / 2); g.textAlign = 'left'; }
      else if (p.lab === 'left') { g.translate(X(p.x) - off, Y(p.y)); g.textAlign = 'right'; }
      else { g.translate(X(p.x) + off, Y(p.y)); g.textAlign = 'left'; }
      g.fillText(t, 0, 0); g.restore();
    });
  });
}

/* ---------- Visualizador ---------- */
function Viewer(el) {
  var self = this;
  this.el = el; this.active = true; this.dirty = true; this.pick = []; this.pins = {}; this.leds = {}; this.extras = [];
  var R = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  el.appendChild(R.domElement); R.domElement.style.touchAction = 'none';
  this.scene = new THREE.Scene();
  this.camera = new THREE.PerspectiveCamera(34, 1, 1, 3000);
  R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  var pm = new THREE.PMREMGenerator(R); this.scene.environment = pm.fromScene(new THREE.RoomEnvironment(), 0.04).texture; this.scene.environmentIntensity = 0.7; pm.dispose();
  this.scene.add(new THREE.HemisphereLight(0xffffff, 0x8a94a6, 0.55));
  var dl = new THREE.DirectionalLight(0xffffff, 2.3); dl.position.set(70, 160, 95); dl.castShadow = true; dl.shadow.mapSize.set(1536, 1536); dl.shadow.bias = -0.0004; dl.shadow.normalBias = 0.35;
  var sc = dl.shadow.camera; sc.left = -150; sc.right = 150; sc.top = 150; sc.bottom = -150; sc.near = 10; sc.far = 520; this.scene.add(dl);
  var gp = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), new THREE.ShadowMaterial({ opacity: 0.24 })); gp.rotation.x = -Math.PI / 2; gp.position.y = -0.03; gp.receiveShadow = true; this.scene.add(gp);
  var grid = new THREE.GridHelper(600, 60, 0x008184, 0x008184); grid.material.transparent = true; grid.material.opacity = 0.22; this.scene.add(grid);
  this.grid = grid;
  this.root = new THREE.Group(); this.scene.add(this.root);
  this.marker = new THREE.Mesh(new THREE.ConeGeometry(1.7, 4.2, 16), new THREE.MeshBasicMaterial({ color: 0xffd24a }));
  this.marker.rotation.x = Math.PI; this.marker.visible = false; this.scene.add(this.marker);
  this.cur = { th: -0.45, ph: 0.82, r: 170, t: new THREE.Vector3(0, 4, 0) };
  this.goal = { th: -0.45, ph: 0.82, r: 170, t: new THREE.Vector3(0, 4, 0) };
  this.ray = new THREE.Raycaster();

  var ptrs = {}, n = 0, last = null, moved = 0, pinch = 0, dom = R.domElement;
  function xy(e) { var b = dom.getBoundingClientRect(); return new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); }
  function hit(e) {
    self.ray.setFromCamera(xy(e), self.camera);
    var h = self.ray.intersectObjects(self.pick, false);
    return h.length ? h[0].object.userData : null;
  }
  dom.addEventListener('pointerdown', function (e) { dom.setPointerCapture(e.pointerId); ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; n = Object.keys(ptrs).length; last = { x: e.clientX, y: e.clientY, b: e.button, sh: e.shiftKey }; moved = 0; pinch = 0; });
  dom.addEventListener('pointermove', function (e) {
    if (!ptrs[e.pointerId]) { if (self.onHover) { var h = hit(e); dom.style.cursor = h ? 'pointer' : 'grab'; self.onHover(h, e.clientX, e.clientY); } return; }
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    var g = self.goal;
    if (n >= 2) {
      var k = Object.keys(ptrs), a = ptrs[k[0]], b = ptrs[k[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) g.r = Math.max(self.minR, Math.min(self.maxR, g.r * pinch / d)); pinch = d; moved = 99; self.dirty = true; return;
    }
    var dx = e.clientX - last.x, dy = e.clientY - last.y; moved += Math.abs(dx) + Math.abs(dy); last.x = e.clientX; last.y = e.clientY;
    if (last.b === 2 || last.sh) {
      var s = g.r * 0.0012, right = new THREE.Vector3(Math.cos(g.th), 0, Math.sin(g.th)), fwd = new THREE.Vector3(-Math.sin(g.th), 0, Math.cos(g.th));
      g.t.addScaledVector(right, -dx * s).addScaledVector(fwd, -dy * s);
    } else { g.th += dx * 0.008; g.ph = Math.max(0.08, Math.min(1.5, g.ph - dy * 0.006)); }
    self.snap(); self.dirty = true;
  });
  function up(e) {
    if (!ptrs[e.pointerId]) return; delete ptrs[e.pointerId]; n = Object.keys(ptrs).length; pinch = 0;
    if (moved < 6 && e.type === 'pointerup' && self.onPick) self.onPick(hit(e));
  }
  dom.addEventListener('pointerup', up); dom.addEventListener('pointercancel', up);
  dom.addEventListener('pointerleave', function () { if (self.onHover) self.onHover(null); });
  dom.addEventListener('wheel', function (e) { e.preventDefault(); self.goal.r = Math.max(self.minR, Math.min(self.maxR, self.goal.r * (e.deltaY > 0 ? 1.12 : 0.89))); self.dirty = true; }, { passive: false });
  dom.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  this.minR = 40; this.maxR = 520;

  function loop(ts) {
    requestAnimationFrame(loop);
    if (!self.active) return;
    var c = self.cur, g = self.goal, d = Math.abs(c.th - g.th) + Math.abs(c.ph - g.ph) + Math.abs(c.r - g.r) / 100 + c.t.distanceTo(g.t) / 50;
    if (d > 0.0015) { c.th += (g.th - c.th) * 0.16; c.ph += (g.ph - c.ph) * 0.16; c.r += (g.r - c.r) * 0.16; c.t.lerp(g.t, 0.16); self.dirty = true; }
    if (self.onFrame && self.onFrame(ts / 1000)) self.dirty = true;
    if (self.dirty) { self.dirty = false; self.place(); R.render(self.scene, self.camera); }
  }
  requestAnimationFrame(loop);
}
Viewer.prototype.snap = function () { var c = this.cur, g = this.goal; c.th = g.th; c.ph = g.ph; };
Viewer.prototype.place = function () {
  /* em ecrãs estreitos (telemóvel ao alto) afasta a câmara para a placa caber na largura */
  var c = this.cur, s = Math.sin(c.ph), r = c.r * Math.max(1, 1.45 / this.camera.aspect);
  this.camera.position.set(c.t.x + r * s * Math.sin(c.th), c.t.y + r * Math.cos(c.ph), c.t.z + r * s * Math.cos(c.th));
  this.camera.lookAt(c.t);
};
Viewer.prototype.resize = function () {
  var w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return;
  this.renderer.setSize(w, h, false); this.renderer.domElement.style.width = '100%'; this.renderer.domElement.style.height = '100%';
  this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.dirty = true;
};
Viewer.prototype.view = function (th, ph, r, t) { var g = this.goal; g.th = th; g.ph = ph; g.r = r; if (t) g.t.set(t[0], t[1], t[2]); this.dirty = true; };
Viewer.prototype.dispose = function (o) {
  o.traverse(function (m) { if (m.geometry) m.geometry.dispose(); if (m.material) { [].concat(m.material).forEach(function (x) { if (x.map) x.map.dispose(); x.dispose(); }); } });
};
Viewer.prototype.clear = function () {
  while (this.root.children.length) { var o = this.root.children[0]; this.root.remove(o); this.dispose(o); }
  this.pick = []; this.pins = {}; this.leds = {}; this.extras = []; this.marker.visible = false; this.dirty = true;
};

Viewer.prototype.setBoard = function (B) {
  this.clear(); this.board = B;
  var G = new THREE.Group(), self = this, lift = B.female ? 3.2 : 9.5;
  G.position.y = lift; this.boardG = G; this.root.add(G);
  var lx = function (x) { return x - B.L / 2; }, lz = function (y) { return B.W / 2 - y; };
  var pcbM = mat(B.pcb, { rough: 0.55 });
  G.add(at(box(B.L, 1.6, B.W, pcbM), 0, -0.8, 0));
  var top = new THREE.Mesh(new THREE.PlaneGeometry(B.L, B.W), new THREE.MeshStandardMaterial({ map: makeSilk(B), roughness: 0.5, metalness: 0.1 }));
  top.rotation.x = -Math.PI / 2; top.position.y = 0.02; G.add(top);
  if (B.female) [[-B.L / 2 + 6, -B.W / 2 + 6], [B.L / 2 - 6, -B.W / 2 + 6], [-B.L / 2 + 6, B.W / 2 - 6], [B.L / 2 - 6, B.W / 2 - 6]].forEach(function (f) { G.add(at(cyl(2.2, 1.6, mat('#11151c')), f[0], -2.4, f[1])); });

  /* Barras de pinos */
  var black = mat('#14161a', { rough: 0.8 }), gold = mat('#d9b44a', { metal: 1 }), hole = mat('#05070a');
  B.headers.forEach(function (h) {
    var nn = h.labels.length, len = nn * 2.54, cx = h.x + h.dx * (nn - 1) / 2, cy = h.y + h.dy * (nn - 1) / 2, alongX = h.dx !== 0;
    if (B.female) G.add(at(box(alongX ? len : 2.5, 8.5, alongX ? 2.5 : len, black), lx(cx), 4.25, lz(cy)));
    else G.add(at(box(alongX ? len : 2.5, 2.5, alongX ? 2.5 : len, black), lx(cx), -2.85, lz(cy)));
  });
  var capG = B.female ? new THREE.BoxGeometry(2.15, 0.5, 2.15) : new THREE.CylinderGeometry(1.0, 1.0, 0.5, 14);
  var holeG = new THREE.BoxGeometry(0.95, 0.52, 0.95), legG = new THREE.BoxGeometry(0.62, 8.6, 0.62);
  B.pins.forEach(function (p) {
    var m = mat(TAGS[p.tags[0]].c, { rough: 0.5 }), y = B.female ? 8.72 : 0.27;
    var cap = at(new THREE.Mesh(capG, m), lx(p.x), y, lz(p.y));
    cap.userData = { kind: 'pin', key: p.key }; G.add(cap); self.pick.push(cap);
    if (B.female) G.add(at(new THREE.Mesh(holeG, hole), lx(p.x), y + 0.02, lz(p.y)));
    else { G.add(at(new THREE.Mesh(legG, gold), lx(p.x), -4.3, lz(p.y))); G.add(at(cyl(0.38, 0.9, gold, 8), lx(p.x), 0.5, lz(p.y))); }
    self.pins[p.key] = { m: m, top: new THREE.Vector3(lx(p.x), lift + y + 0.4, lz(p.y)), p: p };
  });

  /* Componentes */
  B.comps.forEach(function (c) {
    var g = new THREE.Group(), m = mat(c.color, { metal: c.metal }), body;
    g.position.set(lx(c.x), 0, lz(c.y));
    if (c.shape === 'cyl') {
      body = at(cyl(c.w / 2, c.h, m), 0, c.h / 2, 0); g.add(at(cyl(c.w / 2 - 0.2, 0.1, mat('#b9bec7', { metal: 1 })), 0, c.h + 0.05, 0));
      if (c.twin) { var b2 = at(cyl(c.w / 2, c.h, m), c.twin, c.h / 2, 0); b2.userData = { kind: 'comp', id: c.id }; g.add(b2); self.pick.push(b2); g.add(at(cyl(c.w / 2 - 0.2, 0.1, mat('#b9bec7', { metal: 1 })), c.twin, c.h + 0.05, 0)); }
    } else if (c.shape === 'led') {
      m = mat(c.color, { em: c.color, ei: 0.25, rough: 0.3 }); body = at(box(c.w, c.h, c.d, m), 0, c.h / 2, 0);
      if (!self.leds[c.id]) self.leds[c.id] = []; self.leds[c.id].push(m);
    } else if (c.shape === 'btn') {
      body = at(box(c.w, c.h * 0.7, c.d, mat('#c9ced6', { metal: 1 })), 0, c.h * 0.35, 0);
      var capb = at(cyl(c.w * 0.3, c.h * 0.6, mat(c.color)), 0, c.h, 0); capb.userData = { kind: 'comp', id: c.id }; g.add(capb); self.pick.push(capb);
    } else if (c.shape === 'icsp') {
      body = at(box(c.w, c.h, c.d, m), 0, c.h / 2, 0);
      for (var i = 0; i < 6; i++) g.add(at(box(0.62, 6, 0.62, gold), (i % 2 ? 1.27 : -1.27), c.h + 3, (Math.floor(i / 2) - 1) * 2.54));
    } else if (c.shape === 'dip') {
      g.add(at(box(c.w + 1.2, 1.6, c.d + 2.2, mat('#0c0d10')), 0, 0.8, 0)); body = at(box(c.w, c.h - 1.6, c.d, m), 0, 1.6 + (c.h - 1.6) / 2, 0);
      for (var k = 0; k < 14; k++)[-1, 1].forEach(function (s) { g.add(at(box(0.5, 1.2, 0.5, mat('#b9bec7', { metal: 1 })), -c.w / 2 + 1.25 + k * 2.54, 2.0, s * (c.d / 2 + 0.45))); });
    } else if (c.shape === 'ant') {
      body = at(box(c.w, c.h, c.d, m), 0, c.h / 2, 0);
      var tx = canvasTex(96, 256, function (q, W, H) { q.fillStyle = '#0c0d10'; q.fillRect(0, 0, W, H); q.strokeStyle = '#d9b44a'; q.lineWidth = 9; q.lineJoin = 'miter'; q.beginPath(); q.moveTo(20, 12); for (var j = 0; j < 7; j++) { var yy = 12 + j * 34; q.lineTo(76, yy); q.lineTo(76, yy + 17); q.lineTo(20, yy + 17); q.lineTo(20, yy + 34); } q.stroke(); });
      var pl = new THREE.Mesh(new THREE.PlaneGeometry(c.w, c.d), new THREE.MeshStandardMaterial({ map: tx, metalness: 0.3, roughness: 0.5 })); pl.rotation.x = -Math.PI / 2; pl.position.y = c.h + 0.02; g.add(pl);
    } else body = at(box(c.w, c.h, c.d, m), 0, c.h / 2, 0);
    if (c.name) { body.userData = { kind: 'comp', id: c.id }; self.pick.push(body); }
    g.add(body);
    if (c.label) { var tp = textPlane(c.label, c.w * 0.9, Math.min(c.d * 0.8, c.w * 0.3), c.metal ? '#30343b' : '#cfd6e0'); tp.position.y = c.h + 0.04; g.add(tp); }
    G.add(g);
  });
  this.view(-0.45, 0.8, Math.max(150, B.L * 2.2), [0, 4, 0]); this.dirty = true;
};

/* fn(pin) devolve {c: cor, on: realce} */
Viewer.prototype.paint = function (fn) {
  for (var k in this.pins) {
    var o = this.pins[k], r = fn(o.p);
    o.m.color.set(r.c); o.m.emissive.set(r.on ? r.c : '#000000'); o.m.emissiveIntensity = r.on ? 0.55 : 0;
  }
  this.dirty = true;
};
Viewer.prototype.mark = function (v) { if (!v) this.marker.visible = false; else { this.marker.visible = true; this.marker.position.set(v.x, v.y + 4.5, v.z); } this.dirty = true; };
Viewer.prototype.compTop = function (id) { var c = this.board.comp(id); return new THREE.Vector3(c.x - this.board.L / 2, this.boardG.position.y + c.h + 1, this.board.W / 2 - c.y); };
Viewer.prototype.led = function (id, v) { (this.leds[id] || []).forEach(function (m) { m.emissiveIntensity = 0.15 + v * 2.6; }); this.dirty = true; };

/* ---------- Peças das experiências ---------- */
var TERM = {
  led: { a: [-1.27, 0.6, 0], k: [1.27, 0.6, 0] }, res: { a: [-7, 1.6, 0], b: [7, 1.6, 0] }, btn: { a: [-3.8, 0.8, 0], b: [3.8, 0.8, 0] },
  pot: { a: [-2.54, 0.6, 5.6], w: [0, 0.6, 5.6], b: [2.54, 0.6, 5.6] }, ldr: { a: [-1.27, 0.6, 0], b: [1.27, 0.6, 0] },
  dht: { v: [-2.54, 0.6, 0], d: [0, 0.6, 0], g: [2.54, 0.6, 0] }, sonar: { v: [-3.81, 0.6, -1.4], t: [-1.27, 0.6, -1.4], e: [1.27, 0.6, -1.4], g: [3.81, 0.6, -1.4] },
  servo: { s: [-2.54, 0.6, 9], v: [0, 0.6, 9], g: [2.54, 0.6, 9] },
  rgb: { r: [-1.9, 0.6, 0], k: [-0.64, 0.6, 0], g: [0.64, 0.6, 0], b: [1.9, 0.6, 0] }, buzzer: { p: [-3.8, 0.6, 0], n: [3.8, 0.6, 0] },
  pir: { v: [-2.54, 0.6, -10.5], o: [0, 0.6, -10.5], g: [2.54, 0.6, -10.5] }, lm35: { v: [-2.54, 0.6, 0], o: [0, 0.6, 0], g: [2.54, 0.6, 0] },
  lcd: { g: [-31, 0.6, -1.8], v: [-28.46, 0.6, -1.8], a: [-25.92, 0.6, -1.8], c: [-23.38, 0.6, -1.8] }
};
/* Posição de um terminal de uma peça (com rotação de 90 graus opcional) */
function partTerm(d, name) { var t = TERM[d.t][name]; return d.rot ? [d.x - t[2], t[1], d.z + t[0]] : [d.x + t[0], t[1], d.z + t[2]]; }
function lcdDraw(q, l1, l2) {
  q.fillStyle = '#1b3fd6'; q.fillRect(0, 0, 464, 128); q.fillStyle = 'rgba(255,255,255,.07)';
  for (var i = 0; i < 16; i++) for (var j = 0; j < 2; j++) q.fillRect(10 + i * 28, 10 + j * 56, 24, 50);
  q.fillStyle = '#f2f6ff'; q.font = '700 40px Consolas, "Courier New", monospace'; q.textBaseline = 'middle'; q.textAlign = 'center';
  [l1, l2].forEach(function (l, j) { for (var i = 0; i < Math.min(16, l.length); i++) q.fillText(l[i], 22 + i * 28, 37 + j * 56); });
}
var FOOT = { rgb: [7, 6], buzzer: [12, 12], pir: [24, 24], lm35: [7, 5], lcd: [72, 5], led: [6, 6], res: [14, 4], btn: [7, 7], pot: [10, 10], ldr: [6, 6], dht: [12, 6], sonar: [45, 6], servo: [23, 13], sun: [0, 0] };
var BANDS = { '220': ['#d22', '#d22', '#7a4a1e', '#c9a227'], '10k': ['#7a4a1e', '#111', '#f07f13', '#c9a227'] };
var wireM = window.THREE ? mat('#b9bec7', { metal: 1 }) : null;
function legs(g, xs, h) { xs.forEach(function (x) { g.add(at(cyl(0.28, h, wireM, 6), x, h / 2, 0)); }); }
var PART3D = {
  led: function (d) {
    var g = new THREE.Group(), m = mat(d.color || '#ff3b3b', { em: d.color || '#ff3b3b', ei: 0, rough: 0.25, op: 0.9 }); m.color.multiplyScalar(0.45);
    legs(g, [-1.27, 1.27], 6); g.add(at(cyl(2.9, 0.9, m), 0, 6.2, 0)); g.add(at(cyl(2.5, 4, m), 0, 8.2, 0));
    g.add(at(new THREE.Mesh(new THREE.SphereGeometry(2.5, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), m), 0, 10.2, 0));
    g.userData.led = m; g.userData.top = 15; return g;
  },
  res: function (d) {
    var g = new THREE.Group(), lead = cyl(0.28, 14, wireM, 6); lead.rotation.z = Math.PI / 2; g.add(at(lead, 0, 1.6, 0));
    var b = cyl(1.25, 6.6, mat('#d8c39a')); b.rotation.z = Math.PI / 2; g.add(at(b, 0, 1.6, 0));
    (BANDS[d.val] || BANDS['220']).forEach(function (c, i) { var r = cyl(1.3, 0.55, mat(c)); r.rotation.z = Math.PI / 2; g.add(at(r, -2.2 + i * 1.25 + (i === 3 ? 0.7 : 0), 1.6, 0)); });
    g.userData.top = 6; return g;
  },
  btn: function (d) {
    var g = new THREE.Group(); g.add(at(box(6.2, 3.4, 6.2, mat('#1c1f25')), 0, 1.7, 0)); g.add(at(box(8, 0.4, 1, wireM), 0, 0.6, 0));
    var cap = at(cyl(1.9, 1.8, mat(d.color || '#ef4444')), 0, 4.3, 0); g.add(cap); g.userData.cap = cap; g.userData.top = 9; return g;
  },
  pot: function () {
    var g = new THREE.Group(); g.add(at(cyl(4.9, 5, mat('#2563eb')), 0, 2.5, 0));
    [-2.54, 0, 2.54].forEach(function (x) { g.add(at(box(0.7, 0.5, 2.4, wireM), x, 0.6, 5)); });
    var k = new THREE.Group(); k.add(at(cyl(3.2, 6, mat('#e5e7eb')), 0, 8, 0)); k.add(at(box(0.9, 0.5, 3, mat('#111')), 0, 11.1, -1.7)); g.add(k);
    g.userData.knob = k; g.userData.top = 16; return g;
  },
  ldr: function () {
    var g = new THREE.Group(); legs(g, [-1.27, 1.27], 6); g.add(at(cyl(2.7, 1.4, mat('#b45309')), 0, 6.5, 0)); g.add(at(cyl(2.1, 0.2, mat('#fde68a')), 0, 7.25, 0));
    g.userData.top = 12; return g;
  },
  sun: function () {
    var g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#ffe066', transparent: true, opacity: 0.9 });
    var s = at(new THREE.Mesh(new THREE.SphereGeometry(3.2, 16, 12), m), 0, 26, 0); g.add(s); g.userData.sun = s; g.userData.top = 31; return g;
  },
  dht: function () {
    var g = new THREE.Group(); legs(g, [-2.54, 0, 2.54], 3);
    g.add(at(box(12, 15.5, 5.5, mat('#1d9bf0')), 0, 10.7, 0));
    var tx = canvasTex(128, 160, function (q, W, H) { q.fillStyle = '#1d9bf0'; q.fillRect(0, 0, W, H); q.fillStyle = '#0b5c94'; for (var i = 0; i < 4; i++) for (var j = 0; j < 5; j++) q.fillRect(14 + i * 27, 14 + j * 27, 19, 19); });
    var p = new THREE.Mesh(new THREE.PlaneGeometry(12, 15.5), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 })); g.add(at(p, 0, 10.7, 2.77));
    g.userData.top = 22; return g;
  },
  sonar: function () {
    var g = new THREE.Group(); g.add(at(box(45, 20, 1.6, mat('#1e3a8a')), 0, 11, 0)); legs(g, [-3.81, -1.27, 1.27, 3.81], 2);
    [-13, 13].forEach(function (x) { var c = cyl(8, 12, mat('#c9ced6', { metal: 1 }), 24); c.rotation.x = Math.PI / 2; g.add(at(c, x, 11, 6.8)); var f = cyl(6.8, 0.3, mat('#22252b')); f.rotation.x = Math.PI / 2; g.add(at(f, x, 11, 12.9)); });
    [['T', -13], ['R', 13]].forEach(function (q) { var tp = textPlane(q[0], 4, 3, '#fff'); tp.rotation.x = 0; g.add(at(tp, q[1], 20.6, 0.85)); });
    var ob = at(box(34, 24, 2, mat('#f59e0b', { op: 0.75 })), 0, 12, 30), beam = at(box(20, 0.4, 1, new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.35 })), 0, 11, 20);
    g.add(ob); g.add(beam); g.userData.ob = ob; g.userData.beam = beam; g.userData.top = 26; return g;
  },
  servo: function () {
    var g = new THREE.Group(); g.add(at(box(23, 16, 12.5, mat('#2563eb')), 0, 8, 0)); g.add(at(box(32, 1.6, 12.5, mat('#2563eb')), 0, 12.5, 0));
    g.add(at(cyl(5.8, 3, mat('#2563eb')), 5.5, 17.4, 0)); [-2.54, 0, 2.54].forEach(function (x, i) { g.add(at(box(1, 1, 4, mat(['#f59e0b', '#ef4444', '#3f2a1a'][i])), x, 0.6, 7.6)); });
    var h = new THREE.Group(); h.position.set(5.5, 20, 0); h.add(box(20, 1.3, 4.2, mat('#f8fafc'))); h.add(at(cyl(2.4, 2, mat('#f8fafc')), 0, 0, 0)); h.add(at(cyl(0.8, 1.6, mat('#ef4444')), 8, 0.4, 0)); g.add(h);
    g.userData.horn = h; g.userData.top = 27; return g;
  }
};
PART3D.rgb = function () {
  var g = new THREE.Group(), m = mat('#d8dde6', { em: '#000000', ei: 1, rough: 0.25, op: 0.92 });
  legs(g, [-1.9, -0.64, 0.64, 1.9], 6); g.add(at(cyl(2.9, 0.9, m), 0, 6.2, 0)); g.add(at(cyl(2.5, 4, m), 0, 8.2, 0));
  g.add(at(new THREE.Mesh(new THREE.SphereGeometry(2.5, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), m), 0, 10.2, 0));
  g.userData.rgb = m; g.userData.top = 15; return g;
};
PART3D.buzzer = function () {
  var g = new THREE.Group(); legs(g, [-3.8, 3.8], 2); g.add(at(cyl(6, 8.5, mat('#17181c')), 0, 5.6, 0)); g.add(at(cyl(1.1, 0.2, mat('#000')), 0, 9.9, 0));
  var tp = textPlane('+', 3, 3, '#fff'); g.add(at(tp, -3.6, 9.9, 0)); g.userData.top = 14; return g;
};
PART3D.pir = function () {
  var g = new THREE.Group(); g.add(at(box(24, 1.6, 24, mat('#15803d')), 0, 3, 0)); legs(g, [-2.54, 0, 2.54].map(function (x) { return x; }), 3);
  g.children.slice(-3).forEach(function (l) { l.position.z = -10.5; });
  var dm = mat('#f8fafc', { em: '#ff3b3b', ei: 0, rough: 0.35, op: 0.95 });
  g.add(at(box(14, 3, 14, mat('#f1f5f9')), 0, 5.3, 0)); g.add(at(new THREE.Mesh(new THREE.SphereGeometry(10.5, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), dm), 0, 6.6, 0));
  g.userData.dome = dm; g.userData.top = 21; return g;
};
PART3D.lm35 = function () {
  var g = new THREE.Group(); legs(g, [-2.54, 0, 2.54], 6);
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 5, 16, 1, false, -Math.PI / 2, Math.PI), mat('#17181c')), 0, 8.4, 0.6));
  g.add(at(box(5.2, 5, 0.2, mat('#22252b')), 0, 8.4, 0.55)); g.userData.top = 15; return g;
};
PART3D.lcd = function () {
  var g = new THREE.Group(); g.add(at(box(72, 30, 1.6, mat('#166534')), 0, 17, 0)); g.add(at(box(64, 22, 3.4, mat('#111827')), 0, 17, 2.3)); legs(g, [-31, -28.46, -25.92, -23.38], 3);
  g.children.slice(-4).forEach(function (l) { l.position.z = -1.8; });
  g.add(at(box(16, 9, 2.4, mat('#0f172a')), -22, 15, -2));
  var c = document.createElement('canvas'); c.width = 464; c.height = 128; var q = c.getContext('2d'); lcdDraw(q, '', '');
  var tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(58, 16), new THREE.MeshBasicMaterial({ map: tx })), 0, 17, 4.05));
  g.userData.lcd = { q: q, tx: tx, k: '' }; g.userData.top = 34; return g;
};
var SLAB = { x: 0, z: 53, w: 78, d: 30, y: 3 };

Viewer.prototype.setExperiment = function (E) {
  var self = this; this.setBoard(BOARDS.uno);
  this.parts = {};
  var tex = canvasTex(624, 240, function (q, W, H) { q.fillStyle = '#eeece4'; q.fillRect(0, 0, W, H); q.fillStyle = '#b7b3a6'; for (var i = 0; i < 30; i++) for (var j = 0; j < 11; j++) if (j !== 5) q.fillRect(18 + i * 20, 17 + j * 20, 7, 7); q.fillStyle = 'rgba(220,60,60,.5)'; q.fillRect(14, 8, W - 28, 3); q.fillStyle = 'rgba(40,90,220,.5)'; q.fillRect(14, H - 11, W - 28, 3); });
  var slab = box(SLAB.w, SLAB.y, SLAB.d, [0, 1, 2, 3, 4, 5].map(function (i) { return i === 2 ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }) : mat('#dcd9ce'); }));
  this.root.add(at(slab, SLAB.x, SLAB.y / 2, SLAB.z));
  E.parts.forEach(function (d) {
    var g = PART3D[d.t](d); g.position.set(d.x, SLAB.y, d.z); if (d.rot) g.rotation.y = -Math.PI / 2; self.root.add(g); self.parts[d.id] = g;
    if (d.label) { var s = labelSprite(d.label, d.lc); s.position.set(0, g.userData.top + 3 + (d.lh || 0), 0); g.add(s); }
  });
  E.wires.forEach(function (w, i) {
    var a = self.end(E, w.a), b = self.end(E, w.b), d = a.distanceTo(b), pts;
    if (d < 14) pts = [a, new THREE.Vector3((a.x + b.x) / 2, Math.max(a.y, b.y) + 3.5, (a.z + b.z) / 2), b];
    else { var hy = Math.max(a.y, b.y) + 9 + (i % 4) * 2.2; pts = [a, new THREE.Vector3(a.x, a.y + 6, a.z), new THREE.Vector3(a.x * 0.5 + b.x * 0.5, hy, a.z * 0.5 + b.z * 0.5), new THREE.Vector3(b.x, b.y + 7, b.z), b]; }
    var tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, 0.62, 7), mat(w.c, { rough: 0.5 })); self.root.add(tube);
    [a, b].forEach(function (p) { self.root.add(at(cyl(0.5, 2.4, wireM, 8), p.x, p.y - 0.6, p.z)); });
  });
  this.shadowAll();
  this.view(-0.5, 0.78, 235, [0, 6, 20]);
};
Viewer.prototype.end = function (E, ref) {
  var s = ref.split(':');
  if (s[0] === 'p') return this.pins[s[1]].top.clone().setY(this.pins[s[1]].top.y + 0.6);
  var q = s[1].split('.'), d = E.parts.filter(function (x) { return x.id === q[0]; })[0], t = partTerm(d, q[1]);
  return new THREE.Vector3(t[0], SLAB.y + t[1] + 0.9, t[2]);
};
Viewer.prototype.fx = function (f) {
  var P = this.parts || {}, k;
  for (k in f.led || {}) if (P[k]) P[k].userData.led.emissiveIntensity = f.led[k] * 2.4;
  for (k in f.press || {}) if (P[k]) P[k].userData.cap.position.y = f.press[k] ? 3.6 : 4.3;
  for (k in f.knob || {}) if (P[k]) P[k].userData.knob.rotation.y = -f.knob[k];
  for (k in f.horn || {}) if (P[k]) P[k].userData.horn.rotation.y = f.horn[k];
  for (k in f.sun || {}) if (P[k]) { var s = P[k].userData.sun; s.scale.setScalar(0.35 + f.sun[k] * 1.3); s.material.opacity = 0.25 + f.sun[k] * 0.75; }
  for (k in f.obst || {}) if (P[k]) { var z = 16 + f.obst[k] * 60, u = P[k].userData; u.ob.position.z = z; u.beam.scale.z = z - 13; u.beam.position.z = 13 + (z - 13) / 2; }
  for (k in f.rgb || {}) if (P[k]) { var c = f.rgb[k], m = P[k].userData.rgb, mx = Math.max(c[0], c[1], c[2]); m.emissive.setRGB(c[0], c[1], c[2]); m.emissiveIntensity = mx ? 1.6 : 0; }
  for (k in f.dome || {}) if (P[k]) P[k].userData.dome.emissiveIntensity = f.dome[k] ? 0.5 : 0;
  for (k in f.lcd || {}) if (P[k]) { var L = P[k].userData.lcd, key = f.lcd[k].join('|'); if (key !== L.k) { L.k = key; lcdDraw(L.q, f.lcd[k][0], f.lcd[k][1]); L.tx.needsUpdate = true; } }
  if (f.boardLed !== undefined) this.led('ledL', f.boardLed);
  this.dirty = true;
};
