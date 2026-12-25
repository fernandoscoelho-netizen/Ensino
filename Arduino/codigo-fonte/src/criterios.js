// Ajudas partilhadas pelos critérios das missões (os dois cenários usam os mesmos nomes: sb = grupo 1, ft = grupo 2, pe = peões).
export const segs = (s, t) => [...s.hist, { a: s.a, t0: s.t0, t1: t, atual: true }].filter(x => x.t1 - x.t0 > .06 || x.atual);
export const dur = x => x.t1 - x.t0;
export function ciclos(s, t) { // sequências verde → amarelo → vermelho completas
  const g = segs(s, t), out = [];
  for (let i = 0; i + 3 < g.length; i++) if (g[i].a === 'G' && g[i + 1].a === 'Y' && g[i + 2].a === 'R') out.push({ g: dur(g[i]), y: dur(g[i + 1]), r: dur(g[i + 2]), t0: g[i].t0, t1: g[i + 2].t1 });
  return out;
}
export const amareloOk = (s, t) => { const c = ciclos(s, t); return c.length && c.every(x => x.y >= 2.5 && x.y <= 5); };
export function margem(m) { // menor tempo com tudo vermelho entre o fim de uma rua e o verde da outra
  let min = Infinity; const A = segs(m.sb, m.t), B = segs(m.ft, m.t);
  for (const [X, Y] of [[A, B], [B, A]]) for (const g of X) if (g.a === 'G') { const antes = Y.filter(y => /[GY]/.test(y.a) && y.t0 < g.t0).pop(); if (antes) min = Math.min(min, g.t0 - antes.t1); }
  return min;
}
export const fora = m => m.conflitos + m.peaoPerigo + m.acidentes > 0;
export const seguro = { t: 'Nunca há passagem simultânea nas duas ruas', f: c => (fora(c.m.m) ? 'x' : c.T > 20 && ciclos(c.m.sb, c.t).length + ciclos(c.m.ft, c.t).length >= 2) };
export const ciclo2 = { t: 'As duas ruas completam verde, amarelo e vermelho', f: c => ciclos(c.m.sb, c.t).length >= 1 && ciclos(c.m.ft, c.t).length >= 1 };
export const verdesP = c => segs(c.m.pe, c.t).filter(x => x.a === 'G');
export const servido = (c, quem) => verdesP(c).filter(g => c.m.pressoes.some(p => (!quem || p.quem === quem) && p.t < g.t0 && g.t0 - p.t < 70)).length;

