// Trânsito e peões de um cruzamento (metros; x = este, y = norte).
// A geometria de cada cenário (braços, faixas, rotas e passeios) vem de um objeto "geo";
// o Bolhão é o cenário por omissão. A do Bolhão foi obtida do OpenStreetMap, com larguras simplificadas.
export const U = (x, y) => { const l = Math.hypot(x, y); return [x / l, y / l]; };
export const TIPOS = { mini: { l: 2.7, w: 1.56 }, citadino: { l: 3.84, w: 1.7 }, hatch: { l: 4.33, w: 1.76 }, cross: { l: 4.31, w: 1.82 }, sedan: { l: 4.61, w: 1.78 }, eletrico: { l: 4.69, w: 1.85 }, carrinha: { l: 4.68, w: 1.86 }, suv: { l: 4.33, w: 1.82 }, suv2: { l: 4.53, w: 1.85 }, van: { l: 5, w: 2.07 }, bus: { l: 12.1, w: 2.55 }, taxi: { l: 4.61, w: 1.78 } };
const FREQ = { mini: .7, citadino: 2.4, hatch: 2.6, cross: 1.3, sedan: 1.3, eletrico: 1.1, carrinha: 1.9, suv: 1.7, suv2: 1.5, van: 1.7, taxi: 1.2 }; // frequência de cada viatura
const R = { s: 7 }; const rnd = () => { R.s = (Math.imul(R.s, 1664525) + 1013904223) >>> 0; return R.s / 4294967296; };
const pick = (a, w) => { let t = rnd() * w.reduce((x, y) => x + y, 0); for (let i = 0; i < a.length; i++) if ((t -= w[i]) <= 0) return a[i]; return a[0]; };
export function onPath(r, s, out = [0, 0, 0, 0]) {
  s = Math.max(0, Math.min(r.len - .01, s)); let i = Math.min(r.L.length - 2, r._h || 0);
  let lo = 0, hi = r.L.length - 1; while (hi - lo > 1) { i = (lo + hi) >> 1; if (r.L[i] <= s) lo = i; else hi = i; } i = lo;
  const t = (s - r.L[i]) / (r.L[i + 1] - r.L[i]), a = r.P[i], b = r.P[i + 1];
  out[0] = a[0] + (b[0] - a[0]) * t; out[1] = a[1] + (b[1] - a[1]) * t; const l = r.L[i + 1] - r.L[i]; out[2] = (b[0] - a[0]) / l; out[3] = (b[1] - a[1]) / l; return out;
}

/* Prepara um cenário: direções, rotas em curva, cantos e pontos de espera dos peões */
export function prepararGeo(G) {
  const { ARM, CANTO } = G, FAR = G.FAR ?? 118;
  for (const a of Object.values(ARM)) a.n = [a.d[1], -a.d[0]]; // direita de quem sai do cruzamento
  // uma rua pode ter um eixo em curva ("via": pontos medidos no mapa); perto do cruzamento é sempre reta
  for (const A of Object.values(ARM)) if (A.via) {
    const V = [[0, 0], ...A.via], n = V.length, C = []; const q = i => (i < 0 ? [-A.d[0] * 10, -A.d[1] * 10] : i >= n ? [2 * V[n - 1][0] - V[n - 2][0], 2 * V[n - 1][1] - V[n - 2][1]] : V[i]);
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < 24; k++) { const t = k / 24, a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2); C.push(i === 0 ? [b[0] + (c[0] - b[0]) * t, b[1] + (c[1] - b[1]) * t] : [0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); }
    C.push(V[n - 1]); const E = [[0, 0]]; let ac = 0; for (let i = 1; i < C.length; i++) { const l = Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]); while (E.length <= ac + l) { const t = (E.length - ac) / l; E.push([C[i - 1][0] + (C[i][0] - C[i - 1][0]) * t, C[i - 1][1] + (C[i][1] - C[i - 1][1]) * t]); } ac += l; }
    A.eixo = E; A.reta = Math.hypot(...A.via[0]) - 1; A.comp = E.length - 1; A.dir = E.map((_, i) => { const a = E[Math.max(0, i - 1)], b = E[Math.min(E.length - 1, i + 1)]; return U(b[0] - a[0], b[1] - a[1]); });
  }
  const dir = G.dir = (a, s) => { const A = ARM[a]; if (!A.eixo || s <= A.reta) return { d: A.d, n: A.n }; const i = Math.min(A.comp - 1, Math.floor(s)), t = Math.min(1, s - i), e = A.dir[i], f = A.dir[i + 1], d = U(e[0] + (f[0] - e[0]) * t, e[1] + (f[1] - e[1]) * t); return { d, n: [d[1], -d[0]] }; };
  const pt = G.pt = (a, s, o) => { const A = ARM[a]; if (!A.eixo || s <= A.reta) return [A.d[0] * s + A.n[0] * o, A.d[1] * s + A.n[1] * o]; const { d, n } = dir(a, s), i = Math.min(A.comp - 1, Math.floor(s)), t = Math.min(1, s - i), e = A.eixo[i], f = A.eixo[i + 1], x = Math.max(0, s - A.comp); return [e[0] + (f[0] - e[0]) * t + d[0] * x + n[0] * o, e[1] + (f[1] - e[1]) * t + d[1] * x + n[1] * o]; };
  // o inverso: distância ao cruzamento e afastamento do eixo de um ponto qualquer
  G.inv = (a, x, y) => { const A = ARM[a], s0 = x * A.d[0] + y * A.d[1]; if (!A.eixo || s0 <= A.reta - 2) return [s0, x * A.n[0] + y * A.n[1]]; let m = 1e9, k = 0; for (let i = 0; i <= A.comp; i++) { const u = A.eixo[i][0] - x, v = A.eixo[i][1] - y, q = u * u + v * v; if (q < m) { m = q; k = i; } } const d = A.dir[k], u = x - A.eixo[k][0], v = y - A.eixo[k][1]; return [k + u * d[0] + v * d[1], u * d[1] - v * d[0]]; };
  for (const r of G.ROTAS) {
    const P = []; const add = p => P.push(p), j0 = r.j0 ?? 9;
    for (let s = FAR; s > j0 + .5; s -= 4) add(pt(r.de, s, r.i));
    const a = pt(r.de, j0, r.i), b = pt(r.para, j0, r.o), da = ARM[r.de].d, db = ARM[r.para].d, k = Math.hypot(a[0] - b[0], a[1] - b[1]) * .42;
    for (let i = 0; i <= 18; i++) { const t = i / 18, u = 1 - t; add([0, 1].map(q => u * u * u * a[q] + 3 * u * u * t * (a[q] - da[q] * k) + 3 * u * t * t * (b[q] - db[q] * k) + t * t * t * b[q])); }
    for (let s = j0 + 3; s < FAR; s += 4) add(pt(r.para, s, r.o));
    r.P = P; r.L = [0]; const iIn = Math.floor((FAR - j0 - .5 - 1e-9) / 4) + 1; for (let i = 1; i < P.length; i++) r.L.push(r.L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    r.len = r.L[r.L.length - 1]; r.stop = FAR - ARM[r.de].stop; r.jin = FAR - j0; r.jout = r.len - (FAR - j0) + 0; r.cede2 = r.jin + 5.5; r.cwOut = ARM[r.para].cw == null ? -1e9 : r.len - (FAR - 2 - ARM[r.para].cw);
    r.reto = da[0] * db[0] + da[1] * db[1] < -.85; r.sOut = s => r.len - (FAR - s); // posição na rota de um ponto do braço de saída
    if (G.exato) { r.jin = r.L[iIn]; r.jout = r.L[iIn + 18]; r.stop = r.jin - (ARM[r.de].stop - j0); r.cede2 = r.jin + 5.5; r.sOut = s => r.jout + s - j0; if (ARM[r.para].cw != null) r.cwOut = r.jout + ARM[r.para].cw - j0; } // ruas em curva: medidas feitas sobre a própria rota
  }
  G.ladoK = (a, l) => (l > 0 ? ARM[a].kp : ARM[a].kn);
  G.cantoDe = (a, l) => Object.keys(CANTO).find(c => CANTO[c].some(x => x[0] === a && x[1] === l));
  G.espera = (a, l, j = 0) => pt(a, ARM[a].cw + j, G.ladoK(a, l) + l * (.9 + Math.abs(j) * .25));
  // pontos ao longo do passeio entre duas distâncias; numa rua em curva acompanha a curva
  G.trilho = (a, s0, s1, k) => { if (!ARM[a].eixo) return [pt(a, s1, k)]; const n = Math.max(1, Math.ceil(Math.abs(s1 - s0) / 5)); return Array.from({ length: n }, (_, i) => pt(a, s0 + (s1 - s0) * (i + 1) / n, k)); };
  // percurso até ao fim do passeio; se a rua entra num túnel, o peão segue pelo passeio do túnel
  const TP = G.tunelPeoes || {};
  G.fimPasseio = (a, l, k, cais) => { if (cais) return [...G.trilho(a, 19, cais.s, k), ...[...cais.via].reverse()]; const t = TP[a]; return t ? [...G.trilho(a, 19, t.s0, k), G.pt(a, t.s1, l * t.o), G.pt(a, t.fim, l * t.o)] : G.trilho(a, 19, 95, k); };
  G.noPasseio = (a, l, k, s) => { const t = TP[a]; return !t || s <= t.s0 ? k : s >= t.s1 ? l * t.o : k + (l * t.o - k) * (s - t.s0) / (t.s1 - t.s0); };
  G.faixa = (a, l, u) => { const f = G.FAIXA[a + l]; return l * (f[0] + (f[1] - f[0]) * u); };
  G.VOLTA = {}; for (const c in CANTO) { const [[a, la], [b, lb]] = CANTO[c], p = pt(a, 0, G.ladoK(a, la)), q = pt(b, 0, G.ladoK(b, lb)), d = ARM[a].d, e = ARM[b].d, D = d[0] * e[1] - d[1] * e[0], t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / D, m = U(d[0] + e[0], d[1] + e[1]); G.VOLTA[c] = [p[0] + d[0] * t + m[0] * G.voltaDist[c], p[1] + d[1] * t + m[1] * G.voltaDist[c]]; }
  G.entradas = [...new Set(G.ROTAS.map(r => r.de))];
  return G;
}

/* Cruzamento do Bolhão: Rua de Sá da Bandeira (SB) × Rua de Fernandes Tomás (FT) */
export const BOLHAO = prepararGeo({
  id: 'bolhao',
  ARM: {
    N: { d: U(26, 64.5), kn: -3.5, kp: 3.6, bay: [24, 5.7], cw: 11.9, stop: 15.2, gp: 'SB', nome: 'Rua de Sá da Bandeira (norte)' },
    E: { d: U(55, -16), kn: -3.3, kp: 3.5, bay: [26, 5.6], cw: 13.6, stop: 16.9, gp: 'FT', nome: 'Rua de Fernandes Tomás (nascente)' },
    S: { d: U(-8, -21), kn: -3.6, kp: 5.7, cw: 14, stop: 17.3, gp: 'SB', nome: 'Rua de Sá da Bandeira (sul)' },
    W: { d: U(-40, 12), kn: -2.8, kp: 2.6, cw: 11.4, stop: 0, gp: 'FT', nome: 'Rua de Fernandes Tomás (poente)' },
  },
  ROTAS: [
    { de: 'S', para: 'N', i: -2.05, o: 1.75, w: .62, g: 'SB', bus: 1 }, { de: 'S', para: 'E', i: -2.05, o: 1.75, w: .16, g: 'SB' }, { de: 'S', para: 'W', i: 1.05, o: 0, w: .22, g: 'SB', cede: 'N' },
    { de: 'N', para: 'S', i: -1.75, o: 4.15, w: .75, g: 'SB', bus: 1 }, { de: 'N', para: 'W', i: -1.75, o: 0, w: .25, g: 'SB' },
    { de: 'E', para: 'W', i: -1.65, o: 0, w: .6, g: 'FT' }, { de: 'E', para: 'N', i: -1.65, o: 1.75, w: .2, g: 'FT' }, { de: 'E', para: 'S', i: -1.65, o: 4.15, w: .2, g: 'FT' },
  ],
  taxa: { S: .17, N: .1, E: .1 }, prox0: { S: 1, N: 2, E: 1.5 }, busPeso: .9,
  nomeG: { SB: 'Sá da Bandeira', FT: 'Fernandes Tomás' },
  CANTO: { NE: [['N', 1], ['E', -1]], NW: [['N', -1], ['W', 1]], SE: [['E', 1], ['S', -1]], SW: [['S', 1], ['W', -1]] },
  // faixa por onde se anda em cada passeio (distância ao eixo da rua), longe de paredes e lancis
  FAIXA: { N1: [7.7, 8.4], 'N-1': [6.7, 8.3], E1: [6.8, 8.6], 'E-1': [3.98, 4.42], S1: [6.7, 7.35], 'S-1': [4.75, 5.6], W1: [3.97, 4.4], 'W-1': [3.6, 4.25] },
  voltaDist: { NE: 4, SE: 3.7, NW: 4, SW: 2.6 },
  peoes: { arms: ['N', 'E', 'S', 'W'], w: [1, 1.2, 1.3, 1], max: 34 },
  detetor: w => { const r = w.G.ROTAS[5]; return w.carros.some(c => c.r.de === 'E' && c.s <= r.stop + 1 && c.s > r.stop - 9); },
  // HC-SR04 no poste de Fernandes Tomás, à altura dos para-choques, a apontar através da via de entrada
  ultra: { a: 'E', s: 18.2, o: -3.75 },
});
export const ARM = BOLHAO.ARM, ROTAS = BOLHAO.ROTAS, pt = BOLHAO.pt;

class Sinal { // classifica o que uma cabeça de semáforo está a mostrar
  constructor() { this.reset(); }
  reset() { this.l = [0, 0, 0]; this.a = 'O'; this.t0 = 0; this.hist = []; this.lastRG = -1e9; this.tog = []; this.yon = false; }
  set(l, t) {
    this.l = l; const on = l.map(v => v > .25); const n = on.filter(Boolean).length;
    const a = n === 0 ? 'O' : n > 1 ? 'M' : on[0] ? 'R' : on[1] && l.length === 3 ? 'Y' : 'G';
    if (on[0] || on[l.length - 1]) this.lastRG = t;
    if (l.length === 3 && on[1] !== this.yon) { this.yon = on[1]; this.tog.push(t); if (this.tog.length > 12) this.tog.shift(); }
    if (a !== this.a) { this.hist.push({ a: this.a, t0: this.t0, t1: t }); if (this.hist.length > 80) this.hist.shift(); this.a = a; this.t0 = t; return true; }
    return false;
  }
  flash(t) { return t - this.lastRG > .6 && this.tog.filter(x => t - x < 4 && x > this.lastRG - .05).length >= 3; }
  modo(t) { // ordem para os condutores
    if (this.flash(t)) return 'F'; if (this.l[0] > .25) return 'R'; if (this.l[1] > .25) return 'Y'; if (this.l[2] > .25) return 'G'; return 'O';
  }
}

export class Mundo {
  constructor(G = BOLHAO) {
    this.G = G; this.fatorPeoes = 1; this.chuva = 0; this.nivel = 0; this.barreira = 90; this.servoAlvo = null; this.pirAte = -1;
    this.carros = []; this.peoes = []; this.id = 1; this.t = 0; this.trafego = .7; this.fatorFT = 1; this.autoPeoes = true; this.pPeao = .6; this.sb = new Sinal(); this.ft = new Sinal(); this.pe = new Sinal(); this.eventos = [];
    this.botaoAte = -1; this.botaoFixo = false; this.prox = { ...G.prox0 }; this.proxP = 1; this.novaMedicao();
    for (let i = 0; i < 260; i++) this.passo(.1); this.peoes = this.peoes.filter(p => p.e !== 'atravessa'); this.novaMedicao();
  }
  novaMedicao() { this.m = { t0: this.t, passaram: 0, espera: 0, peoes: 0, conflitos: 0, peaoPerigo: 0, semAmarelo: 0, colisoes: 0, esperaAtual: 0 }; this.sb.reset(); this.ft.reset(); this.pe.reset(); for (const s of [this.sb, this.ft, this.pe]) s.t0 = this.t; this.m.acidentes = 0; this._c = this._p = false; this.tc = -99; this.carros = this.carros.filter(c => !c.acid); for (const c of this.carros) c.fan = false; this.choques = []; this.eventos.length = 0; this.pressoes = []; }
  get botao() { return this.botaoFixo || this.t < this.botaoAte; }
  premir(d = .12, quem = 'utilizador') { if (!this.botao) this.pressoes.push({ t: this.t, d, quem }); this.botaoAte = Math.max(this.botaoAte, this.t + d); }
  get detetor() { return this.G.detetor(this); }
  get pir() { return this.G.pir ? this.t < this.pirAte : null; }
  // distância (cm) medida pelo sensor de ultrassons; null se não houver nada até 4 m
  distUltra() {
    const u = this.G.ultra; if (!u) return null; const A = this.G.ARM[u.a], S = this.G.pt(u.a, u.s, u.o); let m = Infinity;
    for (const c of this.carros) { if (Math.abs(c.pts[0][0] - S[0]) > 16 || Math.abs(c.pts[0][1] - S[1]) > 16) continue; for (const q of c.pts) { const dx = q[0] - S[0], dy = q[1] - S[1], ao = (dx * A.n[0] + dy * A.n[1]) * Math.sign(-u.o), lat = Math.abs(dx * A.d[0] + dy * A.d[1]); if (ao > 0 && lat < .75) m = Math.min(m, ao - c.T.w / 2); } }
    return m <= 4 ? Math.max(2, m * 100) : null;
  }
  sinais(sb, ft, pe) {
    const t = this.t, v0 = this.sb.a, f0 = this.ft.a, N = this.G.nomeG;
    if (this.sb.set(sb, t) && v0 === 'G' && this.sb.a === 'R') { this.m.semAmarelo++; this.ev(`${N.SB} passou de verde para vermelho sem amarelo.`); }
    if (this.ft.set(ft, t) && f0 === 'G' && this.ft.a === 'R') { this.m.semAmarelo++; this.ev(`${N.FT} passou de verde para vermelho sem amarelo.`); }
    this.pe.set(pe, t);
    const livre = s => /[GY]/.test(s.a) && !s.flash(t), c = (livre(this.sb) && livre(this.ft)) && (this.sb.a === 'G' || this.ft.a === 'G');
    if (c && !this._c) { this.m.conflitos++; this.ev('Perigo: verde nas duas ruas ao mesmo tempo. Os carros podem colidir!', 'conflito'); } this._c = c; if (c) this.tc = t;
    const p = this.pe.a === 'G' && (this.sb.a !== 'R' || this.ft.a !== 'R'); if (p && !this._p) { this.m.peaoPerigo++; this.ev('Perigo: peões com verde e carros sem vermelho!', 'peoes'); } this._p = p;
  }
  ev(x, tipo) { this.eventos.push({ t: this.t, x, tipo }); }
  passo(dt) {
    this.t += dt; const t = this.t, { ARM } = this.G, ch = this.chuva;
    if (this.servoAlvo !== null) { const d = this.servoAlvo - this.barreira, v = 300 * dt; this.barreira += Math.abs(d) < v ? d : Math.sign(d) * v; } // o servo roda a cerca de 60° em 0,2 s
    if (this.G.pir) this.G.pir(this);
    const mo = { SB: this.sb.modo(t), FT: this.ft.modo(t) };
    this.nascer(dt); const cs = this.carros;
    for (const c of cs) { const n = c.pts; for (let i = 0; i < n.length; i++) onPath(c.r, c.s - c.off[i], n[i]); }
    const dentro = { SB: 0, FT: 0 }; for (const c of cs) if (c.s > c.r.stop + 1 && c.s - c.T.l < c.r.jin + (c.r.jout - c.r.jin)) dentro[c.r.g]++;
    const fila = { SB: 0, FT: 0 }; for (const c of cs) if (c.s < c.r.stop + .5 && c.r.stop - c.s < 4) fila[c.r.g] = Math.max(fila[c.r.g], c.esp);
    this.dentro = dentro; let parados = 0; const tmp = [0, 0, 0, 0];
    const confia = t - this.tc < 4; // com verde, os condutores não esperam trânsito cruzado
    for (const c of cs) {
      if (c.acid) { c.v = 0; c.a = -1; continue; }
      const r = c.r; let gap = 1e3, lv = 0, v0 = c.v0; const dStop = r.stop - c.s; const m = mo[r.g]; c.motivo = null;
      const curva = c.s > r.jin - 6 && c.s < r.jout + 2 && !r.reto; if (curva) v0 = Math.min(v0, 4.6); if (ch) v0 *= 1 - .18 * ch; // com chuva anda-se mais devagar
      if (dStop > -.4) {
        let para = false;
        if (m === 'R') para = c.v * c.v / (2 * Math.max(.1, dStop)) < 7.5 - 3.6 * ch; // com o piso molhado trava-se menos
        else if (m === 'Y') para = c.v * c.v / (2 * Math.max(.1, dStop)) < 3.4 - 1.5 * ch;
        else if (m === 'F' || m === 'O') { if (dStop < 22) v0 = Math.min(v0, 4.5); const out = r.g === 'SB' ? 'FT' : 'SB'; if (dStop < 9 && (dentro[out] > 0 || (fila[out] > 5 && fila[out] > c.esp + 2) || (c.v < .3 && t - (this.ult?.[out] ?? -9) < 1.2))) para = true; if (!para && dStop < 2.5) { if (this.vez && this.vez.g === out && t - this.vez.t < 2.6) para = true; else this.vez = { g: r.g, t }; } }
        if (para) { gap = Math.max(0, dStop); c.motivo = 'sinal'; }
      } else if (!c.entrou) { c.entrou = true; (this.ult ??= {})[r.g] = t; }
      if (r.cede && c.s < r.cede2 + .5 && c.s > r.stop - 12) { // viragem à esquerda: cede a quem vem de frente
        const vem = cs.some(o => o.r.de === r.cede && o.s > o.r.stop - (mo[o.r.g] === 'R' ? 0 : 17) && o.s - o.T.l < o.r.jin + 13 && (o.v > .8 || o.s > o.r.stop)); if (vem && c.esp < 11) { const g = r.cede2 - c.s; if (g > -.4 && g < gap) { gap = Math.max(0, g); c.motivo = 'cede'; } }
      }
      if (r.barreira !== undefined && this.barreira < 75 && c.s < r.barreira) { const g = r.barreira - c.s - .6; if (g < gap && g < 40) { gap = Math.max(0, g); c.motivo = 'barreira'; } } // cancela fechada
      for (const p of this.peoes) { // não arranca nem vira para cima de quem está na passadeira
        if (p.e !== 'atravessa') continue; const a = p.em[0];
        if (a === r.de && dStop > -.4 && dStop < gap) { if (c.v * c.v / (2 * Math.max(.1, dStop)) < 7) { gap = Math.max(0, dStop); c.motivo = 'sinal'; } }
        else if (a === r.para && c.s < r.cwOut - 1.7) { const A = ARM[a], po = p.x * A.n[0] + p.y * A.n[1], falta = (r.o - po) * p.em[1], g = r.cwOut - 2.2 - c.s; if (falta > -1.7 && falta < 6.5 && g < gap && g < 24) { gap = Math.max(0, g); c.motivo = 'peão'; } }
      }
      const viz = cs.filter(o => o !== c && Math.abs(o.pts[0][0] - c.pts[0][0]) < 38 && Math.abs(o.pts[0][1] - c.pts[0][1]) < 38);
      const look = Math.min(26, 6 + c.v * 2.6); // obstáculos à frente, ao longo do trajeto
      for (let q = .8; q < look && q < gap + .8; q += 1.1) {
        onPath(r, c.s + q, tmp); let hit = null;
        for (const o of viz) { const a = o.pts; for (let i = 0; i < a.length; i++) { const dx = a[i][0] - tmp[0], dy = a[i][1] - tmp[1], w = (c.T.w + o.T.w) / 2 + .12; if (dx * dx + dy * dy < w * w) { const al = a[i][2] * tmp[2] + a[i][3] * tmp[3]; if (al < -.5 && !o.acid) continue; if (confia && !o.acid && o.r.g !== c.r.g && al < .75) continue; if ((c.fan || o.fan) && al < .75) continue; hit = o; lv = Math.max(0, o.v * al); break; } } if (hit) break; }
        if (!hit) for (const p of this.peoes) { if (p.e !== 'atravessa') continue; const dx = p.x - tmp[0], dy = p.y - tmp[1]; if (dx * dx + dy * dy < 2.3) { hit = p; lv = 0; break; } }
        if (hit) { gap = Math.min(gap, Math.max(0, q - (hit.T ? .9 : .6))); c.motivo = 'obstáculo'; break; }
      }
      // modelo IDM
      const s0 = c.motivo === 'sinal' ? .4 : 1.3, dv = c.v - (c.motivo === 'obstáculo' ? lv : 0), ss = s0 + Math.max(0, c.v * 1.1 + c.v * dv / (2 * Math.sqrt(1.9 * 2.8)));
      let a = 1.9 * (1 - Math.pow(c.v / v0, 4) - (gap < 900 ? (ss / Math.max(.15, gap)) ** 2 : 0)); a = Math.max(-8.5 + 3.5 * ch, a); c.a = a; c.v = Math.max(0, c.v + a * dt); if (gap < s0 * .9 && c.v < .6) c.v = 0;
      c.s += c.v * dt; if (c.v < .4) { if (c.esp > 15 && !this.choques.length && c.s > r.stop + .5 && !c.fan && c.motivo !== 'barreira') { c.fan = true; this.m.colisoes++; } c.esp += dt; c.tot += dt; parados++; } else c.esp = 0;
    }
    this.m.esperaAtual = parados; if (confia) this.colidir();
    if (this.G.depois) this.G.depois(this, dt);
    if (this.choques.length) { this.choques = this.choques.filter(q => t - q.t < 8); }
    this.carros = cs.filter(c => { if (!c.conta && c.s > c.r.jout + 2) { c.conta = true; this.m.passaram++; this.m.espera += c.tot; } return c.s - c.T.l < c.r.len - 1 && !(c.acid && t - c.acid > 8); });
    this.andar(dt);
  }
  desviar(dt) { // peões contornam postes, árvores e mobiliário, e não ocupam o lugar uns dos outros
    const P = this.peoes;
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j]; let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d > .55) continue; if (d < .01) { dx = .01; dy = .006 * (a.id % 2 ? 1 : -1); d = .0117; } const f = Math.min(.04, (.55 - d) * dt * 5) / d; const pa = a.e === 'espera' ? .5 : 1, pb = b.e === 'espera' ? .5 : 1; let lat = 0; const ax = Math.cos(a.rumo), ay = Math.sin(a.rumo); if (a.mexe && b.mexe && Math.abs(ax * dy - ay * dx) < .12) lat = .6 * (a.id < b.id ? 1 : -1); this.mover(a, -dx * f * pa + ay * lat * f * .3, -dy * f * pa - ax * lat * f * .3); this.mover(b, dx * f * pb - ay * lat * f * .3, dy * f * pb + ax * lat * f * .3); }
    if (this.obst) for (const p of P) { if (p.e === 'atravessa') continue; for (const o of this.obst) { let dx = p.x - o[0], dy = p.y - o[1]; const R = o[2] + .3; if (Math.abs(dx) > R || Math.abs(dy) > R) continue; let d = Math.hypot(dx, dy); if (d >= R) continue; if (d < .01) { dx = .01; d = .01; } const g = p.mexe ? p.v * dt * .9 : 0; p.x = o[0] + dx / d * R; p.y = o[1] + dy / d * R; const tx = -dy / d, ty = dx / d, c = tx * Math.cos(p.rumo) + ty * Math.sin(p.rumo) >= 0 ? 1 : -1; p.x += tx * c * g; p.y += ty * c * g; } }
  }
  mover(p, dx, dy) { // quem espera ou anda no passeio nunca é empurrado para a estrada nem contra a parede
    const { ARM, FAIXA, ladoK } = this.G;
    if (p.e !== 'atravessa') { const [a, l] = p.em, [s, o1] = this.G.inv(a, p.x, p.y), A = { cw: ARM[a].cw, ...this.G.dir(a, s) }; if (p.e === 'espera' || (s > (this.G.apertado?.[a] ?? 17) && !p.cais)) { const o = o1 * l, v = (dx * A.n[0] + dy * A.n[1]) * l, f = FAIXA[a + l], tn = this.G.tunelPeoes?.[a], dt = tn && s > tn.s0 - .5, min = p.e === 'espera' ? Math.abs(ladoK(a, l)) + .65 : dt ? tn.o - .12 : f[0], max = dt && s > tn.s1 - 1 ? tn.o + .15 : f[1] + .1; if ((v < 0 && o + v < min) || (v > 0 && o + v > max)) { dx -= v * l * A.n[0]; dy -= v * l * A.n[1]; } if (p.e === 'espera') { const w = dx * A.d[0] + dy * A.d[1]; if (Math.abs(s + w - A.cw) > 2 && Math.abs(s + w - A.cw) > Math.abs(s - A.cw)) { dx -= w * A.d[0]; dy -= w * A.d[1]; } } } }
    p.x += dx; p.y += dy;
  }
  colidir() { // contacto entre carros de ruas diferentes
    const z = this.carros.filter(c => !c.fan && c.s > c.r.stop && c.s - c.T.l < c.r.jout + 2);
    for (const a of z) for (const b of z) {
      if (a.id >= b.id || a.r.g === b.r.g || (a.acid && b.acid) || a.v + b.v < .6) continue;
      let toca = null; for (const p of a.pts) { for (const q of b.pts) if (Math.hypot(p[0] - q[0], p[1] - q[1]) < (a.T.w + b.T.w) / 2 * .97 && Math.abs(p[2] * q[2] + p[3] * q[3]) < .8) { toca = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; break; } if (toca) break; } if (!toca) continue;
      const novo = !a.acid && !b.acid; for (const [c, o] of [[a, b], [b, a]]) if (!c.acid) { c.acid = this.t; const q = c.pts[0], w = o.pts[0]; c.giro = Math.sign(q[2] * w[3] - q[3] * w[2]) * Math.min(.22, .03 * o.v + .04); } a.v = b.v = 0;
      if (novo) { this.m.acidentes++; this.choques.push({ x: toca[0], y: toca[1], t: this.t }); this.ev('Colisão no cruzamento!', 'colisao'); } else for (const q of this.choques) q.t = Math.max(q.t, this.t - 2);
    }
  }
  nascer(dt) {
    const G = this.G;
    for (const de of G.entradas) {
      const taxa = G.taxa[de] * (G.ARM[de].gp === 'FT' ? this.fatorFT : 1);
      if ((this.prox[de] -= dt * this.trafego * taxa / .15) > 0) continue;
      const rs = G.ROTAS.filter(r => r.de === de && !(G.fechada && G.fechada(this, r))); if (!rs.length) { this.prox[de] = 2; continue; } const r = pick(rs, rs.map(r => r.w)); const i = r.i;
      if (this.carros.some(c => c.r.de === de && c.r.i === i && c.s - c.T.l < 5)) { this.prox[de] = .8; continue; }
      const nomes = Object.keys(FREQ), fq = Object.values(FREQ), tipo = G.sorteia ? G.sorteia(r, pick) : pick(r.bus ? [...nomes, 'bus'] : nomes, r.bus ? [...fq, r.bus * G.busPeso] : fq);
      const T = TIPOS[tipo], n = Math.ceil(T.l / 1.5), off = Array.from({ length: n + 1 }, (_, k) => .7 + (T.l - 1.4) * k / n);
      this.carros.push({ id: this.id++, r, tipo, T, s: 0, v: 7, v0: 7.4 + rnd() * 1.8, a: 0, esp: 0, tot: 0, cor: Math.floor(rnd() * 12), off, pts: off.map(() => [0, 0, 0, 0]) });
      this.prox[de] = 2.5 + rnd() * 8;
    }
  }
  /* Peões */
  podeAtravessar(a, perto, te) {
    const t = this.t, P = this.pe, { ARM } = this.G;
    if (P.a === 'G') { const u = P.hist.filter(h => h.a === 'G').pop(), dura = u ? u.t1 - u.t0 : 0; return t - P.t0 < Math.max(5, dura - 3.5); } // já não entra no fim do verde
    if (P.a === 'R') return false;
    const s = ARM[a].gp === 'SB' ? this.sb : this.ft, m = s.modo(t); if (te < .8 || m === 'G' || m === 'Y') return false; // sem sinal próprio, olha para o dos carros
    if (m === 'R') { const v = t - s.t0, u = s.hist.filter(h => h.a === 'R').pop(), dura = u ? u.t1 - u.t0 : 9; return !perto && (v < dura - 6.5 || v > 25); } // só se der tempo até ao próximo verde
    return !perto;
  }
  andar(dt) {
    const t = this.t, modoP = this.pe.a, { ARM, CANTO, VOLTA, pt, espera, faixa, ladoK, cantoDe } = this.G, PE = this.G.peoes;
    if ((this.proxP -= dt) < 0 && this.peoes.length < PE.max) {
      const a = pick(PE.arms, PE.w), l = PE.lado ? PE.lado(a, rnd()) : rnd() < .5 ? 1 : -1; const u = rnd(), k = faixa(a, l, u * .35); const fimS = this.G.tunelPeoes?.[a]?.fim || 95, s0 = this.t < 26 ? 24 + rnd() * (fimS - 25) : fimS, p0 = pt(a, s0, this.G.noPasseio(a, l, k, s0)); const p = { u, id: this.id++, x: p0[0], y: p0[1], v: 1.15 + rnd() * .4, f: rnd() * 6, cor: Math.floor(rnd() * 1e6), alt: .92 + rnd() * .16, resta: 1 + (rnd() < .4 ? 1 : 0), alvo: [], e: 'anda', rumo: 0, j: (rnd() - .5) * 2.2 };
      const cais = this.G.caminhos?.[a + l]; if (cais && rnd() < cais.p) { // vem do cais e não do fundo da rua
        const n = this.t < 26 ? Math.floor(rnd() * cais.via.length) : 0, j = (u - .5) * 2.4; p.cais = true; const v = cais.via.map(q => [q[0], q[1] + j]); let [x, y] = v[n]; if (n < v.length - 1) { const f = this.t < 26 ? rnd() : 0; x += (v[n + 1][0] - x) * f; y += (v[n + 1][1] - y) * f; } p.x = x; p.y = y; p.alvo.push(...v.slice(n + 1), pt(a, cais.s, k)); p.volta = p.alvo.length; p.de = cais.s;
      } else { const t = this.G.tunelPeoes?.[a]; if (t && s0 > t.s1) p.alvo.push(pt(a, t.s1, l * t.o)); if (t && s0 > t.s0) p.alvo.push(pt(a, t.s0, k)); p.de = t ? Math.min(s0, t.s0) : s0; }
      if (ARM[a].cw == null) { const c = cantoDe(a, l), o = CANTO[c].find(x => x[0] !== a); p.alvo.push(...this.G.trilho(a, p.de, 21, k), [VOLTA[c][0] + (p.u - .5) * .7, VOLTA[c][1] + (p.u - .5) * .5], [...espera(o[0], o[1], p.j)]); p.em = o; } // vem de um passeio sem passadeira
      else { p.alvo.push(...this.G.trilho(a, p.de, 21, k), [...espera(a, l, p.j)]); p.em = [a, l]; } this.peoes.push(p); this.proxP = this.t < 26 ? 1.1 : ((PE.int ?? 1.6) + rnd() * (PE.intv ?? 3.4)) / this.fatorPeoes;
    }
    for (const p of this.peoes) {
      p.mexe = false;
      if (p.e === 'espera') {
        const perto = this.carros.some(c => { const q = c.pts[0], A = ARM[p.em[0]], d = q[0] * A.d[0] + q[1] * A.d[1], o = Math.abs(q[0] * A.n[0] + q[1] * A.n[1]); return o < 7 && d > 0 && Math.abs(d - A.cw) < 13 && c.v > .5; });
        p.te += dt; const colado = this.carros.some(c => { const A = ARM[p.em[0]]; return c.v > .8 && c.pts.some(q => Math.abs(q[0] * A.n[0] + q[1] * A.n[1]) < 7 && Math.abs(q[0] * A.d[0] + q[1] * A.d[1] - A.cw) < 4.5); });
        if (!colado && p.te > 30 + p.j * 5 && modoP !== 'G' && !this.botao) { const [a, l] = p.em, k = faixa(a, l, .65 + p.u * .35); p.e = 'sai'; p.alvo = [pt(a, 19, k), ...this.G.fimPasseio(a, l, k)]; } // desiste e segue caminho
        else if (!colado && this.podeAtravessar(p.em[0], perto, p.te)) { p.e = 'atravessa'; const [a, l] = p.em; p.alvo = [pt(a, ARM[a].cw + p.j * .8, ladoK(a, l) - l * .2), pt(a, ARM[a].cw + p.j * .8, ladoK(a, -l) + l * .2), espera(a, -l, p.j)]; p.em = [a, -l]; } else { const A = ARM[p.em[0]]; p.rumo = Math.atan2(-A.n[1] * p.em[1], -A.n[0] * p.em[1]); if (this.autoPeoes && !p.carregou && p.te > 1 && modoP === 'R') { p.carregou = true; if (rnd() < this.pPeao) this.premir(.25, 'peão'); } continue; }
      }
      const a = p.alvo[0]; const dx = a[0] - p.x, dy = a[1] - p.y, d = Math.hypot(dx, dy), v = p.v * (p.e === 'atravessa' && modoP !== 'G' ? 1.5 : 1);
      if (d < v * dt + (p.e === 'atravessa' ? (p.alvo.length === 1 ? .6 : .12) : p.alvo.length > 1 ? .45 : .2)) {
        p.alvo.shift(); if (p.cais && p.volta && --p.volta === 0) p.cais = false; if (p.sairCais && --p.sairCais === 0) p.cais = true;
        if (!p.alvo.length) {
          if (p.e === 'sai') { p.fim = true; continue; }
          if (p.e === 'atravessa') { this.m.peoes++; p.resta--; }
          const [ar, l] = p.em; p.carregou = false; p.te = 0;
          if (p.resta > 0 && p.e !== 'atravessa') p.e = 'espera';
          else { const c = cantoDe(ar, l), o = CANTO[c].find(x => x[0] !== ar); if (p.resta > 0 && ARM[o[0]].cw != null) { p.e = 'anda'; p.em = o; p.alvo = [[VOLTA[c][0] + (p.u - .5) * .7, VOLTA[c][1] + (p.u - .5) * .5], espera(o[0], o[1], p.j)]; } else { p.e = 'sai'; let [sa, sl] = [ar, l]; if (this.G.saiOutro && rnd() < this.G.saiOutro && (!this.G.saidas || this.G.saidas.includes(o[0] + o[1]))) { [sa, sl] = o; p.alvo = [[VOLTA[c][0] + (p.u - .5) * .7, VOLTA[c][1] + (p.u - .5) * .5]]; p.em = o; } else p.alvo = []; const k = faixa(sa, sl, .65 + p.u * .35), cm = this.G.caminhos?.[sa + sl], sai = cm && rnd() < cm.p ? cm : null; p.alvo.push(pt(sa, sa === ar ? Math.max(this.G.entraPasseio?.[sa] ?? 19, ARM[sa].cw + 1.5) : this.G.entraPasseio?.[sa] ?? 19, k), ...this.G.fimPasseio(sa, sl, k, sai)); if (sai) { p.sairCais = p.alvo.length - sai.via.length; } } }
        }
        continue;
      }
      if (p.e === 'atravessa') { const fx = p.x + dx / d * .55, fy = p.y + dy / d * .55; if (this.carros.some(c => Math.abs(c.pts[0][0] - p.x) < 14 && Math.abs(c.pts[0][1] - p.y) < 14 && c.pts.some(q => { const a = Math.hypot(q[0] - fx, q[1] - fy); return a < c.T.w / 2 + .42 && a < Math.hypot(q[0] - p.x, q[1] - p.y); }))) { p.rumo = Math.atan2(dy, dx); continue; } } // não caminha contra um carro
      p.x += dx / d * v * dt; p.y += dy / d * v * dt; p.rumo = Math.atan2(dy, dx); p.mexe = true; p.f += v * dt * 4.2;
    }
    this.desviar(dt); for (const a in this.G.tunelPeoes || {}) { const t = this.G.tunelPeoes[a]; for (const p of this.peoes) { if (p.em[0] !== a || p.cais) continue; const [s, o] = this.G.inv(a, p.x, p.y); if (s < t.s1) continue; const A = this.G.dir(a, s), q = Math.sign(o) * Math.max(t.o - .28, Math.min(t.o + .16, Math.abs(o))) - o; p.x += q * A.n[0]; p.y += q * A.n[1]; } } // no túnel, ninguém sai do passeio
    this.peoes = this.peoes.filter(p => !p.fim);
  }
}
