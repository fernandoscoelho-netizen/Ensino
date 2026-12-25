// Pessoas e viaturas reais, em modelos abertos convertidos para um formato compacto (ver CREDITOS.md).
// Pessoas: Microsoft Rocketbox (MIT). Viaturas: OpenX Assets (CC BY 4.0). Autocarro: OmniaBus (CC BY-SA 4.0).
import * as THREE from 'three';
import binC from './carros.bin'; import binP from './pessoas.bin';

export const VIATURAS = {}, PESSOAS = []; const NO = 22; // ossos por pessoa
const abre = async b => { const d = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), n = new DataView(d.buffer).getUint32(0, true); return [JSON.parse(new TextDecoder().decode(d.subarray(4, 4 + n))), d.subarray(4 + n)]; };
const leitor = (d, o) => ({ // colunas guardadas em diferenças; as de 16 bits têm os bytes separados
  o, u16(n) { const r = new Uint16Array(n); let s = 0; for (let i = 0; i < n; i++) r[i] = s = (s + d[this.o + i] + (d[this.o + n + i] << 8)) & 65535; this.o += 2 * n; return r; },
  u8(n) { const r = new Uint8Array(n); let s = 0; for (let i = 0; i < n; i++) r[i] = s = (s + d[this.o + i]) & 255; this.o += n; return r; },
});
const junta3 = (c, f, n, k = 3) => { const r = new Float32Array(n * k); for (let z = 0; z < k; z++) for (let i = 0; i < n; i++) r[i * k + z] = f(c[z][i], z); return r; }, sinal = v => ((v << 24) >> 24) / 127;

let pronto = null;
export const prepararModelos = () => (pronto ??= (async () => {
  const [hc, dc] = await abre(binC); for (const t in hc) {
    const m = hc[t], v = { ...m, g: {} }; for (const p in m.p) {
      const [o, n, ni, a, e] = m.p[p], L = leitor(dc, o), P = [0, 1, 2].map(() => L.u16(n)), N = [0, 1, 2].map(() => L.u8(n)), C = [0, 1, 2].map(() => L.u8(n)), g = new THREE.BufferGeometry(), c = new THREE.Color(), cor = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { c.setRGB(C[0][i] / 255, C[1][i] / 255, C[2][i] / 255, THREE.SRGBColorSpace); cor[i * 3] = c.r; cor[i * 3 + 1] = c.g; cor[i * 3 + 2] = c.b; }
      g.setAttribute('position', new THREE.BufferAttribute(junta3(P, (x, z) => a[z] + x / 65535 * e[z], n), 3)); g.setAttribute('normal', new THREE.BufferAttribute(junta3(N, sinal, n), 3)); if (p === 'ext' || p[0] === 'r' || t === 'bus' && p === 'pint') g.setAttribute('color', new THREE.BufferAttribute(cor, 3)); g.setIndex(new THREE.BufferAttribute(L.u16(ni), 1)); v.g[p] = g;
    } delete v.p; VIATURAS[t] = v;
  }
  const [hp, dp] = await abre(binP); await Promise.all(hp.map(async (m, k) => {
    const n = m.nv, L = leitor(dp, m.o), P = [0, 1, 2].map(() => L.u16(n)), U = [0, 1].map(() => L.u16(n)), N = [0, 1, 2].map(() => L.u8(n)), I = [0, 1, 2, 3].map(() => L.u8(n)), K = [0, 1, 2, 3].map(() => L.u8(n)), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(junta3(P, (x, z) => m.a[z] + x / 65535 * m.e[z], n), 3)); g.setAttribute('normal', new THREE.BufferAttribute(junta3(N, sinal, n), 3)); g.setAttribute('uv', new THREE.BufferAttribute(junta3(U, x => x / 65535, n, 2), 2));
    g.setAttribute('osso', new THREE.BufferAttribute(junta3(I, x => x, n, 4), 4)); g.setAttribute('peso', new THREE.BufferAttribute(junta3(K, x => x / 255, n, 4), 4)); g.setIndex(new THREE.BufferAttribute(L.u16(m.ni), 1));
    const fr = m.an.para[0] + m.an.para[1], M = leitor(dp, m.m), t = new Float32Array(NO * 3 * fr * 4); for (let z = 0; z < NO * 12; z++) { const c = M.u16(fr); for (let f = 0; f < fr; f++) t[(f * NO * 3 + Math.floor(z / 4)) * 4 + z % 4] = ((c[f] << 16) >> 16) / 32767 * m.mk[z]; }
    const mt = new THREE.DataTexture(t, NO * 3, fr, THREE.RGBAFormat, THREE.FloatType); mt.needsUpdate = true;
    const im = await createImageBitmap(new Blob([dp.subarray(m.t[0], m.t[0] + m.t[1])], { type: 'image/webp' }), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), mapa = new THREE.Texture(im); mapa.flipY = false; mapa.colorSpace = THREE.SRGBColorSpace; mapa.anisotropy = 4; mapa.needsUpdate = true;
    PESSOAS[k] = { nome: m.n, g, mt, mapa, an: m.an, alt: m.alt, crianca: /Child/.test(m.n) };
  }));
})());

/* Multidão: uma malha instanciada por modelo, com o esqueleto calculado na placa gráfica.
   Cada instância leva a fase do passo, a fase da espera e a mistura entre as duas. */
const PELE = `attribute vec4 osso; attribute vec4 peso; attribute vec3 fase; uniform sampler2D tOssos; uniform vec4 uAn;
mat4 ossoEm(float b, float f){ int x = int(b + .5) * 3, y = int(f); return transpose(mat4(texelFetch(tOssos, ivec2(x, y), 0), texelFetch(tOssos, ivec2(x + 1, y), 0), texelFetch(tOssos, ivec2(x + 2, y), 0), vec4(0., 0., 0., 1.))); }
mat4 osso2(float b, float ini, float n, float f){ float q = fract(f) * n, i = floor(q); return ossoEm(b, ini + i) * (1. - (q - i)) + ossoEm(b, ini + mod(i + 1., n)) * (q - i); }
mat4 umOsso(float b){ mat4 a = mat4(0.); if (fase.z > .001) a += osso2(b, uAn.x, uAn.y, fase.x) * fase.z; if (fase.z < .999) a += osso2(b, uAn.z, uAn.w, fase.y) * (1. - fase.z); return a; }
mat4 pele(){ mat4 s = umOsso(osso.x) * peso.x; if (peso.y > 0.) s += umOsso(osso.y) * peso.y; if (peso.z > 0.) s += umOsso(osso.z) * peso.z; if (peso.w > 0.) s += umOsso(osso.w) * peso.w; return s; }
`;
export function criarMultidao(cena, max) {
  const G = PESSOAS.map(p => {
    const u = { tOssos: { value: p.mt }, uAn: { value: new THREE.Vector4(p.an.anda[0], p.an.anda[1], p.an.para[0], p.an.para[1]) } }, g = p.g.clone(), f = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3); f.setUsage(THREE.DynamicDrawUsage); g.setAttribute('fase', f);
    const liga = normais => s => { Object.assign(s.uniforms, u); s.vertexShader = PELE + s.vertexShader.replace('#include <begin_vertex>', (normais ? '' : 'mat4 mPele = pele();\n') + 'vec3 transformed = (mPele * vec4(position, 1.)).xyz;'); if (normais) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'mat4 mPele = pele(); vec3 objectNormal = mat3(mPele) * normal;'); };
    const m = new THREE.MeshStandardMaterial({ map: p.mapa, roughness: .82, metalness: 0, alphaTest: .4, side: THREE.DoubleSide }); m.onBeforeCompile = liga(true); m.customProgramCacheKey = () => 'pessoa';
    const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: p.mapa, alphaTest: .4, side: THREE.DoubleSide }); d.onBeforeCompile = liga(false); d.customProgramCacheKey = () => 'pessoaSombra';
    const i = new THREE.InstancedMesh(g, m, max); i.customDepthMaterial = d; i.count = 0; i.castShadow = i.receiveShadow = true; i.frustumCulled = false; i.instanceMatrix.setUsage(THREE.DynamicDrawUsage); cena.add(i); return { p, i, f, n: 0 };
  });
  return {
    malhas: G.map(g => g.i), comeca() { for (const g of G) g.n = 0; },
    // k: modelo; mat: posição; dist: metros já andados; t: segundos; anda: 0 parado … 1 a andar
    poe(k, mat, dist, t, anda, esc = 1) { let g = G[k % G.length]; for (let v = 1; g.n >= max && v < G.length; v++) g = G[(k + v) % G.length]; const a = g.p.an; if (g.n >= max) return; g.i.setMatrixAt(g.n, mat); g.f.setXYZ(g.n, dist / (a.anda[3] * esc), t / a.para[2] + k * .37, anda); g.n++; },
    acaba() { for (const g of G) { g.i.count = g.n; g.i.instanceMatrix.needsUpdate = true; g.f.needsUpdate = true; } },
  };
}
