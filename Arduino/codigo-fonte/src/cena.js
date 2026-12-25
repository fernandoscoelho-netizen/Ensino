import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ARM, pt, TIPOS, BOLHAO } from './mundo.js';
import { construirRibeira } from './ribeira3d.js';
import { modelo, roda as fazRoda } from './carros.js';
import { VIATURAS, PESSOAS, criarMultidao } from './modelos.js';
import { materiais, boneco, letreiro, rnd, entre } from './texturas.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, z, -y); // mapa (este, norte, altura) -> three
const UP = new THREE.Vector3(0, 1, 0); const M4 = () => new THREE.Matrix4();
const mat = (x, y, z, rot = 0, sx = 1, sy = 1, sz = 1) => M4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(UP, rot), new THREE.Vector3(sx, sy, sz));
const caixa = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);

// Deslocamento vertical opcional (casas na encosta): aplicado a tudo o que se acrescenta enquanto estiver ativo
let OFS = null, OFSZ = 0; const subir = z => { OFSZ = z; OFS = z ? new THREE.Matrix4().makeTranslation(0, z, 0) : null; };
/* Junta geometrias por material; as coordenadas de textura saem da posição, em metros */
class Lote {
  constructor() { this.g = {}; }
  add(m, geo, mx) { const g = geo.index ? geo.toNonIndexed() : geo.clone(); if (mx) g.applyMatrix4(mx); if (OFS) g.applyMatrix4(OFS); (this.g[m] ??= []).push(g); return this; }
  fim(cena, mats, { sombra = true } = {}) {
    for (const [m, l] of Object.entries(this.g)) {
      for (const g of l) { for (const k of Object.keys(g.attributes)) if (!/^(position|normal|uv)$/.test(k)) g.deleteAttribute(k); if (!g.attributes.normal) g.computeVertexNormals(); uvMundo(g); }
      const me = new THREE.Mesh(mergeGeometries(l), mats[m]); me.castShadow = sombra && !/cubos|asfalto|tinta|calcada/.test(m); me.receiveShadow = true; me.name = m; cena.add(me); l.forEach(g => g.dispose());
    } this.g = {};
  }
}
function uvMundo(g) {
  const p = g.attributes.position, n = p.count, uv = new Float32Array(n * 2), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), N = new THREE.Vector3(), T = new THREE.Vector3(), B = new THREE.Vector3();
  for (let i = 0; i < n; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); N.copy(b).sub(a).cross(T.copy(c).sub(a)).normalize();
    if (Math.abs(N.y) > .995) { T.set(1, 0, 0); B.set(0, 0, -1); } else { T.crossVectors(UP, N).normalize(); B.crossVectors(N, T); }
    [a, b, c].forEach((q, k) => { uv[(i + k) * 2] = q.dot(T); uv[(i + k) * 2 + 1] = q.dot(B); });
  } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
/* Muitas cópias do mesmo módulo (janelas, varandas, …) */
class Kit {
  constructor(partes) { this.p = partes; this.m = []; }
  put(m) { this.m.push(OFS ? m.clone().premultiply(OFS) : m); }
  fim(cena, mats) {
    if (!this.m.length) return;
    for (const { geo, m, frac, sombra } of this.p) {
      let l = this.m; if (frac) l = l.filter((_, i) => { const s = Math.sin(i * 91.7) * 1e4, f = s - Math.floor(s); return f >= frac[0] && f < frac[1]; }); if (!l.length) continue;
      const g = juntar(geo); const im = new THREE.InstancedMesh(g, mats[m], l.length); l.forEach((x, i) => im.setMatrixAt(i, x)); im.castShadow = !!sombra; im.receiveShadow = true; im.computeBoundingSphere(); cena.add(im);
    }
  }
}
function juntar(l) { const a = l.map(g => { const q = g.index ? g.toNonIndexed() : g.clone(); for (const k of Object.keys(q.attributes)) if (!/^(position|normal|uv)$/.test(k)) q.deleteAttribute(k); return q; }); return a.length > 1 ? mergeGeometries(a) : a[0]; }

/* ---------- polígonos ---------- */
const area = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
const ccw = p => (area(p) < 0 ? [...p].reverse() : p);
function recuo(p, d) { // desloca os lados para dentro
  const n = p.length; return p.map((b, i) => { const a = p[(i + n - 1) % n], c = p[(i + 1) % n]; const u = norm(b[0] - a[0], b[1] - a[1]), v = norm(c[0] - b[0], c[1] - b[1]); const n1 = [-u[1], u[0]], n2 = [-v[1], v[0]]; const k = 1 + n1[0] * n2[0] + n1[1] * n2[1], s = d / Math.max(.35, k); return [b[0] + (n1[0] + n2[0]) * s, b[1] + (n1[1] + n2[1]) * s]; });
}
const norm = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
const forma = (p, furos = []) => { const s = new THREE.Shape(p.map(q => new THREE.Vector2(q[0], q[1]))); furos.forEach(f => s.holes.push(new THREE.Path(f.map(q => new THREE.Vector2(q[0], q[1]))))); return s; };
const plano = (p, z, furos) => new THREE.ShapeGeometry(forma(p, furos)).rotateX(-Math.PI / 2).translate(0, z, 0);
const bloco = (p, z0, z1, furos) => new THREE.ExtrudeGeometry(forma(p, furos), { depth: z1 - z0, bevelEnabled: false, curveSegments: 8 }).rotateX(-Math.PI / 2).translate(0, z0, 0);
function faixa(a, b, za, zb) { // superfície entre dois contornos com o mesmo número de pontos
  const v = [], n = a.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = V(...a[i], za), B = V(...a[j], za), C = V(...b[j], zb), D = V(...b[i], zb); for (const q of [A, B, C, A, C, D]) v.push(q.x, q.y, q.z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
}
function aba(a, b, c, d) { const v = []; for (const q of d ? [a, b, c, a, c, d] : [a, b, c]) v.push(q.x, q.y, q.z); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g; }
function telhado4(L, m, q, z, h) { // quatro águas sobre um quadrilátero
  q = ccw(q); const l = q.map((a, i) => Math.hypot(q[(i + 1) % 4][0] - a[0], q[(i + 1) % 4][1] - a[1])); if (l[0] + l[2] < l[1] + l[3]) q = [...q.slice(1), q[0]];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], e = mid(q[1], q[2]), w = mid(q[3], q[0]), le = Math.hypot(e[0] - w[0], e[1] - w[1]), wd = (Math.hypot(q[1][0] - q[2][0], q[1][1] - q[2][1]) + Math.hypot(q[0][0] - q[3][0], q[0][1] - q[3][1])) / 4, t = Math.min(.42, wd / le); const A = [w[0] + (e[0] - w[0]) * t, w[1] + (e[1] - w[1]) * t], B = [e[0] - (e[0] - w[0]) * t, e[1] - (e[1] - w[1]) * t];
  const P = q.map(p => V(...p, z)), a = V(...A, z + h), b = V(...B, z + h); L.add(m, aba(P[0], P[1], b, a)); L.add(m, aba(P[1], P[2], b)); L.add(m, aba(P[2], P[3], a, b)); L.add(m, aba(P[3], P[0], a));
}
const pontoEm = (p, x, y) => { let d = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) d = !d; return d; };
const paraFora = (a, b) => { const u = norm(b[0] - a[0], b[1] - a[1]); return { u, n: [u[1], -u[0]], l: Math.hypot(b[0] - a[0], b[1] - a[1]) }; };
const rotDe = n => Math.atan2(n[0], -n[1]); // +z local aponta para n

export function criarCena(canvas, { qualidade = 'normal', cenario = BOLHAO } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const cena = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(42, 1, .25, 1500); const ctl = new OrbitControls(cam, canvas);
  Object.assign(ctl, { enableDamping: true, dampingFactor: .08, maxPolarAngle: 1.53, minDistance: 1.2, maxDistance: 170, zoomSpeed: .8 });
  const lcdC = document.createElement('canvas'); lcdC.width = 256; lcdC.height = 64; const lcdT = new THREE.CanvasTexture(lcdC); lcdT.colorSpace = THREE.SRGBColorSpace; lcdT.anisotropy = 4; let lcdK = '';
  const M = materiais(); M.lcd = new THREE.MeshBasicMaterial({ map: lcdT, toneMapped: false }); M.vidroCla = new THREE.MeshStandardMaterial({ color: '#8fa5ad', roughness: .12, metalness: .2 }); const plantas = [], obst = []; const E = new Lote(), C = new Lote();

  /* ---------- módulos de fachada (largura 1, altura 1; z para fora) ---------- */
  const quadro = (w, h, e, d, z) => [caixa(e, h, d, -w / 2 + e / 2, h / 2, z), caixa(e, h, d, w / 2 - e / 2, h / 2, z), caixa(w, e, d, 0, e / 2, z), caixa(w, e, d, 0, h - e / 2, z)];
  const vid = (w, h) => new THREE.PlaneGeometry(w, h).translate(0, h / 2, .018);
  const cortina = new THREE.PlaneGeometry(.36, 1.9).translate(-.3, .98, .048); M.cortina = new THREE.MeshStandardMaterial({ color: '#cfcabd', roughness: 1 });
  const varanda = (w, d = .55) => { const g = [caixa(w, .1, d, 0, -.05, d / 2)]; return g; }; const grade = (w, d = .55) => { const g = [caixa(w, .045, .045, 0, 1, d - .03), caixa(w, .03, .03, 0, .12, d - .03), caixa(.035, .035, d, -w / 2 + .02, 1, d / 2), caixa(.035, .035, d, w / 2 - .02, 1, d / 2)]; const n = Math.round(w / .19); for (let i = 0; i <= n; i++) g.push(caixa(.028, 1, .028, -w / 2 + w * i / n, .5, d - .03)); return g; };
  const K = {
    sacada: new Kit([{ m: 'vidro', geo: [vid(1.15, 2.35)] }, { m: 'cortina', geo: [cortina], frac: [.2, .75] }, { m: 'caixilho', geo: [...quadro(1.15, 2.35, .07, .07, .05), caixa(.07, 2.3, .06, 0, 1.15, .06), caixa(1.1, .05, .05, 0, 1.72, .06), caixa(1.1, .04, .05, 0, .85, .06)] }, { m: 'pedra', sombra: 1, geo: [caixa(.2, 2.6, .17, -.675, 1.3, .06), caixa(.2, 2.6, .17, .675, 1.3, .06), caixa(1.55, .2, .2, 0, 2.5, .08), caixa(1.75, .09, .3, 0, 2.66, .12), ...varanda(1.9)] }, { m: 'ferro', sombra: 1, geo: grade(1.85) }]),
    peito: new Kit([{ m: 'vidro', geo: [vid(1.05, 1.5)] }, { m: 'cortina', geo: [new THREE.PlaneGeometry(.95, .75).translate(0, 1.08, .046)], frac: [.1, .4] }, { m: 'caixilho', geo: [...quadro(1.05, 1.5, .07, .07, .05), caixa(.06, 1.45, .05, 0, .75, .06), caixa(1, .04, .05, 0, 1, .06)] }, { m: 'pedra', sombra: 1, geo: [caixa(.17, 1.75, .14, -.6, .8, .05), caixa(.17, 1.75, .14, .6, .8, .05), caixa(1.4, .16, .16, 0, 1.6, .06), caixa(1.5, .12, .26, 0, -.04, .1)] }]),
    mod: new Kit([{ m: 'vidro', geo: [vid(1.7, 1.75)] }, { m: 'cortina', geo: [new THREE.PlaneGeometry(1.6, .7).translate(0, 1.38, .046)], frac: [.1, .45] }, { m: 'caixilho', geo: [...quadro(1.7, 1.75, .07, .08, .05), caixa(.06, 1.7, .06, -.28, .87, .05), caixa(.06, 1.7, .06, .28, .87, .05), caixa(1.6, .05, .06, 0, 1.25, .05)] }, { m: 'pedra', sombra: 1, geo: [caixa(2, .14, .26, 0, -.07, .1), caixa(2, .1, .2, 0, 1.82, .08)] }]),
    pal: new Kit([{ m: 'vidro', geo: [vid(1.5, 2.05)] }, { m: 'cortina', geo: [new THREE.PlaneGeometry(1.4, .8).translate(0, 1.6, .046)], frac: [0, .5] }, { m: 'caixilhoEsc', geo: [...quadro(1.5, 2.05, .07, .08, .05), caixa(.06, 2, .06, 0, 1, .05), caixa(1.45, .05, .06, 0, 1.45, .05)] }, { m: 'pedraCinza', sombra: 1, geo: [caixa(1.75, .16, .3, 0, -.08, .1), caixa(1.75, .14, .2, 0, 2.12, .07)] }]),
    loja: new Kit([{ m: 'montra', geo: [vid(2.1, 2.7)] }, { m: 'caixilhoEsc', sombra: 1, geo: [...quadro(2.1, 2.7, .09, .12, .05), caixa(.07, 2.6, .08, .25, 1.3, .06), caixa(2, .07, .08, 0, 2.15, .06), caixa(1.2, .45, .06, -.45, .22, .05), caixa(.04, .5, .06, .42, 1.1, .1)] }]),
    bolhao: new Kit([{ m: 'montra', geo: [vid(2.75, 4.3)] }, { m: 'caixilhoEsc', sombra: 1, geo: [...quadro(2.75, 4.3, .1, .12, .05), caixa(.08, 4.2, .1, -.7, 2.1, .06), caixa(.08, 4.2, .1, .7, 2.1, .06), caixa(2.7, .1, .12, 0, 3, .06), ...[-1.05, -.35, .35, 1.05].map(x => caixa(.04, 1.2, .07, x, 3.65, .05))] }, { m: 'estore', sombra: 1, geo: [caixa(2.6, .42, .3, 0, 4.02, .16), caixa(2.6, .06, .5, 0, 3.8, .24)] }, { m: 'pedraB', sombra: 1, geo: [caixa(2.95, .5, .22, 0, .05, .06)] }]),
    mez: new Kit([{ m: 'vidro', geo: [vid(.66, 1)] }, { m: 'caixilhoEsc', geo: [...quadro(.66, 1, .05, .07, .04), caixa(.03, .95, .05, 0, .5, .04), caixa(.6, .03, .05, 0, .5, .04)] }, { m: 'pedraB', sombra: 1, geo: [caixa(.13, 1.14, .2, -.39, .5, .06), caixa(.13, 1.14, .2, .39, .5, .06), caixa(.92, .12, .24, 0, -.06, .08), caixa(.92, .1, .22, 0, 1.05, .07)] }]),
    misula: new Kit([{ m: 'pedraB', sombra: 1, geo: [caixa(.3, .3, .78, 0, -.15, .39), caixa(.28, .3, .56, 0, -.42, .28), caixa(.26, .36, .32, 0, -.72, .16), caixa(.22, .26, .16, 0, -1.0, .08)] }]),
    sacadaV: new Kit([{ m: 'vidro', geo: [vid(1.15, 2.35)] }, { m: 'cortina', geo: [cortina], frac: [.2, .75] }, { m: 'caixilhoVerm', geo: [...quadro(1.15, 2.35, .09, .07, .05), caixa(.09, 2.3, .06, 0, 1.15, .06), caixa(1.1, .06, .05, 0, 1.72, .06), caixa(1.1, .05, .05, 0, .6, .06)] }, { m: 'pedra', sombra: 1, geo: [caixa(.24, 2.6, .2, -.695, 1.3, .07), caixa(.24, 2.6, .2, .695, 1.3, .07), caixa(1.7, .3, .24, 0, 2.5, .09), caixa(.4, .4, .3, 0, 2.5, .12), caixa(1.95, .12, .36, 0, 2.72, .14), caixa(2.1, .16, .75, 0, -.08, .36), caixa(.2, .4, .5, -.75, -.34, .25), caixa(.2, .4, .5, .75, -.34, .25)] }, { m: 'pedra', sombra: 1, geo: [caixa(2.1, .12, .1, 0, .95, .68), ...[-.95, -.63, -.32, 0, .32, .63, .95].map(x => new THREE.CylinderGeometry(.05, .07, .88, 8).translate(x, .46, .68))] }]),
  };

  /* ---------- edifícios ---------- */
  const solidos = []; const solido = (p, h0, folga = 1) => { plantas.push(ccw(p)); const h = h0 + 1.2 + OFSZ, q = recuo(ccw(p), -folga), X = q.map(v => v[0]), Y = q.map(v => v[1]); solidos.push({ p: q, h, x0: Math.min(...X), x1: Math.max(...X), y0: Math.min(...Y), y1: Math.max(...Y) }); };
  function parede(L, m, a, b, z0, z1) { L.add(m, aba(V(...a, z0), V(...b, z0), V(...b, z1), V(...a, z1))); }
  const REB = ['reboco_branco', 'reboco_ocre', 'reboco_rosa', 'reboco_verdeagua', 'reboco_bege', 'reboco_azul', 'azulejo_0', 'azulejo_1', 'azulejo_2', 'azulejo_3', 'azulejo_4'];
  function casa(q, pisos, m, { frentes = [0], tipo = 'sacada', res = 4, pd = 3.25, tel = 'telha', pala = 0, mansarda = 0, sobreloja = 0, bandas = 0, platibanda = 0, rc = 'granito' } = {}) { // q[0]->q[1] é a fachada principal
    const s = area(q) < 0; const P = s ? [q[1], q[0], ...q.slice(2).reverse()] : q; const n = P.length, h = res + pisos * pd; solido(P, h + 2.6, pala ? 2.1 : 1.1);
    P.forEach((a, i) => {
      const b = P[(i + 1) % n], f = paraFora(a, b), princ = frentes.includes(i); parede(E, princ ? m : 'reboco_bege', a, b, princ ? res : 0, h); if (princ) parede(E, rc, a, b, 0, res);
      const at = (t, o = 0) => [a[0] + f.u[0] * t + f.n[0] * o, a[1] + f.u[1] * t + f.n[1] * o], r = rotDe(f.n); const bx = (w, hh, d, t, z, o = 0, mt = 'pedra') => E.add(mt, caixa(w, hh, d), mat(...at(t, o), z, r));
      if (!princ) { if (platibanda) { bx(f.l + .1, platibanda + .3, .3, f.l / 2, h + platibanda / 2 - .1, -.1, m); bx(f.l + .3, .14, .5, f.l / 2, h + platibanda, -.08); } else if (tel) bx(f.l + .1, .22, .3, f.l / 2, h - .08, .1); bx(.09, h, .09, .4, h / 2, .1, 'cobre'); if (f.l > 5 && pisos > 1) for (let t = 2.2; t < f.l - 1.5; t += 3.6) for (let p = 0; p < pisos; p++) K.peito.put(mat(...at(t, .01), res + p * pd + 1, r)); return; }
      const nb = Math.max(1, Math.round(f.l / 2.7)), d = f.l / nb;
      if (pala) { bx(f.l + 1.1, .2, 1.35, f.l / 2, pala, .68, 'reboco_branco'); bx(f.l + 1.1, .05, 1.3, f.l / 2, pala - .13, .66, 'caixilhoEsc'); } if (sobreloja) for (let q = 0; q < nb; q++) K.mod.put(mat(...at(d * (q + .5), .01), pala + .35, r, Math.min(1.1, (d - .5) / 1.8), .62, 1)); if (bandas) for (let p = 1; p < pisos; p++) bx(f.l, .3, .12, f.l / 2, res + p * pd - .06, .05); if (platibanda) { bx(f.l + .1, platibanda, .3, f.l / 2, h + platibanda / 2, -.1, m); bx(f.l + .3, .14, .5, f.l / 2, h + platibanda, -.08); }
      for (const t of [.5, f.l - .5]) bx(.09, h - 1, .09, t, (h - 1) / 2 + .5, .16, 'cobre');
      if (mansarda) for (let q = 0; q < nb; q++) { const t = d * (q + .5); bx(1.55, 1.9, 1.5, t, h + 1.1, -.62, m); bx(1.85, .14, 1.75, t, h + 2.1, -.6); K.peito.put(mat(...at(t, .14), h + .32, r)); }
      bx(f.l, .28, .22, f.l / 2, res, .08); bx(f.l + .2, .34, .55, f.l / 2, h - .1, .2); bx(f.l, .14, .3, f.l / 2, h - .42, .1); bx(.34, h - .06, .24, .17, h / 2, .055); bx(.34, h - .06, .24, f.l - .17, h / 2, .055);
      for (let i2 = 0; i2 < nb; i2++) { const t = d * (i2 + .5); K.loja.put(mat(...at(t, .02), .14, r, Math.min(1.1, (d - .5) / 2.1), sobreloja ? 1.15 : 1.12, 1)); if (i2) bx(.36, res - .2, .26, d * i2, res / 2 - .08, .06); for (let p = 0; p < pisos; p++) (tipo === 'sacada' && p === pisos - 1 && pisos > 2 ? K.peito : K[tipo]).put(mat(...at(t, .01), res + p * pd + (tipo.startsWith('sacada') && !(tipo === 'sacada' && p === pisos - 1 && pisos > 2) ? .22 : .95), r)); }
    });
    if (mansarda) { const a1 = recuo(P, -.1), a2 = recuo(P, 1.5); E.add('ardosia', faixa(a1, a2, h + .05, h + 2.5)); telhado4(E, 'telha', a2, h + 2.5, 1.1); } else if (platibanda) { const d = recuo(P, .5), e = recuo(P, 3.6); E.add('telha', faixa(d, e, h + .25, h + 1.9)); E.add('telha', plano(e, h + 1.9)); E.add('laje_topo', plano(P, h + .2)); } else if (tel) { if (P.length === 4) { const ab = recuo(P, -.35); telhado4(E, tel, ab, h + .05, 2.1 + rnd() * .5); E.add('pedra', plano(ab, h + .04)); } else { const d = recuo(P, -.3), e = recuo(P, 3.2); E.add(tel, faixa(d, e, h + .05, h + 2)); E.add(tel, plano(e, h + 2)); } }
    if (P.length === 4 && rnd() < .7) { const c = [0, 1].map(k => P[0][k] * .15 + P[1][k] * .25 + P[2][k] * .35 + P[3][k] * .25); E.add('reboco_bege', caixa(.8, 1.8, .5), mat(c[0], c[1], h + 2.1, rnd())); E.add('telha', caixa(.95, .1, .65), mat(c[0], c[1], h + 3.05, 0)); }
    return h;
  }
  /* ---------- semáforos ---------- */
  M.foco = new THREE.MeshStandardMaterial({ color: '#15181a', roughness: .5 }); const COR = { R: new THREE.Color('#ff2a1c'), Y: new THREE.Color('#ffae12'), G: new THREE.Color('#19f08a') };
  const lamp = {}; const novo = (k, c, map) => { const m = new THREE.MeshBasicMaterial({ color: '#111', ...(map ? { map } : {}), toneMapped: false }); const h = new THREE.SpriteMaterial({ map: M.halo, color: COR[c], blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, toneMapped: false }); lamp[k] = { m, h, c: COR[c], v: 0 }; };
  for (const g of ['SB', 'FT']) for (const c of 'RYG') novo(g + c, c); novo('PR', 'R', boneco(false)); novo('PG', 'G', boneco(true)); const disco = new THREE.CircleGeometry(.135, 24), quad = new THREE.PlaneGeometry(.3, .3);
  const viseira = new THREE.CylinderGeometry(.16, .17, .24, 16, 1, true, -Math.PI * .62, Math.PI * 1.24).rotateX(Math.PI / 2).rotateZ(Math.PI); M.foco.side = THREE.DoubleSide;
  const cabeca = (g, x, y, z, n) => { const r = rotDe(n), m = mat(x, y, z, r); C.add('foco', caixa(.4, 1.2, .26, 0, 0, -.02), m); 'RYG'.split('').forEach((c, i) => { const dz = .38 - i * .38, l = lamp[g + c]; C.add('foco', viseira, mat(x + n[0] * .22, y + n[1] * .22, z + dz, r)); const d = new THREE.Mesh(disco, l.m); d.applyMatrix4(mat(x + n[0] * .125, y + n[1] * .125, z + dz, r)); cena.add(d); const s = new THREE.Sprite(l.h); s.position.copy(V(x + n[0] * .3, y + n[1] * .3, z + dz)); s.scale.setScalar(1.5); cena.add(s); }); };
  const poste = (x, y, h) => { obst.push([x, y, .15]); C.add('ferro', new THREE.CylinderGeometry(.06, .07, h, 10), mat(x, y, h / 2 + .1)); C.add('ferro', new THREE.CylinderGeometry(.13, .15, .3, 10), mat(x, y, .28)); };
  const botoes = [], paineis = []; const cabecaPeao = (x, y, n, d) => { const r = rotDe(n); poste(x, y, 2.7); C.add('foco', caixa(.38, .76, .22), mat(x, y, 2.45, r)); for (const [k, dz] of [['PR', .18], ['PG', -.18]]) { const q = new THREE.Mesh(quad, lamp[k].m); q.applyMatrix4(mat(x + n[0] * .12, y + n[1] * .12, 2.45 + dz, r)); cena.add(q); const s = new THREE.Sprite(lamp[k].h); s.position.copy(V(x + n[0] * .22, y + n[1] * .22, 2.45 + dz)); s.scale.setScalar(.9); cena.add(s); } C.add('amareloPorto', caixa(.16, .28, .12), mat(x - d[0] * .1, y - d[1] * .1, 1.2, r)); botoes.push([x, y]); C.add('foco', caixa(.56, .23, .07), mat(x, y, 1.7, r)); const p = new THREE.Mesh(new THREE.PlaneGeometry(.5, .16), M.lcd); p.applyMatrix4(mat(x + n[0] * .041, y + n[1] * .041, 1.815, r)); cena.add(p); paineis.push(p); }; // cabeça dos peões, botão e ecrã LCD por baixo
  M.botao = new THREE.MeshBasicMaterial({ color: '#7a1c14', toneMapped: false }); /* esferas dos botões criadas depois do cenário */ const esferasBotoes = () => { for (const [x, y] of botoes) { const s = new THREE.Mesh(new THREE.SphereGeometry(.055, 10, 8), M.botao); s.position.copy(V(x, y, 1.38)); cena.add(s); } };
  const candeeiros = [], arv = [], moitas = [], estac = []; let Q = {}, VISTAS = null, raioAlvo = 85;
  const ctx = { subir, juntar, THREE, V, mat, caixa, Lote, Kit, ccw, recuo, norm, forma, plano, bloco, faixa, aba, telhado4, pontoEm, paraFora, rotDe, area, M, E, C, K, cena, plantas, obst, solidos, solido, parede, casa, REB, cabeca, cabecaPeao, poste, lamp, candeeiros, arv, moitas, estac, rnd, entre, letreiro, G: cenario };
  function bolhao() { // Cruzamento do Bolhão
    /* ---------- chão ---------- */
    const bordo = (a, l) => { // linha do lancil, de longe para o cruzamento
      const A = ARM[a], k = l > 0 ? A.kp : A.kn, b = l > 0 && A.bay; return b ? [pt(a, 132, b[1]), pt(a, b[0] + 2, b[1]), pt(a, b[0], k), pt(a, 16, k)] : [pt(a, 132, k), pt(a, 60, k), pt(a, 16, k)];
    };
    const cruz = (a, la, b, lb) => { const p = pt(a, 0, la > 0 ? ARM[a].kp : ARM[a].kn), q = pt(b, 0, lb > 0 ? ARM[b].kp : ARM[b].kn), d = ARM[a].d, e = ARM[b].d, D = d[0] * e[1] - d[1] * e[0], t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / D; return [p[0] + d[0] * t, p[1] + d[1] * t]; };
    const quarteirao = (a, la, b, lb, longe, r = 5.2) => {
      const X = cruz(a, la, b, lb), p0 = [X[0] + ARM[a].d[0] * r, X[1] + ARM[a].d[1] * r], p1 = [X[0] + ARM[b].d[0] * r, X[1] + ARM[b].d[1] * r], arc = []; for (let i = 0; i <= 10; i++) { const t = i / 10, u = 1 - t; arc.push([0, 1].map(k => u * u * p0[k] + 2 * u * t * X[k] + t * t * p1[k])); }
      return [...bordo(a, la), ...arc, ...bordo(b, lb).reverse(), ...longe];
    };
    const Qb = { NE: quarteirao('N', 1, 'E', -1, [[180, 110]]), SE: quarteirao('E', 1, 'S', -1, [[110, -170]]), SW: quarteirao('S', 1, 'W', -1, [[-180, -110]]) };
    // Rua do Bolhão corta o quarteirão noroeste em dois
    const nw = quarteirao('W', 1, 'N', -1, []); const bE = [pt('W', 43.5, ARM.W.kp), [-41.8, 18], [-38.6, 34.5], [-12, 121]], bW = [pt('W', 49.5, ARM.W.kp), [-48.6, 19.5], [-43.6, 36], [-18, 121]];
    Qb.NW = [bE[0], ...nw.slice(2, -3), pt('N', 60, ARM.N.kn), pt('N', 132, ARM.N.kn), bE[3], bE[2], bE[1]]; Qb.NO = [...bW, [-120, 150], pt('W', 132, ARM.W.kp)];
    for (const p of Object.values(Qb)) { const q = ccw(p); C.add(p === Qb.SE ? 'calcada' : 'lajes', bloco(recuo(q, .28), 0, .14)); C.add('pedraCinza', bloco(q, 0, .132)); }
    for (const [x0, y0, x1, y1] of [[3, -11, -45, -136], [3, -11, 55, -26.5]]) { const u = norm(x1 - x0, y1 - y0), n = x1 < x0 ? [u[1], -u[0]] : [-u[1], u[0]], L = Math.hypot(x1 - x0, y1 - y0), w = x1 < x0 ? 2.5 : 5.4; for (let o = .6; o < w; o += x1 < x0 ? .62 : 1.2) { const k = x1 < x0 ? 1 : 3; const q = (t, d) => [x0 + u[0] * t + n[0] * d, y0 + u[1] * t + n[1] * d]; C.add('calcadaEsc', plano(ccw([q(k, o), q(L, o), q(L, o + .16), q(k, o + .16)]), .1425)); } }
    C.add('cubos', plano([[-260, -260], [260, -260], [260, 260], [-260, 260]], 0));
    const fx = (a, s0, s1, o0, o1) => [pt(a, s0, o0), pt(a, s1, o0), pt(a, s1, o1), pt(a, s0, o1)];
    const px = (a, s0, s1, o0, o1, z = .012, m = 'tinta') => C.add(m, plano(ccw(fx(a, s0, s1, o0, o1)), z));
    px('E', 18.4, 132, ARM.E.kn, 5.6, .006, 'asfalto'); px('W', 14.2, 132, ARM.W.kn, ARM.W.kp, .006, 'asfalto');
    for (const a of 'NESW') { // passadeiras, linhas de paragem e piso tátil
      const A = ARM[a]; for (let o = A.kn + .45; o < A.kp - .3; o += 1) px(a, A.cw - 1.6, A.cw + 1.6, o, o + .5);
      for (const l of [-1, 1]) { const k = l > 0 ? A.kp : A.kn; C.add('tatil', bloco(ccw(fx(a, A.cw - 1.6, A.cw + 1.6, k + l * .3, k + l * 1.1)), .14, .152)); }
    }
    px('S', 17.3, 17.75, ARM.S.kn + .15, 2.5); px('N', 15.2, 15.65, ARM.N.kn + .15, -.1); px('E', 16.9, 17.35, ARM.E.kn + .15, -.1);
    for (let s = 20; s < 125; s += 5) { px('S', s, s + 2.6, -.56, -.44); px('N', s, s + 2.6, -.06, .06); px('E', s, s + 2.6, -.06, .06); } px('S', 17.8, 125, 2.54, 2.66);
    px('N', 25, 120, 3.55, 3.65); px('E', 27, 60, 3.47, 3.57); for (let s = 26; s < 118; s += 5.6) { px('N', s, s + .1, 3.6, 5.6); if (s < 60) px('E', s + 1, s + 1.1, 3.5, 5.5); }
    for (let q = 43.9; q < 49.4; q += 1) px('W', q, q + .5, 3.2, 6.4); // passadeira sem sinais na Rua do Bolhão
    const seta = (a, s, o, dir) => { // setas no pavimento; "frente" é para o cruzamento
      const q = (x, y) => pt(a, s - y, o + x * -1), poly = p => C.add('tinta', plano(ccw(p.map(([x, y]) => q(x, y))), .013)); poly([[-.07, -1.6], [.07, -1.6], [.07, .6], [-.07, .6]]);
      if (dir.includes('f')) poly([[-.32, .6], [.32, .6], [0, 1.6]]); if (dir.includes('e')) { poly([[-.6, .1], [0, .1], [0, .25], [-.6, .25]]); poly([[-.6, -.2], [-.6, .55], [-1.15, .17]]); } if (dir.includes('d')) { poly([[0, .1], [.6, .1], [.6, .25], [0, .25]]); poly([[.6, -.2], [1.15, .17], [.6, .55]]); }
    };
    for (const s of [23, 40]) { seta('S', s, -2.05, 'fd'); seta('S', s, 1.05, 'e'); } seta('N', 22, -1.75, 'fd'); seta('E', 24, -1.65, 'fed');

    // lado poente de Sá da Bandeira e frente sul de Fernandes Tomás (OpenStreetMap, 3 pisos)
    casa([[-18, -22.5], [-10.5, -2.5], [-17.5, 0], [-25, -20]], 2, 'reboco_branco', { frentes: [0, 1], res: 5.3, pd: 3.6, pala: 3.75, sobreloja: 1, rc: 'reboco_branco' });
    casa([[-23, -35], [-18, -22.5], [-36, -16], [-40.5, -28.5]], 3, 'azulejo_5', { res: 4.8, pd: 3.7 }); casa([[-27, -46.5], [-23, -35], [-37.5, -29.5], [-41.5, -41]], 3, 'reboco_creme', { tipo: 'sacadaV', res: 4.6, pd: 3.6, mansarda: 1 }); casa([[-30, -54], [-27, -46.5], [-42, -41], [-45, -48.5]], 3, 'reboco_rosa'); casa([[-35, -67], [-30, -54], [-45, -48.5], [-49.5, -62]], 4, 'reboco_branco', { tipo: 'mod' });
    casa([[-17.5, 0], [-23.5, 1.6], [-29.5, -14.5], [-25, -16.3]], 3, 'azulejo_2'); casa([[-23.5, 1.6], [-28.5, 3], [-34.5, -12.2], [-29.5, -14.5]], 3, 'reboco_branco'); casa([[-28.5, 3], [-34, 4.5], [-40.5, -12], [-34.5, -12.2]], 3, 'azulejo_1'); casa([[-34, 4.5], [-45, 8], [-51, -9], [-40.5, -12]], 3, 'reboco_verdeagua'); casa([[-45, 8], [-49.5, 9], [-55.5, -6.5], [-51, -9]], 3, 'azulejo_4'); casa([[-49.5, 9], [-55, 11], [-62, -7.5], [-56.5, -9.5]], 4, 'reboco_ocre'); casa([[-55, 11], [-66, 14], [-74, -9], [-62, -7.5]], 3, 'azulejo_0');
    casa([[-56.9, 22.4], [-50.9, 20.7], [-47, 33.5], [-53, 35]], 4, 'reboco_rosa', { frentes: [0, 1] }); casa([[-64.4, 24.8], [-56.9, 22.4], [-53, 35], [-60.5, 37.5]], 3, 'azulejo_3'); casa([[-51, 33.8], [-46, 49], [-60, 53], [-64, 38]].slice(0, 4), 4, 'reboco_bege', { frentes: [0] });
    casa([[40, -6.5], [46.1, -8.2], [50.5, 8], [45, 9.5]], 4, 'azulejo_1'); casa([[46.1, -8.2], [51.65, -9.6], [56, 6], [50.5, 8]], 3, 'reboco_rosa'); casa([[51.65, -9.6], [56.65, -11.05], [61, 4.5], [56, 6]], 4, 'azulejo_2'); casa([[56.65, -11.05], [62.7, -12.8], [67.5, 2.5], [61, 4.5]], 3, 'reboco_ocre');
    // prolongamento das ruas, simplificado
    const fila = (a, o, s0, s1, prof, l, pis) => { let s = s0; while (s < s1 - 3) { const w = Math.min(entre(...l), s1 - s), p = [pt(a, s, o), pt(a, s + w, o), pt(a, s + w, o + Math.sign(o) * prof), pt(a, s, o + Math.sign(o) * prof)]; casa(p, pis[0] + Math.floor(rnd() * (pis[1] - pis[0] + 1)), REB[Math.floor(rnd() * REB.length)], { tipo: rnd() < .3 ? 'mod' : 'sacada' }); s += w; } };
    fila('N', 9.4, 58, 124, 15, [7, 13], [4, 6]); fila('N', -9.8, 102, 124, 15, [8, 12], [4, 5]); fila('E', -5.5, 73, 124, 15, [6, 9], [3, 4]); fila('E', 9.8, 72, 124, 15, [6, 10], [3, 4]); fila('W', -5.2, 70, 124, 16, [6, 9], [3, 4]); fila('W', 6, 76, 124, 14, [6, 9], [3, 4]); fila('S', 9.1, 77, 130, 16, [7, 12], [3, 5]);

    // Edifício Garantia (nordeste): 7 pisos, esquina curva
    casa([[14.2, 1.9], [16, 1], [29.5, -3.2], [40, -6.5], [45, 9.5], [29, 14.2], [39, 43.8], [29.5, 48.5], [12.7, 8.2], [11.9, 6], [12.5, 3.6]], 5, 'reboco_creme', { frentes: [0, 1, 2, 7, 8, 9, 10], tipo: 'mod', res: 5.6, pd: 3.25, pala: 3.9, sobreloja: 1, bandas: 1, platibanda: 1.1 }); for (const [x, y, w, z] of [[13.3, 4.3, 5.4, .5], [13.3, 4.3, 3.2, 1]]) E.add('reboco_creme', caixa(w, 1, .8), mat(x, y, 22.95 + z, rotDe(norm(-1, -.62))));

    // Palácio do Comércio (noroeste): 7 pisos e torre redonda de 9 na esquina
    {
      const cx = -4.3, cy = 30.3, R = 5.9, arc = []; for (let i = 0; i <= 5; i++) { const a = (-110 + i * 21.5) * Math.PI / 180; arc.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); }
      const P = [[-35.5, 33], ...arc, [22, 79], [21.5, 85], [-8.5, 97.5], [-15, 95.5]], res = 4.6, pd = 3.3, np = 6, h = res + np * pd;
      P.forEach((a, i) => {
        const b = P[(i + 1) % P.length], f = paraFora(a, b), r = rotDe(f.n), at = (t, o = 0) => [a[0] + f.u[0] * t + f.n[0] * o, a[1] + f.u[1] * t + f.n[1] * o], bx = (w, hh, d, t, z, o, m = 'pedraCinza') => E.add(m, caixa(w, hh, d), mat(...at(t, o), z, r));
        parede(E, 'granitoCinza', a, b, 0, h); bx(f.l + .1, .75, .2, f.l / 2, .5, .06, 'basalto'); bx(f.l + 1.2, .26, 1.5, f.l / 2, 4.05, .75); bx(f.l + 1.2, .06, 1.42, f.l / 2, 3.88, .72, 'caixilhoEsc'); bx(f.l + .15, .5, .5, f.l / 2, h + .05, .16); bx(f.l + .1, .22, .3, f.l / 2, res + (np - 1) * pd + .05, .1);
        const n = Math.max(1, Math.round(f.l / 2.45)), d = f.l / n, curva = n < 2;
        for (let k = 0; k <= n; k++) if (!curva || k === 0) bx(curva ? .34 : k % 3 === 0 ? .62 : .42, h - 4.2, curva ? .34 : .42, d * k, (h + 4.2) / 2, .16);
        for (let k = 0; k < n; k++) { const t = d * (k + .5); K.loja.put(mat(...at(t, .02), .14, r, Math.min(1, (d - .4) / 2.1), 1.3, 1)); for (let p = 0; p < np; p++) { K.pal.put(mat(...at(t, .01), res + p * pd + .72, r, Math.min(.98, (d - .5) / 1.75), 1, 1)); if ((curva && p % 2 && i % 2) || (!curva && k % 3 === 1 && p > 1 && p < np - 1)) { bx(1.5, .85, .55, t, res + p * pd + .38, .42); bx(1.6, .08, .62, t, res + p * pd + .83, .43); } } }
        // piso recuado com vãos, sob uma laje fina
        const q = recuo(P, 1.6), a2 = q[i], b2 = q[(i + 1) % P.length], g = paraFora(a2, b2), r2 = rotDe(g.n); parede(E, 'granitoCinza', a2, b2, h, h + 2.7); const n2 = Math.max(1, Math.round(g.l / 2.45)); for (let k = 0; k < n2; k++) { const t = g.l * (k + .5) / n2; if (n2 > 1) K.pal.put(mat(a2[0] + g.u[0] * t + g.n[0] * .01, a2[1] + g.u[1] * t + g.n[1] * .01, h + .45, r2, .9, .92, 1)); }
      });
      const sag = [[-8.5, 39.5], [8.5, 78.5], [-4.5, 82.5], [-17.5, 46]].map(q => [q[0] - 1.5, q[1] + 1.5]), sagF = ccw(sag); solido(P, h + 4.2, 2.3); solido(Array.from({ length: 12 }, (_, i) => [-4.3 + Math.cos(i / 12 * 6.2832) * 6.4, 30.3 + Math.sin(i / 12 * 6.2832) * 6.4]), h + 8.2);
      E.add('laje_topo', plano(P, h + .15, [sagF])); { const q = ccw(recuo(P, 1.0)), q2 = ccw(recuo(P, 1.4)); const sagG = ccw(recuo(sagF, -.12)); E.add('pedraCinza', bloco(q, h + 2.7, h + 3, [sagG])); E.add('laje_topo', plano(q, h + 3.03, [sagG])); E.add('pedraCinza', bloco(q, h + 3, h + 3.7, [q2])); const s2 = ccw(recuo(sagF, -.4)); E.add('pedraCinza', bloco(s2, h + 2.95, h + 3.8, [ccw(recuo(sagF, .08))])); E.add('lajes', plano(sagF, .2)); }
      sagF.forEach((b, i) => { const a = sagF[(i + 1) % 4], f = paraFora(a, b), r = rotDe(f.n); parede(E, 'reboco_creme', a, b, 0, h + 3.02); for (let t = 1.6; t < f.l - 1; t += 2.9) for (let p = 0; p < 8; p++) K.peito.put(mat(a[0] + f.u[0] * t + f.n[0] * .01, a[1] + f.u[1] * t + f.n[1] * .01, 1.6 + p * 3.1, r)); });
      for (const [x, y, w, d, z] of [[-21, 58, 5, 3.4, 2.8], [12, 62, 4.4, 3.2, 2.6], [1, 88, 6, 3.6, 3]]) { E.add('granitoCinza', caixa(w, z, d), mat(x, y, h + 3 + z / 2, .38)); E.add('pedraCinza', caixa(w + .4, .18, d + .4), mat(x, y, h + 3.05 + z, .38)); E.add('caixilhoEsc', caixa(1, 2, .08), mat(x, y - d / 2 - .03, h + 4.05, .38)); }
      for (let k = 0; k < 9; k++) { const x = 4 + k * 1.72, y = 42 + k * 4.2; E.add('vidroCla', caixa(1.6, .35, 2.4), mat(x, y, h + 3.2, .38)); E.add('caixilho', caixa(1.8, .2, 2.6), mat(x, y, h + 3.1, .38)); } for (const [x, y] of [[-26, 47], [-25, 50], [-18, 66], [-16, 72], [-12, 88], [14, 78], [13, 74], [3, 46], [-28, 41]]) { E.add('zinco', caixa(1.7, .95, 1), mat(x, y, h + 3.65, .38)); E.add('ferro', new THREE.CylinderGeometry(.34, .34, .05, 14), mat(x, y, h + 4.15)); } for (const [x, y] of [[-23, 60], [10, 66], [-6, 92]]) { E.add('ferro', caixa(.06, 4.5, .06), mat(x, y, h + 7)); for (const z of [7.6, 8.2, 8.8]) E.add('ferro', caixa(1.5 - (z - 7.6) * .4, .03, .03), mat(x, y, h + z, .5)); }
      const cil = (r0, z0, z1, m, n = 30) => E.add(m, new THREE.CylinderGeometry(r0, r0, z1 - z0, n), mat(cx, cy, (z0 + z1) / 2)); const t0 = h + .1, t1 = h + pd + .5, t2 = t1 + 2.5; cil(5.5, t0, t1, 'granitoCinza'); cil(6, t1 - .05, t1 + .3, 'pedraCinza'); cil(4.5, t1, t2, 'granitoCinza'); cil(4.95, t2, t2 + .28, 'pedraCinza'); E.add('zinco', new THREE.SphereGeometry(4.4, 26, 8, 0, 6.2832, 0, Math.PI / 2).scale(1, .28, 1), mat(cx, cy, t2 + .25)); E.add('ferro', caixa(.07, 3, .07), mat(cx, cy, t2 + 2.6));
      for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, n = [Math.cos(a), Math.sin(a)], a2 = a + Math.PI / 14, n2 = [Math.cos(a2), Math.sin(a2)]; K.pal.put(mat(cx + n[0] * 5.49, cy + n[1] * 5.49, t0 + .8, rotDe(n), .98)); K.mod.put(mat(cx + n[0] * 4.48, cy + n[1] * 4.48, t1 + .6, rotDe(n), .78, .85, 1)); E.add('pedraCinza', caixa(.4, t1 - t0, .4), mat(cx + n2[0] * 5.6, cy + n2[1] * 5.6, (t0 + t1) / 2, rotDe(n2))); }
    }

    // Mercado do Bolhão (sudeste)
    const arco = (w, h) => { const s = new THREE.Shape(), r = w / 2, k = .62; s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, h - r * k); s.bezierCurveTo(r, h - r * k * .45, r * .55, h, 0, h); s.bezierCurveTo(-r * .55, h, -r, h - r * k * .45, -r, h - r * k); s.closePath(); return s; };
    {
      const P = [[55, -26.5], [3, -11], [-45, -136], [4.5, -155]], h = 7.6, inn = recuo(P, 9.5), cum = recuo(P, 5.2), ext = recuo(P, -.15);
      P.forEach((a, i) => {
        const A0 = a, f0 = paraFora(a, P[(i + 1) % 4]), RT = 5.2, corte = q => { const c = recuo(P, RT)[q]; return Math.hypot(c[0] - P[q][0], c[1] - P[q][1]) ** 2 - RT * RT; }, t0 = Math.sqrt(corte(i)) - .25, t1 = Math.sqrt(corte((i + 1) % 4)) - .25; a = [A0[0] + f0.u[0] * t0, A0[1] + f0.u[1] * t0]; // as fachadas acabam nos torreões
        const b = [A0[0] + f0.u[0] * (f0.l - t1), A0[1] + f0.u[1] * (f0.l - t1)], f = paraFora(a, b), r = rotDe(f.n), at = (t, o = 0) => [a[0] + f.u[0] * t + f.n[0] * o, a[1] + f.u[1] * t + f.n[1] * o], bx = (w, hh, d, t, z, o, m = 'pedraB') => E.add(m, caixa(w, hh, d), mat(...at(t, o), z, r));
        parede(E, 'bolhao', a, b, 0, h); bx(f.l + .5, .5, .35, f.l / 2, .38, .1); bx(f.l + .9, .28, .7, f.l / 2, 7.1, .28); bx(f.l + 1.3, .2, 1, f.l / 2, 7.36, .4); bx(f.l + .4, .75, .35, f.l / 2, 7.85, 0); bx(f.l + .7, .16, .6, f.l / 2, 8.25, .05); bx(f.l + .2, .16, .3, f.l / 2, 5.25, .1);
        const arcos = i % 2 === 0, L = arcos ? 8.4 : 1.1, grande = t => { // arco de entrada
          const g = new THREE.ShapeGeometry(arco(4.6, 5.1), 14); E.add('montra', g, mat(...at(t, .05), .14, r)); const fr = arco(5.7, 5.75); fr.holes.push(new THREE.Path(arco(4.6, 5.1).getPoints(14))); E.add('pedraB', new THREE.ExtrudeGeometry(fr, { depth: .42, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 1, curveSegments: 14 }), mat(...at(t, 0), .14, r)); for (const x of [-1.5, -.5, .5, 1.5]) { const hh = Math.abs(x) > 1 ? 4.1 : 4.75; E.add('caixilhoEsc', caixa(.09, hh, .1), mat(...at(t + x, .1), .14 + hh / 2, r)); } bx(4.5, .14, .14, t, 3.3, .1, 'caixilhoEsc'); bx(.7, .95, .6, t, 5.75, .28);
        };
        if (arcos) { grande(L / 2); grande(f.l - L / 2); } for (const t of arcos ? [.55, L, f.l - L, f.l - .55] : [.55, f.l - .55]) { bx(1.1, 7, .42, t, 3.6, .14); bx(1.3, .4, .55, t, 2.1, .16); bx(1.3, .35, .62, t, 6.6, .2); }
        const meio = f.l / 2, n = Math.round((f.l - 2 * L) / 4.25), d = (f.l - 2 * L) / n;
        for (let k = 0; k < n; k++) { const t = L + d * (k + .5); if (Math.abs(t - meio) < d * .6 && i % 2 === 0 && n % 2) { grande(t); continue; } K.bolhao.put(mat(...at(t, .02), .3, r, Math.min(1.08, (d - 1) / 2.75), 1.1, 1)); for (const x of [-.85, 0, .85]) K.mez.put(mat(...at(t + x * 1.12, .02), 5.62, r)); bx(.8, 6.6, .3, L + d * k, 3.5, .1); bx(.95, .3, .42, L + d * k, 5.05, .12); for (const x of [-d / 2 + .02, -d / 2 + .46, d / 2 - .46]) K.misula.put(mat(...at(t + x, 0), 7.02, r)); }
        if (n) { const s = new THREE.Shape([[-4, 0], [4, 0], [4, .5], [0, 2], [-4, .5]].map(q => new THREE.Vector2(...q))); E.add('pedraB', new THREE.ExtrudeGeometry(s, { depth: .7, bevelEnabled: false }), mat(...at(meio, -.25), 8.2, r)); if (i % 2 === 0) { E.add('pedraB', new THREE.SphereGeometry(.62, 16, 12).scale(1, 1.2, .35), mat(...at(meio, .5), 9.15, r)); for (const x of [-1.5, 1.5]) { E.add('pedraB', new THREE.CapsuleGeometry(.2, .55, 4, 10).rotateZ(-Math.sign(x) * .35), mat(...at(meio + x, .55), 8.95, r)); E.add('pedraB', new THREE.SphereGeometry(.16, 10, 8), mat(...at(meio + x * .87, .55), 9.5, r)); } } }
        // cumeeira com grade de ferro
        const c0 = cum[i], c1 = cum[(i + 1) % 4], g = paraFora(c0, c1), rr = rotDe(g.n); for (const [z, e] of [[10.95, .06], [11.5, .05]]) E.add('ferro', caixa(g.l, e, e), mat((c0[0] + c1[0]) / 2, (c0[1] + c1[1]) / 2, z, rr)); for (let t = 0; t < g.l; t += .7) E.add('ferro', caixa(.05, .6, .05), mat(c0[0] + g.u[0] * t, c0[1] + g.u[1] * t, 11.2, rr));
        // pavilhão de canto
        const c = recuo(P, RT)[i], ant = paraFora(P[(i + 3) % 4], A0), a0 = Math.atan2(ant.n[1], ant.n[0]); let ab = Math.atan2(f.n[1], f.n[0]) - a0; while (ab < 0) ab += 2 * Math.PI; if (ab > Math.PI) ab -= 2 * Math.PI;
        const anel = (m, r0, r1, z0, z1, n = 40) => E.add(m, new THREE.CylinderGeometry(r1, r0, z1 - z0, n, 1, true), mat(...c, (z0 + z1) / 2)), aro = (m, r0, z, e) => { E.add(m, new THREE.CylinderGeometry(r0, r0, e, 40), mat(...c, z + e / 2)); };
        anel('bolhao', RT, RT, 0, 9.4); aro('pedraB', RT + .22, 0, .62); aro('pedraB', RT + .12, 5.1, .22); aro('pedraB', RT + .28, 7, .28); aro('pedraB', RT + .6, 7.28, .22); aro('pedraB', RT + .16, 7.5, 1.7); aro('pedraB', RT + .5, 9.2, .24); aro('pedraB', RT + .1, 9.44, .3);
        const nv = 5; for (let k = 0; k <= nv; k++) { const w = a0 + ab * (k / nv * 1.36 - .18), n = [Math.cos(w), Math.sin(w)], rr = rotDe(n), no = o => [c[0] + n[0] * o, c[1] + n[1] * o]; E.add('pedraB', caixa(.62, 6.4, .3), mat(...no(RT + .08), 3.8, rr)); E.add('pedraB', caixa(.78, .34, .42), mat(...no(RT + .12), 6.8, rr));
          if (k < nv) { const w2 = a0 + ab * ((k + .5) / nv * 1.36 - .18), n2 = [Math.cos(w2), Math.sin(w2)], r3 = rotDe(n2), q = o => [c[0] + n2[0] * o, c[1] + n2[1] * o]; K.bolhao.put(mat(...q(RT + .01), .3, r3, .5, 1.06, 1)); K.mez.put(mat(...q(RT + .02), 5.62, r3, 1.15)); K.mez.put(mat(...q(RT + .17), 7.75, r3, 1, .95)); } }
        // cúpula de ardósia, com nervuras, lanternim e pináculo
        const pf = [[RT + .3, 0], [RT - .05, .55], [RT - .35, 1.5], [RT - 1, 2.6], [RT - 2, 3.55], [RT - 3.2, 4.2], [1.15, 4.6]].map(q => new THREE.Vector2(...q)); E.add('ardosia', new THREE.LatheGeometry(pf, 32), mat(...c, 9.7));
        for (let k = 0; k < 8; k++) { const w = k * Math.PI / 4 + a0; for (let v = 0; v < pf.length - 1; v++) { const d = Math.hypot(pf[v + 1].x - pf[v].x, pf[v + 1].y - pf[v].y), g = caixa(.16, d + .05, .12).rotateX(-Math.atan2(pf[v].x - pf[v + 1].x, pf[v + 1].y - pf[v].y)); E.add('zinco', g, mat(c[0] + Math.cos(w) * (pf[v].x + pf[v + 1].x) / 2, c[1] + Math.sin(w) * (pf[v].x + pf[v + 1].x) / 2, 9.7 + (pf[v].y + pf[v + 1].y) / 2, rotDe([Math.cos(w), Math.sin(w)]))); } }
        aro('zinco', 1.25, 14.25, .18); anel('vidroCla', 1, 1, 14.4, 15.3, 16); for (let k = 0; k < 8; k++) E.add('zinco', caixa(.12, .95, .12), mat(c[0] + Math.cos(k * .785) * 1.02, c[1] + Math.sin(k * .785) * 1.02, 14.88, -k * .785)); E.add('ardosia', new THREE.LatheGeometry([[1.3, 0], [1.05, .3], [.45, .85], [.12, 1.5]].map(q => new THREE.Vector2(...q)), 20), mat(...c, 15.3)); E.add('ferro', new THREE.SphereGeometry(.2, 12, 8), mat(...c, 16.9)); E.add('ferro', new THREE.ConeGeometry(.08, 1.5, 6), mat(...c, 17.7)); solido(Array.from({ length: 12 }, (_, k) => [c[0] + Math.cos(k * .5236) * (RT + .3), c[1] + Math.sin(k * .5236) * (RT + .3)]), 14, .6);
      });
      { const e8 = [], c8 = [], RT = 5.2, ce = recuo(P, RT); P.forEach((q, i) => { const t = Math.sqrt(Math.hypot(ce[i][0] - q[0], ce[i][1] - q[1]) ** 2 - RT * RT), va = norm(P[(i + 3) % 4][0] - q[0], P[(i + 3) % 4][1] - q[1]), vb = norm(P[(i + 1) % 4][0] - q[0], P[(i + 1) % 4][1] - q[1]); e8.push([ext[i][0] + va[0] * t, ext[i][1] + va[1] * t], [ext[i][0] + vb[0] * t, ext[i][1] + vb[1] * t]); c8.push(cum[i], cum[i]); }); E.add('ardosia', faixa(e8, c8, 8.3, 10.95)); } E.add('ardosia', faixa(cum, inn, 10.95, 8.2)); inn.forEach((a, i) => { const b = inn[(i + 1) % 4]; parede(E, 'reboco_bege', b, a, 0, 8.2); const f = paraFora(b, a); for (let t = 2.2; t < f.l - 1.6; t += 4) K.mez.put(mat(b[0] + f.u[0] * t + f.n[0] * .02, b[1] + f.u[1] * t + f.n[1] * .02, 5, rotDe(f.n), 2, 2)); });
      // pátio: galeria em toda a volta e pavilhões de venda com telhado de zinco
      solido(P, 13.4, 1.6); E.add('lajes', plano(ccw(inn), .16)); const gal = recuo(inn, 2.5); E.add('pedraB', bloco(ccw(inn), 3.95, 4.2, [ccw(gal)]));
      inn.forEach((a, i) => { const b = inn[(i + 1) % 4], f = paraFora(b, a), r = rotDe(f.n); for (let t = 2.2; t < f.l - 1.6; t += 4) { K.loja.put(mat(b[0] + f.u[0] * t + f.n[0] * .02, b[1] + f.u[1] * t + f.n[1] * .02, .18, r, 1.25, 1.15, 1)); E.add('pedraB', caixa(.5, 8, .2), mat(b[0] + f.u[0] * (t + 2) + f.n[0] * .08, b[1] + f.u[1] * (t + 2) + f.n[1] * .08, 4.1, r)); } E.add('pedraB', caixa(f.l, .4, .5), mat((a[0] + b[0]) / 2 + f.n[0] * .2, (a[1] + b[1]) / 2 + f.n[1] * .2, 8, r));
        const g0 = gal[i], g1 = gal[(i + 1) % 4], g = paraFora(g0, g1), r2 = rotDe(g.n), mx = (g0[0] + g1[0]) / 2, my = (g0[1] + g1[1]) / 2; for (const [z, e] of [[5.2, .06], [4.4, .04], [4.95, .03]]) E.add('ferro', caixa(g.l, e, e), mat(mx, my, z, r2)); E.add('caixilhoEsc', caixa(g.l, .4, .12), mat(mx, my, 4.02, r2)); for (let t = .1; t < g.l; t += .42) E.add('ferro', caixa(.035, .95, .035), mat(g0[0] + g.u[0] * t, g0[1] + g.u[1] * t, 4.7, r2)); for (let t = 0; t < g.l; t += 4) E.add('ferro', new THREE.CylinderGeometry(.07, .09, 3.9, 8), mat(g0[0] + g.u[0] * t, g0[1] + g.u[1] * t, 2.05)); });
      const d = norm(-48, -125), n = [-d[1], d[0]], rp = Math.atan2(d[1], d[0]), O = inn[1]; const q = (x, y) => [O[0] + d[0] * x + n[0] * y, O[1] + d[1] * x + n[1] * y];
      const BC = new Kit([{ m: 'caixilho', sombra: 1, geo: [caixa(2.6, .85, 1.1, 0, .43, 0)] }, { m: 'madeira', geo: [caixa(2.7, .06, 1.25, 0, .88, 0)] }, { m: 'fr1', geo: [caixa(.8, .16, .9, -.9, .98, 0)] }, { m: 'fr2', geo: [caixa(.8, .2, .9, 0, 1, 0)] }, { m: 'fr3', geo: [caixa(.8, .14, .9, .9, .97, 0)] }]);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x0 = 6.5 + i * 17.2, y0 = 4.3 + j * 9.3, lx = 14.4, ly = 7.4, z0 = 3.5, z1 = 5.1, zl = 5.5, A = (x, y) => q(x0 + x, y0 + y), cx = A(lx / 2, ly / 2); if (!pontoEm(gal, ...A(-.3, -.3)) || !pontoEm(gal, ...A(lx + .3, ly + .3)) || !pontoEm(gal, ...A(lx + .3, -.3)) || !pontoEm(gal, ...A(-.3, ly + .3))) continue;
        const base = ccw([A(0, 0), A(lx, 0), A(lx, ly), A(0, ly)]), top = ccw([A(2.2, 2.6), A(lx - 2.2, 2.6), A(lx - 2.2, ly - 2.6), A(2.2, ly - 2.6)]); E.add('zincoR', faixa(base, top, z0, z1)); E.add('caixilho', faixa(top, base, z1 - .06, z0 - .06)); E.add('caixilhoEsc', bloco(ccw(recuo(base, -.08)), z0 - .28, z0, [recuo(base, .06)])); E.add('vidroCla', faixa(top, top, z1, zl)); E.add('zincoR', faixa(ccw(recuo(top, -.25)), ccw(recuo(top, .9)), zl, zl + .55)); E.add('zincoR', plano(ccw(recuo(top, .9)), zl + .55));
        for (let k = 0; k <= 4; k++) for (const y of [.3, ly - .3]) E.add('ferro', new THREE.CylinderGeometry(.06, .06, z0, 6), mat(...A(.3 + (lx - .6) * k / 4, y), z0 / 2)); for (let k = 0; k < 4; k++) for (const y of [1.1, ly - 1.1]) BC.put(mat(...A(1.9 + k * 3.5, y), .16, rp)); E.add('caixilho', caixa(lx - 3, 2.3, .12), mat(...cx, 1.3, rp)); }
      BC.fim(cena, M);
      
    }
    // letreiros e toldos
    const placa = (x, y, z, n, txt, fundo, cor, w = 3.4) => { const me = new THREE.Mesh(new THREE.BoxGeometry(w, .52, .08), [0, 0, 0, 0, 1, 0].map(k => (k ? new THREE.MeshStandardMaterial({ map: letreiro(txt, fundo, cor), roughness: .6 }) : M.caixilhoEsc))); me.applyMatrix4(mat(x + n[0] * .16, y + n[1] * .16, z, rotDe(n))); cena.add(me); };
    const nE = [.934, -.356], nN = [.287, .957], nS = [-.29, -.957]; placa(-13.2, -9.7, 3.45, nE, 'Confeitaria', '#7a1f2b', '#f6e7c6'); placa(-19.9, -27.3, 3.45, nE, 'Retrosaria', '#20444a', '#f3efe2'); placa(-25, -40.7, 3.45, nE, 'Sapataria', '#272727', '#f0d27a'); placa(-20.6, .95, 3.45, nN, 'Mercearia fina', '#1f4d35', '#f4e8c8'); placa(-31, 3.75, 3.45, nN, 'Restaurante', '#8c2f1d', '#fff3dc'); placa(34.5, -4.75, 3.6, nS, 'Farmácia', '#0d7a43', '#ffffff', 3); placa(22, -.85, 3.6, nS, 'Papelaria', '#234a86', '#ffffff', 3); { const a = [3, -11], b = [55, -26.5], f = norm(b[0] - a[0], b[1] - a[1]); placa(a[0] + f[0] * 27.1, a[1] + f[1] * 27.1, 6.55, [-f[1], f[0]], 'Mercado do Bolhão', '#cdbd9c', '#3a3226', 4.6); }
    for (const [x, y, n, c, w] of [[-12, -6.5, nE, '#8f2b35', 4], [-21.3, -31, nE, '#24565c', 5], [-20.6, .9, nN, '#2a6a49', 5], [22, -.9, nS, '#31589b', 5]]) { const t = new THREE.Mesh(aba(new THREE.Vector3(-w / 2, 0, 0), new THREE.Vector3(-w / 2, -.75, 1.25), new THREE.Vector3(w / 2, -.75, 1.25), new THREE.Vector3(w / 2, 0, 0)), new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: .95 })); t.applyMatrix4(mat(x, y, 3.05, rotDe(n))); t.castShadow = true; cena.add(t); }

    /* ---------- cidade ao longe ---------- */
    {
      const perto = (x, y) => Object.keys(ARM).some(a => { const A = ARM[a], s = x * A.d[0] + y * A.d[1], o = x * A.n[0] + y * A.n[1]; return s > 0 && Math.abs(o) < (s < 130 ? 32 : 15); }); const l = [];
      const dv = ARM.N.d, du = ARM.N.n, rot = Math.atan2(du[1], du[0]); const livre = (X, Y) => Math.hypot(X, Y) > 50 && !perto(X, Y) && !(X > -66 && X < 72 && Y < -4 && Y > -172) && !(X > -48 && X < 48 && Y > 5 && Y < 114) && !solidos.some(q => X > q.x0 - 6 && X < q.x1 + 6 && Y > q.y0 - 6 && Y < q.y1 + 6);
      for (let u = -374; u < 375; u += 34) for (const lado of [-1, 1]) { let v = -380 + rnd() * 12, q = 0; while (v < 380) { const L = entre(8, 13.5); if ((q += L) > 78) { q = 0; v += 10; } const uu = u + lado * 6.4, vv = v + L / 2, X = du[0] * uu + dv[0] * vv, Y = du[1] * uu + dv[1] * vv, D = Math.hypot(X, Y); v += L; if (D > 380 || !livre(X, Y)) continue; l.push([X, Y, 3.1 * Math.round(entre(3, 5.4) - D * .003), 12.6, L, rot]); } }
      const metr = g => { const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const lat = Math.abs(n.getX(i)) > .5; uv.setXY(i, lat ? p.getZ(i) : p.getX(i), p.getY(i)); } return g; };
      const b = metr(new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0)); b.clearGroups(); M.longe.onBeforeCompile = z => { z.vertexShader = z.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n{vec3 es=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));float la=abs(normal.x)>.5?es.z:es.x;vMapUv=vec2(uv.x*floor(la/2.7+.5)/3.+.5,uv.y*es.y/6.2);\n#ifdef USE_EMISSIVEMAP\nvEmissiveMapUv=vMapUv;\n#endif\n}'); };
      const tg = (() => { const a = [-.54, 0, -.52], c = [.54, 0, -.52], d = [.54, 0, .52], e = [-.54, 0, .52], f = [0, 1, -.5], h = [0, 1, .5], v = [], uv = []; const tri = (...p) => p.forEach(q => { v.push(...q); uv.push(q[2] * 4, Math.abs(q[0]) * 5); }); tri(e, f, a); tri(e, h, f); tri(c, f, h); tri(c, h, d); tri(a, f, c); tri(d, h, e); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv.map(x => x * 2.6), 2)); g.computeVertexNormals(); return g; })();
      M.telhaL = new THREE.MeshStandardMaterial({ map: M.telha.map, normalMap: M.telha.normalMap, roughness: .9 }); const B = new THREE.InstancedMesh(b, M.longe, l.length), T = new THREE.InstancedMesh(tg, M.telhaL, l.length), cor = new THREE.Color();
      l.forEach((q, i) => { B.setMatrixAt(i, mat(q[0], q[1], 0, q[5], q[3], q[2], q[4])); T.setMatrixAt(i, mat(q[0], q[1], q[2], q[5], q[3], 2.9, q[4])); B.setColorAt(i, cor.set(['#f3ecdd', '#ead6b6', '#dfe3e4', '#e4c9b4', '#d3ddd5', '#f5f2ea', '#c9d6df'][Math.floor(rnd() * 7)])); T.setColorAt(i, cor.setScalar(entre(.82, 1.12))); const c = Math.cos(q[5]), z = Math.sin(q[5]), m2 = (x, y) => [q[0] + c * x - z * y, q[1] + z * x + c * y]; solido([m2(-q[3] / 2, -q[4] / 2), m2(q[3] / 2, -q[4] / 2), m2(q[3] / 2, q[4] / 2), m2(-q[3] / 2, q[4] / 2)], q[2] + 3); }); for (const x of [B, T]) { x.receiveShadow = true; cena.add(x); }
    }

    /* ---------- árvores ---------- */
    for (const s of [16, 23, 30, 37]) arv.push([...pt('W', s, 8.2), entre(.85, 1.1)], [...pt('W', s - 3, 14.6), entre(.9, 1.15)]);
    for (let s = 29; s < 118; s += 9.5) { arv.push([...pt('N', s, -5.3), entre(.75, 1)], [...pt('N', s + 3, 6.9), entre(.7, .92)]); }
    const quintais = [[50, 24, 9, 6], [56, 20, 5, 8], [-46, -17, 0, 0], [72, 22, 8, 9], [-58, -42, 7, 8], [-62, 46, 8, 6]].filter(q => q[2]); for (const [x, y, a, b] of quintais) { C.add('verde', bloco([[x - a, y - b], [x + a, y - b], [x + a, y + b], [x - a, y + b]], .14, .2)); arv.push([x - a * .4, y + b * .2, .8], [x + a * .5, y - b * .4, .7]); }
    /* ---------- mobiliário urbano ---------- */
    const cand = (a, s, o) => { obst.push([...pt(a, s, o), .17]); const [x, y] = pt(a, s, o), n = ARM[a].n, l = -Math.sign(o), r = Math.atan2(n[1] * l, n[0] * l); C.add('ferro', new THREE.CylinderGeometry(.05, .085, 6.6, 8), mat(x, y, 3.4)); C.add('ferro', new THREE.CylinderGeometry(.14, .17, .7, 8), mat(x, y, .45)); C.add('ferro', caixa(1.5, .06, .06, .7, 0, 0), mat(x, y, 6.6, r)); const p = [x + Math.cos(r) * 1.35, y + Math.sin(r) * 1.35]; C.add('ferro', new THREE.CylinderGeometry(.08, .3, .32, 10), mat(...p, 6.55)); candeeiros.push(p); };
    cand('N', 20, -4.3); cand('N', 42, 6.4); cand('N', 64, -4.3); cand('N', 88, 6.4); cand('E', 22, 4.3); cand('E', 44, 6.4); cand('E', 66, 4.6); cand('S', 23, -4.4); cand('S', 45, 6.5); cand('S', 67, -4.4); cand('S', 92, 6.5); cand('W', 18, 3.5); cand('W', 38, 3.5); cand('W', 62, 3.5);
    for (const [a, l] of [['N', 1], ['N', -1], ['E', 1], ['E', -1], ['S', 1], ['S', -1], ['W', 1]]) for (let s = 8.6; s < 26; s += 1.7) { if (Math.abs(s - ARM[a].cw) < 2.1 || (l > 0 && a === 'E' && s > 24) || (a === 'N' && l > 0 && s > 22)) continue; const o = (l > 0 ? ARM[a].kp : ARM[a].kn) + l * .42; C.add('ferro', new THREE.CylinderGeometry(.06, .075, .85, 8), mat(...pt(a, s, o), .56)); C.add('ferro', new THREE.SphereGeometry(.085, 8, 6), mat(...pt(a, s, o), 1)); obst.push([...pt(a, s, o), .09]); }
    for (const [x, y, r] of [[-16, 15, .3], [-23, 17, .3], [-30, 19, .3], [10.5, -15.4, -.28]]) { for (const q of [-.7, 0, .7]) obst.push([x + q * Math.cos(r), y + q * Math.sin(r), .3]); for (let i = 0; i < 4; i++) C.add('madeira', caixa(1.8, .04, .09), mat(x + Math.sin(r) * i * .11, y - Math.cos(r) * i * .11 * -1, .6, r)); C.add('ferro', caixa(.06, .46, .42, -.75, 0, -.16), mat(x, y, .36, r)); C.add('ferro', caixa(.06, .46, .42, .75, 0, -.16), mat(x, y, .36, r)); }
    for (const [x, y] of [[-9.5, 19.3], [-13, 21], [-17.5, 22], [-22, 23.2]]) { obst.push([x, y, 1.5]); C.add('ferro', new THREE.CylinderGeometry(.035, .035, 2.5, 6), mat(x, y, 1.4)); C.add('lona', new THREE.ConeGeometry(1.55, .55, 8, 1, true), mat(x, y, 2.65)); for (const [i, j] of [[-.75, -.4], [.75, .4]]) { C.add('caixilho', new THREE.CylinderGeometry(.34, .34, .035, 14), mat(x + i, y + j, .87)); C.add('ferro', new THREE.CylinderGeometry(.03, .03, .72, 6), mat(x + i, y + j, .5)); for (const k of [-1, 1]) { C.add('madeira', caixa(.4, .04, .4), mat(x + i + k * .62, y + j, .58)); C.add('madeira', caixa(.04, .42, .4), mat(x + i + k * .81, y + j, .8)); for (const u of [-.16, .16]) C.add('ferro', caixa(.03, .44, .34), mat(x + i + k * .62 + u, y + j, .36)); } } }
    for (const p of [pt('N', 17.5, -4.6), pt('E', 20, 4.4), pt('S', 23.5, 6.05), pt('W', 16.5, 3.1)]) { obst.push([...p, .27]); C.add('ferro', new THREE.CylinderGeometry(.24, .2, .85, 12), mat(...p, .57)); C.add('zinco', new THREE.CylinderGeometry(.25, .25, .06, 12), mat(...p, 1.02)); }
    { // abrigo de autocarro
      for (const q of [-2, -1, 0, 1, 2]) obst.push([...pt('S', 56 + q, 8.45), .35]); const [x, y] = pt('S', 56, 8.05), r = rotDe([-ARM.S.n[0], -ARM.S.n[1]]); C.add('ferro', caixa(4.2, .1, 1.5, 0, 2.45, .1), mat(x, y, .14, r)); for (const k of [-2, 0, 2]) C.add('ferro', caixa(.07, 2.4, .07, k, 1.2, -.55), mat(x, y, .14, r)); C.add('vidro', caixa(4, 1.7, .03, 0, 1.35, -.55), mat(x, y, .14, r)); C.add('madeira', caixa(3, .06, .35, 0, .48, -.3), mat(x, y, .14, r));
    }
    for (const [x, y] of [[2.5, 2], [-3, -3.5], [-2, -8], ...[30, 50].map(s => pt('S', s, 4.2)), pt('N', 33, -1.8)]) { C.add('ferro', new THREE.CylinderGeometry(.33, .33, .02, 20), mat(x, y, .012)); }

    for (const [a, g] of [['S', 'SB'], ['N', 'SB'], ['E', 'FT']]) { const A = ARM[a], n = A.d; for (const o of [A.kn - .65, A.kp + .65]) { const s = A.stop + .1, [x, y] = pt(a, s, o); poste(x, y, 3.5); cabeca(g, x, y, 3.2, n); } }
    { const a = 'S', [x, y] = pt(a, 17.5, -4.7), m = ARM.S; C.add('ferro', new THREE.CylinderGeometry(.08, .11, 5.6, 10), mat(x, y, 2.8)); const e = pt(a, 17.5, -.6), r = Math.atan2(m.n[1], m.n[0]); C.add('ferro', caixa(4.2, .1, .1, 2.1, 0, 0), mat(x, y, 5.5, r)); cabeca('SB', ...e, 5.05, m.d); }
    for (const a of 'NESW') for (const l of [-1, 1]) { const A = ARM[a], o = (l > 0 ? A.kp : A.kn) + l * .55, [x, y] = pt(a, A.cw + 2, o), n = [A.n[0] * -l, A.n[1] * -l]; cabecaPeao(x, y, n, A.d); }
    // sensor de luz e espira do detetor
    { const s0 = ARM.E.stop + 1, q = ccw(fx('E', s0, s0 + 6, -2.9, -.5)), i = recuo(q, .09); const me = new THREE.Mesh(plano(q, .014, [i]), (M.espira = new THREE.MeshBasicMaterial({ color: '#333', toneMapped: false, transparent: true, opacity: .8 }))); cena.add(me); }

    for (const [a, l] of [['N', [[28.8, 'hatch', 4], [34.4, 'suv', 1], [40, 'van', 0], [45.6, 'citadino', 4], [51.2, 'carrinha', 7], [56.8, 'sedan', 2], [68, 'hatch', 5], [73.6, 'suv', 2], [84.8, 'van', 3], [96, 'carrinha', 0]]], ['E', [[30.5, 'van', 0], [36, 'hatch', 8], [41.6, 'suv', 3], [47.2, 'citadino', 10], [52.8, 'carrinha', 1]]]]) for (const [s, t, c] of l) { const p = pt(a, s, 4.6), d = ARM[a].d; estac.push({ tipo: t, cor: c, x: p[0], y: p[1], a: Math.atan2(d[1], d[0]), parado: true }); }
    { // sensor de ultrassons HC-SR04 numa caixa no poste baixo de Fernandes Tomás, a apontar através da via de entrada
      const u = BOLHAO.ultra, A = ARM[u.a], sg = Math.sign(-u.o), n = [A.n[0] * sg, A.n[1] * sg], r = rotDe(n), [x, y] = pt(u.a, u.s, u.o - sg * .1); M.pcb = new THREE.MeshStandardMaterial({ color: '#1f4fa8', roughness: .5 }); poste(x, y, .5);
      C.add('pcb', caixa(.34, .16, .05), mat(x + n[0] * .08, y + n[1] * .08, .62, r)); for (const k of [-1, 1]) C.add('zinco', new THREE.CylinderGeometry(.055, .055, .07, 16).rotateX(Math.PI / 2), mat(x + n[0] * .14 + A.d[0] * k * .09, y + n[1] * .14 + A.d[1] * k * .09, .70, r));
    }
    Q = Qb; VISTAS = { geral: [[-17, -47, 33], [1.5, 1, 0], 42], cima: [[-1, -1.5, 66], [-1, 0, 0], 42], passadeira: [[-10.4, -9.8, 1.75], [-1.9, -7.2, 2.2], 60], bolhao: [[-6.2, 10.6, 2.1], [-1.4, 3, 2.93], 56], condutor: [null, null, 58] };
  }
  let extra = {}; if (cenario.id === 'ribeira') { extra = construirRibeira(ctx); ({ Q, VISTAS, raioAlvo } = extra); } else bolhao(); esferasBotoes(); const chao = extra.chao || (() => 0);
  const fol = []; for (const [x, y, z, R, n] of moitas) for (let i = 0; i < n; i++) { const v = new THREE.Vector3(rnd() - .5, rnd() * .8 - .1, rnd() - .5).normalize(), q = R * (.6 + rnd() * .45); fol.push([x + v.x * q, y - v.z * q, z + v.y * q * .7, v, entre(1, 1.7) * Math.min(1.5, R * .8), entre(.45, .95)]); }
  for (const [x, y, k] of arv) { obst.push([x, y, .22]);
    C.add('pedraCinza', bloco(ccw([[-.75, -.75], [.75, -.75], [.75, .75], [-.75, .75]].map(q => [x + q[0], y + q[1]])), .14, .165)); C.add('terra', bloco(ccw([[-.62, -.62], [.62, -.62], [.62, .62], [-.62, .62]].map(q => [x + q[0], y + q[1]])), .14, .175)); C.add('tronco', new THREE.CylinderGeometry(.1 * k, .17 * k, 4.2 * k, 7), mat(x, y, 2.1 * k));
    const ramos = []; for (let i = 0; i < 6; i++) { const a = i * 1.05 + rnd(), r = entre(.9, 1.9) * k, g = new THREE.CylinderGeometry(.03, .075 * k, 2.6 * k, 5).translate(0, 1.3 * k, 0).rotateZ(-.5 - rnd() * .3).rotateY(a); C.add('tronco', g, mat(x, y, 3.7 * k)); ramos.push([x + Math.cos(a) * r, y - Math.sin(a) * r * -1, entre(5, 7.3) * k, entre(1.3, 1.9) * k]); } ramos.push([x, y, 8 * k, 1.7 * k], [x, y, 6.2 * k, 2 * k]);
    for (const b of ramos) for (let i = 0; i < 46; i++) { const n = new THREE.Vector3(rnd() - .5, rnd() - .45, rnd() - .5).normalize(), r = b[3] * (.65 + rnd() * .4); fol.push([b[0] + n.x * r, b[1] - n.z * r, b[2] + n.y * r * .85, n, entre(.95, 1.5) * k, entre(.62, 1.1)]); }
  }
  const fg = new THREE.PlaneGeometry(1, 1); fg.attributes.normal.setXYZ(0, 0, .5, .85); for (let i = 0; i < 4; i++) fg.attributes.normal.setXYZ(i, 0, 0, 1); const folhas = new THREE.InstancedMesh(fg, M.folhas, fol.length); { const q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(), z = new THREE.Vector3(0, 0, 1), r = new THREE.Quaternion(); fol.forEach((f, i) => { q.setFromUnitVectors(z, f[3]); r.setFromEuler(e.set(entre(-.7, .7), entre(-.7, .7), rnd() * 6)); folhas.setMatrixAt(i, M4().compose(V(f[0], f[1], f[2]), q.multiply(r), new THREE.Vector3(f[4], f[4], f[4]))); folhas.setColorAt(i, c.setRGB(f[5] * 1.02, f[5], f[5] * .9)); }); } folhas.castShadow = true; folhas.receiveShadow = true; cena.add(folhas);

  E.fim(cena, M); C.fim(cena, M); for (const k of Object.values(K)) k.fim(cena, M);
  /* ---------- veículos ---------- */
  const PALETA = ['#e9e9e6', '#d9dadb', '#2b2d30', '#8d9399', '#b3231d', '#1f3f6e', '#f2f2f0', '#54595d', '#3b5a46', '#7d8f9c', '#c9c2b2', '#16181a'].map(c => new THREE.Color(c)), MAX = 34;
  M.pinturaCarro = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: .34, metalness: .35, clearcoat: .9, clearcoatRoughness: .08 }); M.vidroCarro = new THREE.MeshStandardMaterial({ color: '#161c20', roughness: .05, metalness: .4, envMapIntensity: 1.2 }); M.pneu = new THREE.MeshStandardMaterial({ color: '#17181a', roughness: .9 }); M.jante = new THREE.MeshStandardMaterial({ color: '#a9aeb2', roughness: .35, metalness: .8 }); M.plastico = new THREE.MeshStandardMaterial({ color: '#16181a', roughness: .8 }); M.disco = new THREE.MeshStandardMaterial({ color: '#777b7e', roughness: .4, metalness: .7 }); M.detalhe = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45, metalness: .1 }); M.luzes = new THREE.MeshBasicMaterial({ toneMapped: false });
  const frota = {}; const inst = (g, m, n, sombra = true) => { const i = new THREE.InstancedMesh(g, m, n); i.count = 0; i.castShadow = sombra; i.receiveShadow = true; i.frustumCulled = false; i.instanceMatrix.setUsage(THREE.DynamicDrawUsage); cena.add(i); return i; };
  Object.assign(M.vidroCarro, { transparent: true, opacity: .74 }); M.cromado = new THREE.MeshStandardMaterial({ color: '#c3c8cc', roughness: .22, metalness: .95 }); M.pinturaTaxi = M.pinturaCarro.clone(); M.pinturaTaxi.vertexColors = true;
  const PARTES = ['pint', 'vid', 'ext', 'fr', 'tr', 'cro'], partes = f => PARTES.filter(n => f[n]);
  for (const t of Object.keys(TIPOS)) {
const v = VIATURAS[t === 'taxi' ? 'sedan' : t], n = t === 'taxi' ? 12 : t === 'bus' ? 10 : 18; let gp = v.g.pint;
    if (t === 'taxi') { gp = gp.clone(); const P = gp.attributes.position, N = gp.attributes.normal, c = new Float32Array(P.count * 3), a = new THREE.Color('#0c100e'), b = new THREE.Color('#1c8f58'); for (let k = 0; k < P.count; k++) (P.getY(k) > 1.2 && N.getY(k) > .55 && P.getX(k) < .7 && P.getX(k) > -1.5 ? b : a).toArray(c, k * 3); gp.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
    frota[t] = { d: { r: v.r, pf: v.pf, pt: v.pt, w: v.W, zr: v.zr }, L: v.L, n: 0, nr: 0, pint: inst(gp, t === 'taxi' || t === 'bus' ? M.pinturaTaxi : M.pinturaCarro, n), vid: inst(v.g.vid, M.vidroCarro, n, false), ext: inst(v.g.ext, M.detalhe, n), cro: v.g.cro && inst(v.g.cro, M.cromado, n, false), fr: inst(v.g.fr, M.luzes, n, false), tr: inst(v.g.tr, M.luzes, n, false), rp: inst(v.g.r_pneu, M.detalhe, n * 4), rj: inst(v.g.r_jante, M.jante, n * 4, false) };
  }
  const taxiT = inst(juntar([caixa(.2, .13, .5, -.25, 1.5, 0)]), new THREE.MeshBasicMaterial({ color: '#d9ffe6', toneMapped: false }), MAX, false);
  const RD = fazRoda(), roda = inst(RD.pneu, M.pneu, 400), jante = inst(RD.fundo, M.plastico, 400, false), raio = inst(RD.jante, M.jante, 400, false), discoF = inst(RD.disco, M.disco, 400, false);
  const poca = inst(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: M.halo, color: '#ffe9c4', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), 90, false); poca.renderOrder = 2;

  /* ---------- peões ---------- */
  const NP = 48, gente = criarMultidao(cena, 9), NG = PESSOAS.length; let vez = 0; // cada peão novo recebe o modelo seguinte: não há pessoas iguais lado a lado

  /* ---------- luz e céu ---------- */
  const sky = new Sky(); sky.scale.setScalar(1200); cena.add(sky); const su = sky.material.uniforms; su.rayleigh.value = 1.25; su.mieCoefficient.value = .0064; // r188: a turbidez passou para o coeficiente de Mie (×3,2/2) if (su.cloudCoverage) { su.cloudCoverage.value = .36; su.cloudDensity.value = .42; }
  const sol = new THREE.DirectionalLight('#fff', 3); sol.castShadow = true; Object.assign(sol.shadow.camera, { left: -88, right: 88, top: 88, bottom: -88, near: 5, far: 330 }); sol.shadow.bias = -.0004; sol.shadow.normalBias = .07; cena.add(sol, sol.target);
  const hemi = new THREE.HemisphereLight('#bcd2ea', '#b49c7c', .35); cena.add(hemi); const pontos = (extra.pontosLuz || [0, 1, 4, 5, 7, 8]).map(i => candeeiros[i]).filter(Boolean).map(([x, y]) => { const p = new THREE.PointLight('#ffc98a', 0, 26, 1.6); p.position.copy(V(x, y, 6)); cena.add(p); return p; });
  const lampMat = new THREE.MeshBasicMaterial({ color: '#444', toneMapped: false }), hl = new THREE.SpriteMaterial({ map: M.halo, color: '#ffd59a', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }); for (const [x, y] of candeeiros) { const b = new THREE.Mesh(new THREE.SphereGeometry(.17, 10, 8), lampMat); b.position.copy(V(x, y, 6.38)); cena.add(b); const s = new THREE.Sprite(hl); s.position.copy(b.position); s.scale.setScalar(3.4); cena.add(s); }
  const pmrem = new THREE.PMREMGenerator(renderer), ceu = new THREE.Scene(); let env = null; const NEV = extra.nevoeiro || [130, 390]; cena.fog = new THREE.Fog('#cfd9e2', ...NEV); const est = { luz: -1, noite: 0 }; let refl = .2; const c1 = new THREE.Color();
  function luz(v, forca) { // 0 = noite, 1 = dia claro
    if (Math.abs(v - est.luz) < .004 && !forca) return; const cz = 1 - .55 * (est.chuva || 0); est.luz = v; const n = THREE.MathUtils.smoothstep(.42 - v, 0, .3), el = THREE.MathUtils.degToRad(THREE.MathUtils.lerp(-9, 47, Math.pow(v, .8))), az = [-.78, -.62], d = V(az[0] * Math.cos(el), az[1] * Math.cos(el), Math.sin(el)).normalize(); est.noite = n;
    su.sunPosition.value.copy(d); const dia = THREE.MathUtils.smoothstep(v, .12, .5); if (n > .6) sol.position.set(-60, 95, -45); else sol.position.copy(d).multiplyScalar(130); sol.color.set(n > .6 ? '#9db4dc' : c1.set('#ffb26b').lerp(new THREE.Color('#ffe9cc'), THREE.MathUtils.smoothstep(v, .25, .75))); sol.intensity = (n > .6 ? .4 : 3.6 * dia + .05) * cz; if (su.cloudCoverage) { su.cloudCoverage.value = .36 + .64 * (1 - cz) / .55; su.cloudDensity.value = .42 + .5 * (1 - cz); } su.rayleigh.value = Math.max(.3, 1.25 - 1.7 * (1 - cz)); su.mieCoefficient.value = .0064 + .03 * (1 - cz); renderer.toneMappingExposure *= 1; cena.fog.near = NEV[0] - (NEV[0] + 30) * (1 - cz); cena.fog.far = NEV[1] - (NEV[1] - 90) * (1 - cz);
    hemi.intensity = (.24 + .26 * dia) * (1 - .25 * (1 - cz)); hemi.color.set(n > .5 ? '#5f78ad' : '#d6dfe8'); renderer.toneMappingExposure = THREE.MathUtils.lerp(1.15, .62, dia); cena.fog.color.set('#141d2e').lerp(c1.set(v < .55 ? '#dcc6ae' : '#dfe8ee'), dia).lerp(new THREE.Color('#8e979e'), (1 - cz) * dia); sky.material.uniforms.showSunDisc && (su.showSunDisc.value = 0);
    sky.visible = true; ceu.add(sky); const bg = new THREE.Color('#0c1424'); ceu.background = bg; const o = env; env = pmrem.fromScene(ceu, 0, .1, 2000); cena.environment = env.texture; o?.dispose(); cena.add(sky); if (su.showSunDisc) su.showSunDisc.value = 1; sky.visible = n < .97; cena.background = bg; cena.environmentIntensity = .16 + .07 * dia;
    M.U.uNoite.value = n; M.U.uDia.value = dia; refl = .35; for (const p of pontos) p.intensity = n * 95; lampMat.color.set('#5a5a55').lerp(c1.set('#ffe6bd').multiplyScalar(1.6), n); hl.opacity = n * .55; poca.material.opacity = n * .5; M.longe.emissive.set('#ffb765'); M.longe.emissiveMap = M.longe.map; M.longe.emissiveIntensity = n * .03; sujo = true;
  }

  /* ---------- atualização ---------- */
  const brilho = [M.pinturaCarro, M.pinturaTaxi, M.vidroCarro, M.cromado, M.vidro, M.montra, M.jante]; let envR = null;
  function reflexos(dt) { // mapa de reflexos captado no próprio cruzamento
    if (refl <= 0 || (refl -= dt) > 0) return; refl = 0; if (qual === 'leve') { for (const x of brilho) { x.envMap = null; x.needsUpdate = true; } return; }
    const esc = []; for (const t in frota) for (const n of [...partes(frota[t]), 'rp', 'rj']) frota[t][n] && esc.push(frota[t][n]); esc.push(...gente.malhas, roda, jante, raio, discoF, poca, taxiT); esc.forEach(o => (o.visible = false)); const o = envR, sh = false; const tm = renderer.toneMapping; envR = pmrem.fromScene(cena, 0, .3, 900, { position: new THREE.Vector3(.5, 2.2, 1) }); renderer.toneMapping = tm; renderer.shadowMap.autoUpdate = sh; esc.forEach(x => (x.visible = true)); for (const x of brilho) { x.envMap = envR.texture; x.envMapIntensity = x === M.pinturaCarro || x === M.pinturaTaxi ? .75 : .9; x.needsUpdate = true; } o?.dispose();
  }
  const tri = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.lineJoin = 'round'; g.beginPath(); g.moveTo(64, 16); g.lineTo(116, 106); g.lineTo(12, 106); g.closePath(); g.lineWidth = 18; g.strokeStyle = '#d0201a'; g.stroke(); g.fillStyle = '#fff'; g.fill(); g.fillStyle = '#16181a'; g.fillRect(58, 44, 12, 34); g.beginPath(); g.arc(64, 91, 7, 0, 7); g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const marcas = [0, 1, 2].map(() => { const g = new THREE.Group(), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tri, depthTest: false, toneMapped: false, fog: false })), a = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 40).rotateX(-Math.PI / 2).translate(0, .06, 0), new THREE.MeshBasicMaterial({ color: '#ff2d1f', transparent: true, depthWrite: false, toneMapped: false })); s.renderOrder = 9; g.add(s, a); g.visible = false; cena.add(g); return g; });
  let sujo = true; const m = M4(), m2 = M4(), q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1), X = new THREE.Vector3(1, 0, 0), Zx = new THREE.Vector3(0, 0, 1), vm = new THREE.Vector3(), c = new THREE.Color(), tmpv = new THREE.Vector3(), q2 = new THREE.Quaternion(), MEIA = new THREE.Quaternion().setFromAxisAngle(UP, Math.PI);
  function sincronizar(w) {
    for (const t in frota) frota[t].n = frota[t].nr = 0; let nr = 0, np = 0, nt = 0; const L = []; for (const k of w.carros) { const a = k.pts[0], b = k.pts[k.pts.length - 1]; L.push({ tipo: k.tipo, cor: k.cor, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, a: Math.atan2(a[1] - b[1], a[0] - b[0]), trava: k.a < -.6 || k.v < .1, s: k.s, acid: k.acid }); if (k.giro) L[L.length - 1].a += k.giro * Math.min(1, (w.t - k.acid) * 6); }
    for (const k of L.concat(estac)) {
      const f = frota[k.tipo], i = f.n; if (i >= f.pint.instanceMatrix.count) continue; f.n++; q.setFromAxisAngle(UP, k.a); m.compose(V(k.x, k.y, .01), q, S); for (const n of partes(f)) f[n].setMatrixAt(i, m);
      f.pint.setColorAt(i, k.tipo === 'taxi' ? c.set('#fff') : k.tipo === 'bus' ? c.set('#fff') : k.tipo === 'van' && k.cor > 3 ? PALETA[0] : PALETA[k.cor]); f.fr.setColorAt(i, k.parado || est.noite < .1 ? c.set(k.tipo === 'bus' ? '#c9ced1' : '#a3abb0').multiplyScalar(1 - .75 * est.noite) : c.set('#fff3dc').multiplyScalar(1 + est.noite * .6)); f.tr.setColorAt(i, k.trava ? c.setRGB(1.5, .08, .04) : est.noite > .4 && !k.parado ? c.setRGB(.6, .03, .02) : c.setRGB(.28, .02, .02));
      if (k.acid) { const on = (w.t * 1.6) % 1 < .55; c.set('#ff9a1a').multiplyScalar(on ? 1.7 : .25); f.fr.setColorAt(i, c); f.tr.setColorAt(i, c); }
      if (k.tipo === 'taxi') taxiT.setMatrixAt(nt++, m); const giro = k.parado ? 1 : -(k.s / f.d.r); if (!f.velha) for (const x of [f.d.pf, f.d.pt]) for (const z of [-1, 1]) { q2.setFromAxisAngle(Zx, giro); if (z < 0) q2.multiply(MEIA); m2.compose(P.set(x, f.d.r, z * f.d.zr), q2, S).premultiply(m); f.rp.setMatrixAt(f.nr, m2); f.rj.setMatrixAt(f.nr++, m2); } else for (const x of [f.d.pf, f.d.pt]) for (const z of [-1, 1]) { q2.setFromAxisAngle(Zx, giro); m2.compose(P.set(x, f.d.r, z * (f.d.w / 2 - .125)), q2, tmpv.set(f.d.r, f.d.r, k.tipo === 'bus' ? .28 : .215)).premultiply(m); roda.setMatrixAt(nr, m2); jante.setMatrixAt(nr, m2); raio.setMatrixAt(nr, m2); discoF.setMatrixAt(nr++, m2); }
      if (!k.parado && est.noite > .05 && np < 90) { m2.compose(P.set(f.L + 3.6, .05, 0), q2.identity(), tmpv.set(8, 1, 4.6)).premultiply(m); poca.setMatrixAt(np++, m2); }
    }
    for (const t in frota) { const f = frota[t]; if (f.rp) for (const x of [f.rp, f.rj]) { x.count = f.nr; x.instanceMatrix.needsUpdate = true; } for (const n of partes(f)) { f[n].count = f.n; f[n].instanceMatrix.needsUpdate = true; if (f[n].instanceColor) f[n].instanceColor.needsUpdate = true; } } for (const [i, n] of [[roda, nr], [jante, nr], [raio, nr], [poca, np], [taxiT, nt], [discoF, nr]]) { i.count = n; i.instanceMatrix.needsUpdate = true; }
    gente.comeca(); const n = Math.min(NP, w.peoes.length); for (let i = 0; i < n; i++) {
      const p = w.peoes[i], r = p._r = p._r === undefined ? p.rumo : p._r + Math.atan2(Math.sin(p.rumo - p._r), Math.cos(p.rumo - p._r)) * .18, rua = p.e === 'atravessa' ? .02 : .14; p._z = p._z === undefined ? rua : p._z + (rua - p._z) * .25; p._m = p._m === undefined ? +p.mexe : p._m + (p.mexe - p._m) * .16; const e = .96 + ((p.cor >> 5) % 9) * .01;
      q.setFromAxisAngle(UP, r + Math.PI / 2); m.compose(V(p.x, p.y, p._z), q, tmpv.setScalar(e)); gente.poe((p._q ??= vez++) * 7 % NG, m, p.f / 4.2, w.t + p.id * 1.7, p._m, e);
    } gente.acaba();
    marcas.forEach((g, i) => { const q = w.choques[i]; g.visible = !!q; if (q) { g.position.copy(V(q.x, q.y, 0)); const e = (w.t - q.t) % 1; g.children[0].scale.set(3.4, 3.4, 1); g.children[0].position.y = 4.6 + Math.sin(w.t * 5) * .25; g.children[1].scale.setScalar(2.5 + e * 4); g.children[1].material.opacity = .9 * (1 - e); } });
    extra.sincronizar?.(w); M.espira.color.set(w.detetor ? '#39e08a' : '#2c2f31'); M.botao.color.set(w.botao ? '#ff5a3c' : '#7a1c14');
  }
  function lcd(L) { // ecrã 16×2 dos peões: azul com letras brancas quando tem luz de fundo
    const k = L ? `${L.luz ? 1 : 0}${L.on ? 1 : 0}${L.l.join('|')}` : '-'; if (k === lcdK) return; lcdK = k; const g = lcdC.getContext('2d');
    const luz = L && L.luz && L.on; g.fillStyle = !L ? '#101412' : luz ? '#2552c9' : '#18233d'; g.fillRect(0, 0, 256, 64);
    for (let y = 0; y < 2; y++) for (let x = 0; x < 16; x++) { g.fillStyle = luz ? '#2b5ddb' : !L ? '#121715' : '#1c2945'; g.fillRect(2 + x * 15.8, 4 + y * 30, 14, 26); }
    if (L && L.on) { g.fillStyle = luz ? '#eef4ff' : '#33446a'; g.font = '700 22px "Overpass Mono", ui-monospace, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let y = 0; y < Math.min(2, L.l.length); y++) for (let x = 0; x < 16; x++) { const c = L.l[y][x]; if (c && c !== ' ') g.fillText(c, 9 + x * 15.8, 18 + y * 30); } }
    lcdT.needsUpdate = true;
  }
  /* chuva: riscos à volta do alvo da câmara e piso molhado */
  const NC = 2600, chuvaG = new THREE.BufferGeometry(), chuvaP = new Float32Array(NC * 6), chuvaV = new Float32Array(NC); for (let i = 0; i < NC; i++) { chuvaV[i] = 9 + Math.random() * 3; const x = (Math.random() - .5) * 60, y = Math.random() * 26, z = (Math.random() - .5) * 60; chuvaP.set([x, y, z, x + .05, y - .55, z + .03], i * 6); }
  chuvaG.setAttribute('position', new THREE.BufferAttribute(chuvaP, 3)); const chuvaL = new THREE.LineSegments(chuvaG, new THREE.LineBasicMaterial({ color: '#c9d6e2', transparent: true, opacity: 0, depthWrite: false, fog: false })); chuvaL.frustumCulled = false; chuvaL.visible = false; cena.add(chuvaL);
  const molhaveis = ['asfalto', 'lajes', 'cubos', 'calcada', 'calcadaEsc', 'tinta', 'granito', 'pedraCinza'].filter(k => M[k]).map(k => [M[k], M[k].roughness, M[k].color.clone()]); let molhado = 0;
  function chuva(v) { if (Math.abs(v - molhado) < .01) return; molhado = v; for (const [m, r0, c0] of molhaveis) { m.roughness = r0 * (1 - .62 * v); m.color.copy(c0).multiplyScalar(1 - .32 * v); } chuvaL.visible = v > .02; chuvaL.material.opacity = .18 + .32 * v; est.chuva = v; luz(est.luz, true); refl = .4; }
  function animar(dt) {
    if (chuvaL.visible) { const t = ctl.target, n = Math.round(NC * Math.min(1, molhado * 1.2)); chuvaG.setDrawRange(0, n * 2); for (let i = 0; i < n; i++) { const k = i * 6; let y = chuvaP[k + 1] - chuvaV[i] * dt; if (y < 0) { y += 26; chuvaP[k] = (Math.random() - .5) * 60; chuvaP[k + 2] = (Math.random() - .5) * 60; } chuvaP[k + 1] = y; chuvaP[k + 3] = chuvaP[k] + .05; chuvaP[k + 4] = y - .55; chuvaP[k + 5] = chuvaP[k + 2] + .03; } chuvaG.attributes.position.needsUpdate = true; chuvaL.position.set(t.x, Math.max(0, t.y - 6), t.z); }
    extra.anima?.(dt, est);
  }
  function luzes(v) { for (const k in v) { const l = lamp[k], x = (l.v += (v[k] - l.v) * .55); l.m.color.copy(l.c).multiplyScalar(.07 + x * 1.35); l.h.opacity = x * (.5 + est.noite * .45); } }

  /* ---------- câmaras ---------- */
  let alvo = null, vista = 'geral'; const ol = new THREE.Vector3(), fx2 = { k: 0 };
  function ver(n, ja) { vista = n; if (n === 'condutor') { alvo = null; ctl.enabled = false; return; } ctl.enabled = true; let [p, t, f] = VISTAS[n]; let e = 1; if (cam.aspect < 1.1 && n === 'geral') e = 1.18; alvo = { p: V(t[0] + (p[0] - t[0]) * e, t[1] + (p[1] - t[1]) * e, p[2] * e), t: V(...t), f, k: ja ? 1 : 0 }; alvoLivre(alvo.t); limitar(alvo.p, alvo.t); usada = usada && false; fr = 1; }
  function camara(dt, w) {
    animar(dt); antes(); if (vista === 'condutor') { if (cam.near !== .2) { cam.near = .2; cam.updateProjectionMatrix(); } const cc = cenario.camCondutor || { de: 'S', para: 'N' }, L = w.carros.filter(k => k.r.de === cc.de); let k = L.find(x => x.id === fx2.id && x.s < x.r.jout + 25); if (!k) { k = L.filter(x => x.s < x.r.stop - 12 && (!cc.para || x.r.para === cc.para)).sort((a, b) => b.s - a.s)[0] || L.filter(x => x.s < x.r.stop - 12)[0]; if (k) { fx2.id = k.id; fx2.k = 0; } } if (k) { const a = k.pts[0], b = k.pts[Math.min(2, k.pts.length - 1)], d = norm(a[0] - b[0], a[1] - b[1]), z = k.tipo === 'bus' ? 2.1 : 1.45; P.copy(V(a[0] + d[0] * .9, a[1] + d[1] * .9, z)); ol.copy(V(a[0] + d[0] * 20, a[1] + d[1] * 20, z + 1.1)); const s = fx2.k ? Math.min(1, dt * 9) : 1; fx2.k = 1; cam.position.lerp(P, s); (fx2.o ??= ol.clone()).lerp(ol, s); cam.lookAt(fx2.o); cam.fov += (58 - cam.fov) * .1; cam.updateProjectionMatrix(); } return; }
    if (alvo) { const k = alvo.k >= 1 ? 1 : 1 - Math.exp(-dt * 4.2); cam.position.lerp(alvo.p, k); ctl.target.lerp(alvo.t, k); cam.fov += (alvo.f - cam.fov) * k; cam.updateProjectionMatrix(); if (cam.position.distanceTo(alvo.p) < .03) { cam.position.copy(alvo.p); ctl.target.copy(alvo.t); alvo = null; } } alvoLivre(ctl.target); ctl.update(); depois();
  }
  ctl.addEventListener('start', () => { alvo = null; visivel(); }); // parte sempre do que se está a ver
  const dentroDe = (x, y, z) => solidos.find(q => z < q.h && x > q.x0 && x < q.x1 && y > q.y0 && y < q.y1 && pontoEm(q.p, x, y)), des = new THREE.Vector3(), seg = new THREE.Vector3(), fim = new THREE.Vector3(), passoP = new THREE.Vector3(), vis = new THREE.Vector3(); let fr = 1, usada = false;
  function limitar(p, alvoP) { // aproxima a câmara do alvo até sair do edifício, ou sobe-a para cima do telhado
    const q = dentroDe(p.x, -p.z, p.y); if (q && q.h - p.y < 5) p.y = q.h + .02;
    const n = 110; fim.copy(p); for (let i = 1; i <= n; i++) { passoP.lerpVectors(alvoP, fim, i / n); const o = dentroDe(passoP.x, -passoP.z, passoP.y); if (o && o.h > fim.y) { const k = (i - 1) / n; p.lerpVectors(alvoP, fim, k); return k; } } return 1;
  }
  function alvoLivre(t) { // o centro da vista fica sempre numa rua ou por cima de um telhado
    const R = Math.hypot(t.x, t.z); if (R > raioAlvo) { t.x *= raioAlvo / R; t.z *= raioAlvo / R; } t.y = Math.max(chao(t.x, -t.z), Math.min(extra.alturaAlvo || 32, t.y));
    const ox = t.x, oz = t.z; for (let v = 0; v < 12; v++) { const q = dentroDe(t.x, -t.z, t.y); if (!q) return; let m = 1e9, bx = 0, by = 0; q.p.forEach((a, i) => { const b = q.p[(i + 1) % q.p.length], ux = b[0] - a[0], uy = b[1] - a[1], k = Math.max(0, Math.min(1, ((t.x - a[0]) * ux + (-t.z - a[1]) * uy) / (ux * ux + uy * uy))), X = a[0] + ux * k, Y = a[1] + uy * k, e = Math.hypot(X - t.x, Y + t.z); if (e < m) { m = e; const l = Math.hypot(ux, uy); bx = X + uy / l * .4; by = Y - ux / l * .4; } }); if (q.h - t.y < 2.5) t.y = q.h + .05; else { t.x = bx; t.z = -by; } }
    t.x = ox; t.z = oz; for (let v = 0; v < 6; v++) { const q = dentroDe(t.x, -t.z, t.y); if (!q) return; t.y = q.h + .05; }
  }
  // aproximar para onde o rato aponta, ou para onde se toca duas vezes
  const rc = new THREE.Raycaster(), nd = new THREE.Vector2(), alc = new THREE.Vector3();
  function ponto(cx, cy) { const b = canvas.getBoundingClientRect(); nd.set((cx - b.left) / b.width * 2 - 1, 1 - (cy - b.top) / b.height * 2); rc.setFromCamera(nd, cam); const o = rc.ray.origin, d = rc.ray.direction; for (let s = .5; s < 190; s += s < 40 ? .5 : 1.5) { alc.copy(d).multiplyScalar(s).add(o); if (alc.y <= 1.2 + chao(alc.x, -alc.z) || dentroDe(alc.x, -alc.z, alc.y)) { if (alc.y > 1.2) alc.addScaledVector(d, -Math.min(s * .5, 1)); alc.y = Math.max(1.2, alc.y); const R = Math.hypot(alc.x, alc.z); if (R > raioAlvo) { alc.x *= raioAlvo / R; alc.z *= raioAlvo / R; } return alc; } } return null; }
  const passoZoom = (h, s) => { if (h) { seg.copy(h).sub(ctl.target).multiplyScalar(1 - s); ctl.target.add(seg); cam.position.add(seg); } };
  canvas.addEventListener('wheel', e => { if (vista === 'condutor' || e.deltaY >= 0) return; alvo = null; const h = ponto(e.clientX, e.clientY); visivel(); passoZoom(h, Math.pow(.95, ctl.zoomSpeed * Math.min(1, Math.abs(e.deltaY) * .01) )); }, { capture: true, passive: true });
  function irPara(h) { if (!h) return; visivel(); const d = new THREE.Vector3().copy(cam.position).sub(h); d.y = 0; d.normalize(); const p = new THREE.Vector3().copy(h).addScaledVector(d, 11); p.y = h.y + 3.4; const t = h.clone(); alvoLivre(t); limitar(p, t); alvo = { p, t, f: cam.fov, k: 0 }; }
  let tq = 0, tx = 0, ty = 0, px0 = 0, py0 = 0; canvas.addEventListener('pointerdown', e => { px0 = e.clientX; py0 = e.clientY; }); canvas.addEventListener('pointerup', e => { if (vista === 'condutor' || Math.hypot(e.clientX - px0, e.clientY - py0) > 8) { tq = 0; return; } const n = e.timeStamp; if (n - tq < 420 && Math.hypot(e.clientX - tx, e.clientY - ty) < 30) { tq = 0; irPara(ponto(e.clientX, e.clientY)); } else { tq = n; tx = e.clientX; ty = e.clientY; } });
  function zoom(s) { if (vista === 'condutor') return; visivel(); const t = ctl.target, d = new THREE.Vector3().copy(cam.position).sub(t), l = Math.max(ctl.minDistance, Math.min(ctl.maxDistance, d.length() * s)); const p = t.clone().add(d.setLength(l)); limitar(p, t); alvo = { p, t: t.clone(), f: cam.fov, k: 0 }; }
  // guarda a posição pedida pelo utilizador e desenha a partir da posição permitida
  function antes() { if (usada) { vis.copy(cam.position); cam.position.copy(des); usada = false; } }
  function visivel() { antes(); if (vis.distanceTo(cam.position) > .01 && fr < .999) cam.position.copy(vis); fr = 1; }
  function depois() { des.copy(cam.position); usada = true; seg.copy(des); const k = limitar(seg, ctl.target); if (k < fr) fr = k; else fr += (k - fr) * .12; if (k === 1 && fr > .995) { fr = 1; cam.position.copy(seg); } else { const s2 = k ? Math.min(k, fr) / k : 1; cam.position.lerpVectors(ctl.target, seg, s2); } { const e = cam.position.distanceTo(ctl.target); if (k < 1 && e < 3) cam.position.y += 3 - e; } { const hc = chao(cam.position.x, -cam.position.z) + 1.1; if (cam.position.y < hc) cam.position.y = hc; } for (let v = 0; v < 5; v++) { const q = dentroDe(cam.position.x, -cam.position.z, cam.position.y); if (!q) break; if (q.h - cam.position.y < 4) cam.position.y = q.h + .05; else cam.position.lerp(ctl.target, .35); if (v === 4) cam.position.y = q.h + .05; } cam.lookAt(ctl.target); const nr = Math.max(.3, Math.min(1, cam.position.y * .06)); if (Math.abs(nr - cam.near) > .02) { cam.near = nr; cam.updateProjectionMatrix(); } }

  /* ---------- qualidade ---------- */
  let comp = null, bloom = null, Wd = 1, Hg = 1, qual = '';
  function setQualidade(n) {
    if (n === qual) return; qual = n; const s = { leve: [1, 2048], normal: [1.5, 4096], alta: [2, 4096] }[n]; renderer.setPixelRatio(n === 'leve' ? 1 : Math.max(n === 'alta' ? 1.5 : 1.25, Math.min(devicePixelRatio || 1, s[0]))); sol.shadow.mapSize.set(s[1], s[1]); sol.shadow.map?.dispose(); sol.shadow.map = null; folhas.castShadow = n !== 'leve'; folhas.count = n === 'leve' ? Math.floor(fol.length * .6) : fol.length;
    comp?.dispose(); comp = null; if (n === 'alta') { const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); comp = new EffectComposer(renderer, rt); comp.addPass(new RenderPass(cena, cam)); refl = .1; /* o GTAOPass saiu do three.js r188: a qualidade alta fica com MSAA e brilho (bloom) à noite */ bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .22, .5, .95); comp.addPass(bloom); comp.addPass(new OutputPass()); } tamanho(Wd, Hg);
  }
  function tamanho(w, h) { Wd = w; Hg = h; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (comp) { comp.setPixelRatio(renderer.getPixelRatio()); comp.setSize(w, h); } }
  let nq = 0; renderer.shadowMap.autoUpdate = false; function desenhar() { if (nq++ % (qual === 'leve' ? 2 : 1) === 0) renderer.shadowMap.needsUpdate = true; if (comp) { bloom.enabled = est.noite > .15; bloom.strength = est.noite * .32; comp.render(); } else renderer.render(cena, cam); antes(); } // entre imagens, a câmara guarda a posição pedida e não a limitada
  function libertar() { // liberta a memória da placa gráfica antes de construir outro cenário
    comp?.dispose(); ctl.dispose(); envR?.dispose(); env?.dispose(); pmrem.dispose(); const vistos = new Set();
    cena.traverse(o => { if (o.geometry && !vistos.has(o.geometry)) { vistos.add(o.geometry); o.geometry.dispose(); } for (const m of [].concat(o.material || [])) if (!vistos.has(m)) { vistos.add(m); for (const v of Object.values(m)) if (v && v.isTexture && !vistos.has(v)) { vistos.add(v); v.dispose(); } m.dispose(); } });
    renderer.dispose(); renderer.forceContextLoss();
  }
  setQualidade(qualidade); luz(1); ver('geral', true);
  return { lcd, chuva, nivel: v => extra.nivel?.(v), dispose: libertar, extra, plantas, obst, quarteiroes: Object.values(Q).map(ccw), pontoEm, zoom, solidos, dentroDe, porCam: p => { usada = false; cam.position.copy(p); des.copy(p); }, limitar, reflexos, renderer, cena, cam, ctl, luz, ver, camara, sincronizar, luzes, setQualidade, tamanho, desenhar, get qualidade() { return qual; }, get vista() { return vista; }, M };
}
