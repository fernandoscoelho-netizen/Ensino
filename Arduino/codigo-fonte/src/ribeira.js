// Cenário da Ribeira: cabeceira do tabuleiro inferior da Ponte Luís I, do lado do Porto.
// Braços: Ponte (sul), Avenida Gustavo Eiffel (nascente) e Túnel da Ribeira (poente). O Cais da Ribeira fica a sudoeste.
// Traçado medido em mapas (OpenStreetMap, © contribuidores do OpenStreetMap): a rua sai da ponte em curva para o túnel.
// Modelo didático com medidas aproximadas. O tabuleiro inferior só tem transportes públicos (autocarros
// e táxis), bicicletas e peões. O cruzamento real não tem semáforos: os do simulador são um projeto imaginado para a aula.
import { prepararGeo, U } from './mundo.js';

export const RIBEIRA = prepararGeo({
  id: 'ribeira', FAR: 142, exato: true,
  ARM: {
    S: { d: U(.232, -.973), kn: -3.1, kp: 3.1, cw: 10.5, stop: 13.6, gp: 'SB', nome: 'Ponte Luís I (tabuleiro inferior)' },
    E: { d: U(1, .03), via: [[18, .54], [28.5, 1.9], [47.5, 6.3], [66.5, 12], [85.5, 18], [101.7, 23.4], [154, 39]], kn: -4.2, kp: 4.2, cw: 12.5, stop: 15.6, gp: 'FT', nome: 'Avenida Gustavo Eiffel' },
    W: { d: U(-17.2, 5.2), via: [[-17.2, 5.2], [-28.5, 12], [-41.8, 21.5], [-57, 32.7], [-72.2, 42.8], [-85.5, 48.8], [-96.9, 50.9], [-103, 51.8]], kn: -4.6, kp: 4.6, cw: 13, stop: 16.1, gp: 'FT', nome: 'Túnel da Ribeira' },
  },
  ROTAS: [
    { de: 'S', para: 'E', i: -1.55, o: 2.2, w: .45, g: 'SB', bus: 1 }, { de: 'S', para: 'W', i: -1.55, o: 2.5, w: .55, g: 'SB', bus: 1 },
    { de: 'E', para: 'W', i: -2.2, o: 2.5, w: .6, g: 'FT' }, { de: 'E', para: 'S', i: -2.2, o: 1.55, w: .4, g: 'FT', cede: 'W', bus: 1 },
    { de: 'W', para: 'E', i: -2.5, o: 2.2, w: .55, g: 'FT' }, { de: 'W', para: 'S', i: -2.5, o: 1.55, w: .45, g: 'FT', bus: 1 },
  ],
  taxa: { S: .12, E: .1, W: .09 }, prox0: { S: 1, E: 2, W: 3 }, busPeso: 2.4,
  nomeG: { SB: 'A ponte', FT: 'A Av. Gustavo Eiffel' },
  CANTO: { SW: [['S', 1], ['W', -1]], SE: [['E', 1], ['S', -1]], N: [['E', -1], ['W', 1]] },
  FAIXA: { S1: [3.5, 4.1], 'S-1': [3.5, 4.1], E1: [5.1, 7.2], 'E-1': [4.9, 6.1], W1: [5.3, 6.1], 'W-1': [5.3, 6.9] },
  voltaDist: { SW: 3.2, SE: 3, N: 2.6 },
  peoes: { arms: ['W', 'S', 'E'], w: [2.3, 1.4, 1.2], max: 40, int: 1.1, intv: 2.2, lado: (a, r) => (a === 'W' ? (r < .3 ? 1 : -1) : r < .5 ? 1 : -1) },
  caminhos: { 'W-1': { p: .62, s: 31, via: [[-112, -23.5], [-62, -11.5], [-41, -4], [-34, 3]] } }, // pelo Cais da Ribeira
  entraPasseio: { S: 12.9, W: 10.2 }, apertado: { S: 13.3 },
  tunelPeoes: { W: { s0: 107, s1: 113, o: 5.2, fim: 137 } },
  saiOutro: .6, saidas: ['S1', 'S-1', 'E1', 'E-1', 'W1', 'W-1'],
  // pino 12: há um autocarro a chegar pela ponte
  detetor: w => w.carros.some(c => c.tipo === 'bus' && c.r.de === 'S' && c.s > c.r.stop - 45 && c.s <= c.r.stop + 1),
  // sensor de presença (PIR) nas esperas da passadeira da ponte; fica HIGH 2,5 s depois do último movimento
  pir: w => { const E = [w.G.espera('S', 1), w.G.espera('S', -1)]; if (w.peoes.some(p => p.e !== 'atravessa' && p.e !== 'sai' && E.some(q => Math.hypot(p.x - q[0], p.y - q[1]) < (p.e === 'espera' ? 4.5 : 2.2)))) w.pirAte = w.t + 2.5; },
  // cancela do túnel (servo): fechada abaixo de 75°
  fechada: (w, r) => w.barreira < 75 && (r.para === 'W' || r.de === 'W'),
  limiteCheia: .72,
  depois(w) { // carros a entrar no túnel com o rio acima do limite de alerta (3 s de tolerância para a cancela fechar)
    const cheia = w.nivel >= this.limiteCheia; if (!cheia) w.cheiaDesde = null; else w.cheiaDesde ??= w.t;
    for (const c of w.carros) if (c.r.para === 'W' && !c.tunel && c.s > c.r.barreira + .5) { c.tunel = true; if (cheia && w.t - w.cheiaDesde >= 3) { w.m.tunel = (w.m.tunel || 0) + 1; w.ev('Perigo: entrou um carro no túnel com o rio em cheia! Fecha a cancela.', 'tunel'); } }
  },
  camCondutor: { de: 'S' },
  sorteia: (r, pick) => (r.de === 'S' || r.para === 'S' ? pick(['bus', 'taxi'], [1.5, 1.6]) : pick(['mini', 'citadino', 'hatch', 'cross', 'sedan', 'eletrico', 'carrinha', 'suv', 'suv2', 'van', 'taxi'], [.7, 2.4, 2.6, 1.3, 1.3, 1.1, 1.9, 1.7, 1.5, 1.7, 1.2])),
});
for (const r of RIBEIRA.ROTAS) if (r.para === 'W') r.barreira = r.sOut(RIBEIRA.ARM.W.comp - 8.6);
