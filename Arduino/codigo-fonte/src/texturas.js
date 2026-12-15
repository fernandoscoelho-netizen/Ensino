import * as THREE from 'three';
// Texturas geradas por código: nada é descarregado.
let S = 11; export const rnd = () => { S = (Math.imul(S, 1664525) + 1013904223) >>> 0; return S / 4294967296; };
export const entre = (a, b) => a + rnd() * (b - a);
const cv = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };
function grao(g, w, h, f) { const d = g.getImageData(0, 0, w, h), a = d.data; for (let i = 0; i < a.length; i += 4) { const n = (rnd() - .5) * f; a[i] += n; a[i + 1] += n; a[i + 2] += n; } g.putImageData(d, 0, 0); }
function normal(c, k) {
  const w = c.width, h = c.height, s = c.getContext('2d').getImageData(0, 0, w, h).data, [o, g] = cv(w, h), d = g.createImageData(w, h); const H = (x, y) => s[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (H(x - 1, y) - H(x + 1, y)) * k, dy = (H(x, y + 1) - H(x, y - 1)) * k, l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4; d.data[i] = (dx / l * .5 + .5) * 255; d.data[i + 1] = (dy / l * .5 + .5) * 255; d.data[i + 2] = (1 / l * .5 + .5) * 255; d.data[i + 3] = 255; }
  g.putImageData(d, 0, 0); return o;
}
const tex = (c, m, cor = true) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / m, 1 / m); t.anisotropy = 8; if (cor) t.colorSpace = THREE.SRGBColorSpace; return t; };
const gris = v => `rgb(${v},${v},${v})`;
// Desenha blocos com junta, com variação de tom; devolve mapas de cor e relevo
function blocos({ px = 512, m, nx, ny, junta, cor, varia, jit = 0, amarra = .5, rel = 2.2, raio = 3, grain = 16 }) {
  const [c, g] = cv(px), [b, q] = cv(px); g.fillStyle = junta; g.fillRect(0, 0, px, px); q.fillStyle = '#222'; q.fillRect(0, 0, px, px); const w = px / nx, h = px / ny;
  for (let y = 0; y < ny; y++) for (let x = -1; x <= nx; x++) {
    const r = ((x + nx) % nx) * 31 + y * 17, s = n => { const v = Math.sin(r * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); };
    const ox = (y % 2) * amarra * w, gap = Math.max(1.4, w * .045), X = x * w + ox + gap + (s(1) - .5) * jit * w, Y = y * h + gap + (s(2) - .5) * jit * h, W = w - gap * 2 + (s(3) - .5) * jit * w, H = h - gap * 2 + (s(4) - .5) * jit * h, v = (s(5) - .5) * varia;
    g.fillStyle = `rgb(${cor.map((k, i) => Math.round(k + v + (s(6 + i) - .5) * varia * .18)).join()})`; g.beginPath(); g.roundRect(X, Y, W, H, raio); g.fill();
    const L = q.createRadialGradient(X + W / 2, Y + H / 2, 1, X + W / 2, Y + H / 2, Math.max(W, H) * .62); const t = 175 + s(9) * 45; L.addColorStop(0, gris(t + 20)); L.addColorStop(.7, gris(t)); L.addColorStop(1, gris(t - 60)); q.fillStyle = L; q.beginPath(); q.roundRect(X, Y, W, H, raio); q.fill();
  }
  grao(g, px, px, grain); grao(q, px, px, 16); return { map: tex(c, m), normalMap: tex(normal(b, rel), m, false) };
}
function azulejo(tipo) {
  const n = 4, t = 64, [c, g] = cv(n * t); const P = [['#e9eef2', '#2b55a5', '#7d9fd4'], ['#eef0e6', '#2f7d5b', '#d9b443'], ['#f1ecd9', '#b98a2c', '#3c66a8'], ['#e7ecf0', '#4a6fa8', '#33518a'], ['#f0ece4', '#8c3b34', '#c98b4a'], ['#7fb596', '#5e9c7c', '#a9d0b8']][tipo];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    g.save(); g.translate(x * t + t / 2, y * t + t / 2); g.fillStyle = P[0]; g.fillRect(-t / 2, -t / 2, t, t);
    if (tipo === 0) { g.fillStyle = P[1]; for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(15, -8, 27, 0); g.quadraticCurveTo(15, 8, 0, 0); g.fill(); g.beginPath(); g.arc(t / 2, t / 2, 13, 0, 7); g.fill(); } g.fillStyle = P[2]; g.beginPath(); g.arc(0, 0, 6, 0, 7); g.fill(); } else if (tipo === 1) { g.strokeStyle = P[1]; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 21, 0, 7); g.stroke(); g.fillStyle = P[2]; g.rotate(Math.PI / 4); g.fillRect(-9, -9, 18, 18); g.rotate(-Math.PI / 4); g.fillStyle = P[1]; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); g.arc(a * t / 2, b * t / 2, 10, 0, 7); g.fill(); } } else if (tipo === 2) { g.fillStyle = P[1]; g.beginPath(); g.moveTo(0, -t / 2); g.lineTo(t / 2, 0); g.lineTo(0, t / 2); g.lineTo(-t / 2, 0); g.fill(); g.fillStyle = P[0]; g.beginPath(); g.arc(0, 0, 15, 0, 7); g.fill(); g.fillStyle = P[2]; g.beginPath(); g.arc(0, 0, 8, 0, 7); g.fill(); } else if (tipo === 3) { g.fillStyle = (x + y) % 2 ? P[1] : P[2]; g.fillRect(-t / 2, -t / 2, t, t); g.strokeStyle = P[0]; g.lineWidth = 4; g.strokeRect(-18, -18, 36, 36); } else if (tipo === 5) { const Z = g.createRadialGradient(-8, -8, 2, 0, 0, 44); Z.addColorStop(0, P[2]); Z.addColorStop(.5, P[0]); Z.addColorStop(1, P[1]); g.fillStyle = Z; g.fillRect(-t / 2, -t / 2, t, t); g.strokeStyle = P[1]; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -24); g.lineTo(24, 0); g.lineTo(0, 24); g.lineTo(-24, 0); g.closePath(); g.stroke(); } else { g.fillStyle = P[1]; g.fillRect(-t / 2, -6, t, 12); g.fillRect(-6, -t / 2, 12, t); g.fillStyle = P[2]; g.beginPath(); g.arc(0, 0, 14, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(70,70,60,.4)'; g.lineWidth = 1.5; g.strokeRect(-t / 2, -t / 2, t, t); g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},${rnd() * .07})`; g.fillRect(-t / 2, -t / 2, t, t); g.restore();
  }
  return tex(c, .72);
}
function telha() {
  const [c, g] = cv(512), [b, q] = cv(512), n = 12, w = 512 / n, l = 8, h = 512 / l;
  for (let x = 0; x < n; x++) for (let y = 0; y < l; y++) { const v = entre(-26, 22), G = g.createLinearGradient(x * w, 0, x * w + w, 0); const k = (a, e) => `rgb(${a + v + e},${a * .55 + v * .7 + e},${a * .37 + v * .6 + e})`; G.addColorStop(0, k(88, 0)); G.addColorStop(.3, k(184, 4)); G.addColorStop(.55, k(192, 10)); G.addColorStop(1, k(98, 0)); g.fillStyle = G; g.fillRect(x * w, y * h, w + 1, h + 1); g.fillStyle = 'rgba(40,14,6,.5)'; g.fillRect(x * w, y * h, w, 5); const H = q.createLinearGradient(x * w, 0, x * w + w, 0); H.addColorStop(0, '#111'); H.addColorStop(.45, '#eee'); H.addColorStop(1, '#111'); q.fillStyle = H; q.fillRect(x * w, y * h, w + 1, h + 1); q.fillStyle = 'rgba(0,0,0,.7)'; q.fillRect(x * w, y * h, w, 4); }
  g.globalAlpha = .16; for (let i = 0; i < 26; i++) { g.fillStyle = rnd() < .5 ? '#2c2a20' : '#d9b79a'; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, entre(8, 50), entre(6, 26), 0, 0, 7); g.fill(); } g.globalAlpha = 1; grao(g, 512, 512, 20);
  return { map: tex(c, 2.6), normalMap: tex(normal(b, 2.5), 2.6, false) };
}
function folhas() {
  const [c, g] = cv(128); for (let i = 0; i < 46; i++) { const a = rnd() * 6.3, r = Math.sqrt(rnd()) * 50, x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r, k = entre(.65, 1.25); g.save(); g.translate(x, y); g.rotate(rnd() * 6); g.fillStyle = `rgb(${70 * k},${104 * k},${42 * k})`; g.beginPath(); g.ellipse(0, 0, entre(6, 10), entre(3.5, 6), 0, 0, 7); g.fill(); g.restore(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function halo() { const [c, g] = cv(128), G = g.createRadialGradient(64, 64, 0, 64, 64, 64); G.addColorStop(0, 'rgba(255,255,255,1)'); G.addColorStop(.25, 'rgba(255,255,255,.42)'); G.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = G; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
export function boneco(anda) { // pictograma próprio
  const [c, g] = cv(128); g.fillStyle = '#000'; g.fillRect(0, 0, 128, 128); g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.arc(64, 22, 11, 0, 7); g.fill(); g.lineWidth = 17; const L = (...p) => { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  if (anda) { L(64, 46, 62, 72); g.lineWidth = 11; L(62, 72, 80, 92, 86, 114); L(62, 72, 50, 94, 34, 112); L(64, 46, 84, 60, 92, 74); L(64, 46, 44, 58, 38, 74); } else { L(64, 46, 64, 74); g.lineWidth = 11; L(58, 74, 56, 114); L(70, 74, 72, 114); L(56, 44, 46, 76); L(72, 44, 82, 76); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function letreiro(txt, fundo, cor) { const [c, g] = cv(512, 80); g.fillStyle = fundo; g.fillRect(0, 0, 512, 80); g.fillStyle = cor; g.font = '700 46px Overpass, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 256, 43); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
function longe() { // janelas para os edifícios de fundo
  const [c, g] = cv(384, 256); g.fillStyle = '#e9e3d8'; g.fillRect(0, 0, 384, 256); grao(g, 384, 256, 12);
  for (let y = 0; y < 2; y++) { g.fillStyle = 'rgba(120,110,95,.35)'; g.fillRect(0, y * 128 + 124, 384, 4); for (let x = 0; x < 3; x++) { const X = x * 128 + 34, Y = y * 128 + 22; g.fillStyle = '#b9b0a0'; g.fillRect(X - 8, Y - 8, 76, 100); g.fillStyle = 'rgba(60,55,45,.45)'; g.fillRect(X - 10, Y + 92, 80, 5); g.fillStyle = '#f5f3ec'; g.fillRect(X, Y, 60, 88); g.fillStyle = (x + y) % 3 ? '#333e46' : '#55626a'; g.fillRect(X + 5, Y + 5, 22, 36); g.fillRect(X + 33, Y + 5, 22, 36); g.fillRect(X + 5, Y + 46, 22, 37); g.fillRect(X + 33, Y + 46, 22, 37); if ((x * 2 + y) % 3 === 1) { g.fillStyle = '#d9d4c6'; g.fillRect(X + 5, Y + 5, 50, 26); } } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function materiais() {
  const M = {}; const std = (n, o) => (M[n] = new THREE.MeshStandardMaterial({ roughness: .9, ...Object.fromEntries(Object.entries(o).filter(e => e[1] !== undefined)) }));
  std('cubos', { ...blocos({ m: 2.2, nx: 18, ny: 20, junta: '#4f4b45', cor: [128, 125, 119], varia: 46, jit: .16, rel: 2.4, raio: 5 }), roughness: .82 });
  std('lajes', { ...blocos({ m: 3, nx: 5, ny: 7, junta: '#8d8779', cor: [186, 180, 168], varia: 22, jit: .02, rel: 1.2, raio: 1, grain: 20 }), roughness: .92 });
  std('asfalto', { ...blocos({ m: 2, nx: 60, ny: 60, junta: '#3e3f41', cor: [82, 83, 85], varia: 44, jit: .7, rel: 1, raio: 3, grain: 22 }), roughness: .93 });
  std('granito', { ...blocos({ m: 2.8, nx: 3, ny: 5, junta: '#a2957c', cor: [198, 180, 147], varia: 14, jit: 0, rel: 1, raio: 1, grain: 22 }) });
  std('pedra', { map: blocos({ px: 256, m: 3, nx: 1, ny: 1, junta: '#b5aa92', cor: [188, 177, 155], varia: 0, rel: 0, grain: 24 }).map });
  std('granitoCinza', { ...blocos({ m: 3.2, nx: 3, ny: 5, junta: '#8f8c84', cor: [172, 168, 158], varia: 12, jit: 0, rel: .9, raio: 1, grain: 30 }) }); std('bolhao', { ...blocos({ m: 4, nx: 3, ny: 7, junta: '#a48a68', cor: [191, 163, 126], varia: 8, jit: 0, rel: .7, raio: 1, grain: 14 }) }); std('pedraB', { map: blocos({ px: 256, m: 3, nx: 1, ny: 1, junta: '#b99b74', cor: [198, 171, 134], varia: 0, rel: 0, grain: 16 }).map }); std('calcada', { ...blocos({ m: 1.5, nx: 18, ny: 18, junta: '#8b8474', cor: [196, 188, 170], varia: 34, jit: .2, rel: 1.8, raio: 3 }), roughness: .8 }); std('calcadaEsc', { ...blocos({ m: 1.5, nx: 18, ny: 18, junta: '#3a3a38', cor: [62, 63, 64], varia: 26, jit: .2, rel: 1.8, raio: 3 }), roughness: .8 }); std('basalto', { color: '#2b2c2d', roughness: .35 }); std('estore', { color: '#8e2a20', roughness: .7 }); std('caixilhoVerm', { color: '#8a2f22', roughness: .5 }); std('caixilhoVerde', { color: '#2e5a46', roughness: .5 }); std('cobre', { color: '#7a6b58', roughness: .6, metalness: .3 });
  std('pedraCinza', { map: blocos({ px: 256, m: 3, nx: 1, ny: 1, junta: '#aba69b', cor: [174, 169, 158], varia: 0, rel: 0, grain: 30 }).map });
  const gesso = blocos({ px: 256, m: 5, nx: 1, ny: 1, junta: '#f2efe9', cor: [244, 241, 235], varia: 0, rel: 0, grain: 9 }).map;
  for (const [n, c] of Object.entries({ branco: '#dfdcd4', creme: '#d6ccb6', ocre: '#e0b878', rosa: '#d9a08c', verdeagua: '#a9bfae', bege: '#d8ccb6', azul: '#9db3c6' })) std('reboco_' + n, { map: gesso, color: c });
  for (let i = 0; i < 6; i++) std('azulejo_' + i, { map: azulejo(i), roughness: .32, envMapIntensity: .8 });
  std('telha', { ...telha(), roughness: .88 });
  std('ardosia', { ...blocos({ m: 2.4, nx: 8, ny: 12, junta: '#333b45', cor: [92, 103, 116], varia: 22, jit: .01, rel: 1.3, raio: 1 }), roughness: .55, metalness: .1 });
  std('zinco', { color: '#b9bec0', roughness: .5, metalness: .55 }); std('laje_topo', { ...blocos({ m: 3, nx: 5, ny: 5, junta: '#6f6a62', cor: [150, 145, 135], varia: 20, jit: 0, amarra: 0, rel: 1, raio: 1, grain: 26 }) }); std('zincoR', { ...blocos({ m: 3, nx: 6, ny: 1, junta: '#7d858a', cor: [178, 185, 188], varia: 8, jit: 0, amarra: 0, rel: 2, raio: 1, grain: 8 }), roughness: .45, metalness: .4 }); std('verde', { color: '#5d6b3c', roughness: 1 }); std('fr1', { color: '#c9542c' }); std('fr2', { color: '#6f9a3b' }); std('fr3', { color: '#d9ab2e' }); std('flor', { color: '#b8476a' });
  std('ferro', { color: '#23282b', roughness: .55, metalness: .5 }); std('caixilho', { color: '#f1efe8', roughness: .55 }); std('caixilhoEsc', { color: '#34403c', roughness: .5, metalness: .2 });
  std('vidro', { color: '#12181c', roughness: .06, metalness: .1, envMapIntensity: 1.3, emissive: '#000' }); std('vidroLuz', { color: '#4b5358', roughness: .1, metalness: .2, emissive: '#ffc37a', emissiveIntensity: 0 }); std('montra', { color: '#101416', roughness: .08, metalness: .1, emissive: '#000' });
  std('tronco', { color: '#6b5a49', roughness: 1 }); std('terra', { color: '#5f4c39', roughness: 1 }); std('madeira', { color: '#8a5f3b' }); std('tinta', { color: '#eceae2', roughness: .8, polygonOffset: true, polygonOffsetFactor: -2, transparent: true, opacity: .86 }); std('tatil', { color: '#a5574a', roughness: .95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  std('lona', { color: '#f3efe4', side: THREE.DoubleSide }); std('amareloPorto', { color: '#e9b818', roughness: .5 }); std('toldo', { color: '#fff', side: THREE.DoubleSide });
  M.folhas = new THREE.MeshStandardMaterial({ map: folhas(), alphaTest: .45, alphaToCoverage: true, side: THREE.DoubleSide, roughness: .85, color: '#e6efd2' });
  M.folhas.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
    { vec3 cf=(modelViewMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz; if(length(cf)<7.+6.*fract(sin(dot(instanceMatrix[3].xyz,vec3(12.98,78.23,37.7)))*4375.85)) gl_Position=vec4(2.,2.,2.,1.); }`); }; // as folhas coladas à câmara desaparecem
  M.longe = new THREE.MeshStandardMaterial({ map: longe(), roughness: .9 }); M.halo = halo();
  const RUIDO = '#include <common>\nvarying vec3 vMundo;varying vec3 vNm;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}';
  const sombrear = (k, mapa, extra) => { const m = M[k]; m.onBeforeCompile = s => {
    Object.assign(s.uniforms, M.U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMundo;varying vec3 vNm;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\nvNm=mat3(instanceMatrix)*normal;\n#else\nvNm=normal;\n#endif\n#ifdef USE_INSTANCING\nvMundo=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;\n#else\nvMundo=(modelMatrix*vec4(position,1.)).xyz;\n#endif');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', RUIDO + '\nuniform float uNoite;uniform float uDia;').replace('#include <map_fragment>', '#include <map_fragment>\n' + mapa); if (extra) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + extra);
  }; m.customProgramCacheKey = () => k.split('_')[0] + (extra ? 'i' : 'm') + mapa.length + (extra || '').length; };
  M.U = { uNoite: { value: 0 }, uDia: { value: 1 } };
  for (const k of ['asfalto', 'calcadaEsc']) Object.assign(M[k], { polygonOffset: true, polygonOffsetFactor: -1.5, polygonOffsetUnits: -2 }); M.tinta.polygonOffsetFactor = -3; M.tinta.polygonOffsetUnits = -4;
  for (const k of ['cubos', 'lajes', 'calcada', 'calcadaEsc', 'asfalto']) { M[k].normalScale.set(.55, .55); M[k].envMapIntensity = .6; }
  // chão: manchas largas e rodados mais escuros
  for (const k of ['cubos', 'lajes', 'asfalto', 'calcada', 'calcadaEsc']) sombrear(k, 'float mn=ns(vMundo.xz*.22)*.5+ns(vMundo.xz*.9)*.3+ns(vMundo.xz*3.1)*.2;diffuseColor.rgb*=mix(.7,1.16,mn);float ol=smoothstep(.74,.86,ns(vMundo.xz*1.7+9.));diffuseColor.rgb*=1.-ol*.22;');
  // fachadas: escorrências, humidade junto ao chão e desgaste
  const SUJ = 'float hz=vMundo.x*.83+vMundo.z*.56;float esc=ns(vec2(hz*2.6,vMundo.y*.16));esc=smoothstep(.52,.9,esc);float bx=smoothstep(1.5,.1,vMundo.y+ns(vec2(hz*1.3,3.))*.8);float ml=ns(vec2(hz*.35,vMundo.y*.35));diffuseColor.rgb*=1.-esc*.15-bx*.24;diffuseColor.rgb*=mix(.9,1.06,ml);';
  for (const k of Object.keys(M)) if (/^(reboco|azulejo|granito|pedra|bolhao)/.test(k)) sombrear(k, SUJ);
  for (const k of ['telha', 'ardosia', 'zinco', 'zincoR', 'laje_topo', 'verde']) sombrear(k, 'float mt=ns(vMundo.xz*.5)*.6+ns(vMundo.xz*2.)*.4;diffuseColor.rgb*=mix(.68,1.15,mt);');
  // vidros: divisão em perspetiva por trás do vidro, acesa ou não
  const INT = (w, h, d, lig, loja) => `vec3 Nw=normalize(vNm);vec3 Vw=normalize(vMundo-cameraPosition);if(dot(Nw,Vw)>0.)Nw=-Nw;vec3 Tw=normalize(cross(vec3(0,1,0),Nw));vec2 pp=vec2(dot(vMundo,Tw),vMundo.y${loja ? '' : '-.4'});vec2 tam=vec2(${w},${h});vec2 cel=floor(pp/tam);vec2 q=fract(pp/tam)*tam;float hh=hs(cel+floor(Nw.xz*7.+.013));vec3 dr=vec3(dot(Vw,Tw),Vw.y,max(.05,-dot(Vw,Nw)));float tx=dr.x>0.?(tam.x-q.x)/dr.x:-q.x/min(dr.x,-1e-4);float ty=dr.y>0.?(tam.y-q.y)/dr.y:-q.y/min(dr.y,-1e-4);float tz=${d}/dr.z;float tt=min(tx,min(ty,tz));vec3 hp=vec3(q,0.)+dr*tt;vec3 par=mix(vec3(.62,.56,.46),vec3(.5,.55,.58),hs(cel+3.));vec3 ci=par;${loja ? `if(tt==tz){float py=hp.y*2.3;float pr=smoothstep(.06,.12,fract(py));ci=mix(vec3(.34,.28,.21),mix(mix(vec3(.58,.48,.36),vec3(.5,.34,.26),ns(hp.xy*vec2(3.1,2.3)+cel*9.)),vec3(.4,.46,.45),ns(hp.xy*vec2(6.,2.3)+cel*5.)),pr*.8);if(hp.y>2.7)ci=par*.9;}` : `if(tt==tz){float qd=step(.9,hp.x)*step(hp.x,1.8)*step(1.3,hp.y)*step(hp.y,2.1);ci=mix(par,vec3(.22,.26,.3),qd);}`}else if(tt==ty)ci=dr.y>0.?vec3(.82,.8,.75):vec3(.34,.22,.14);else ci=par*.78;ci*=mix(1.,.45,clamp(hp.z/${d},0.,1.));float lg=step(hh,${lig});vec3 lz=mix(vec3(1.,.74,.45),vec3(1.,.9,.74),hs(cel+5.));float fr=1.-pow(1.-abs(dot(Vw,Nw)),4.)*.8;totalEmissiveRadiance+=ci*fr*(uDia*${loja ? '.34' : '.13'}+uNoite*lg*lz*${loja ? '1.15' : '.95'});`;
  for (const [k, e] of [['vidro', INT('3.1', '3.3', '4.', '.3', 0)], ['montra', INT('3.6', '3.8', '4.5', '.85', 1)]]) sombrear(k, '', e);
  return M;
}
