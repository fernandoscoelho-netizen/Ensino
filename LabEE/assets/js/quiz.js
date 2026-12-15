// Motor de quizzes e testes: tipos de pergunta, geradores numéricos com valores sorteados, correção e registo.
import BANCO from "../../data/banco.js";
import { esc, icon, fmt, num, perto, nota20, pct, baralhar, sorteio, aviso, $, $$ } from "./ui.js";

// ------------------------------------------------------------ código de cores
export const CORES = [
  ["preto", "#111111"], ["castanho", "#7A4A23"], ["vermelho", "#D0312D"], ["laranja", "#F07F13"], ["amarelo", "#F6D21E"],
  ["verde", "#2E9D4A"], ["azul", "#2F5FD0"], ["violeta", "#8A3FC4"], ["cinzento", "#8E8E8E"], ["branco", "#F4F4F4"]];
export const OURO = ["dourado", "#C9A227"], PRATA = ["prateado", "#BFC5CC"];
export const TOL = { 1: ["castanho", "#7A4A23"], 2: ["vermelho", "#D0312D"], 5: OURO, 10: PRATA };
export const E12 = [1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
export const E24 = [1.0, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2.0, 2.2, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1];

export function ohms(v) {
  if (v >= 1e6) return fmt(v / 1e6, 3) + " MΩ";
  if (v >= 1e3) return fmt(v / 1e3, 3) + " kΩ";
  return fmt(v, 3) + " Ω";
}
// gera uma resistência aleatória e as respetivas faixas
export function resistenciaAleatoria(cincoAneis = false) {
  if (!cincoAneis) {
    const base = sorteio(E24), exp = Math.floor(Math.random() * 6); // 10 Ω … 9,1 MΩ
    const d1 = Math.floor(base), d2 = Math.round((base * 10) % 10);
    const valor = (d1 * 10 + d2) * 10 ** exp;
    const tol = sorteio([5, 5, 10]);
    return { valor, tol, faixas: [CORES[d1], CORES[d2], CORES[exp], TOL[tol]] };
  }
  const d = [1 + Math.floor(Math.random() * 9), Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)];
  const exp = Math.floor(Math.random() * 4);
  const valor = (d[0] * 100 + d[1] * 10 + d[2]) * 10 ** exp; const tol = sorteio([1, 2]);
  return { valor, tol, faixas: [CORES[d[0]], CORES[d[1]], CORES[d[2]], CORES[exp], TOL[tol]] };
}
export function svgResistencia(faixas, w = 320) {
  const n = faixas.length, xs = n === 4 ? [92, 122, 152, 222] : [86, 112, 138, 164, 226];
  return `<svg viewBox="0 0 320 100" width="${w}" role="img" aria-label="Resistência com anéis ${faixas.map(f => f[0]).join(", ")}">
    <line x1="0" y1="50" x2="320" y2="50" stroke="#8A8F94" stroke-width="5"/>
    <rect x="62" y="22" width="196" height="56" rx="24" fill="#E8D3A8" stroke="#8C7550" stroke-width="2"/>
    ${faixas.map((f, i) => `<rect x="${xs[i]}" y="22" width="14" height="56" fill="${f[1]}" stroke="rgba(0,0,0,.25)"/>`).join("")}
  </svg><div class="small txt-muted">Anéis: ${faixas.map(f => f[0]).join(" · ")}</div>`;
}

// ------------------------------------------------------------ geradores numéricos
const r = (a, b) => a + Math.random() * (b - a);
const rnd = (v, d = 3) => Number(v.toPrecision(d));
export const GERADORES = {
  ohmI: () => { const U = sorteio([4.5, 9, 12, 24]), R = sorteio(E12) * sorteio([100, 1000]); return { enunciado: `Uma resistência de <b>${ohms(R)}</b> está ligada a <b>${fmt(U)} V</b>. Que corrente a percorre?`, resp: U / R * 1000, unid: "mA", exp: `I = U / R = ${fmt(U)} / ${fmt(R)} = ${fmt(U / R * 1000)} mA` }; },
  ohmRrede: () => { const P = sorteio([500, 1000, 1500, 2000, 2200, 3000]); return { enunciado: `Um aquecedor de <b>${P} W</b> funciona na rede de <b>230 V</b>. Qual a sua resistência?`, resp: 230 * 230 / P, unid: "Ω", exp: `R = U² / P = 230² / ${P} = ${fmt(230 * 230 / P)} Ω` }; },
  energia: () => { const P = sorteio([60, 100, 750, 1200, 2000]), h = sorteio([0.5, 1, 2, 3]), d = 30; return { enunciado: `Um recetor de <b>${P} W</b> funciona <b>${fmt(h)} h</b> por dia durante <b>${d} dias</b>. Que energia consome?`, resp: P * h * d / 1000, unid: "kWh", exp: `W = P · t = ${P / 1000} kW × ${fmt(h * d)} h = ${fmt(P * h * d / 1000)} kWh` }; },
  carga: () => { const I = sorteio([0.5, 2, 5, 10]), t = sorteio([10, 30, 60, 120]); return { enunciado: `Uma corrente constante de <b>${fmt(I)} A</b> circula durante <b>${t} s</b>. Que carga atravessa o condutor?`, resp: I * t, unid: "C", exp: `Q = I · t = ${fmt(I)} × ${t} = ${fmt(I * t)} C` }; },
  vef: () => { const Vp = sorteio([5, 10, 12, 17, 325]); return { enunciado: `Uma tensão sinusoidal tem valor de pico <b>${Vp} V</b>. Qual o valor eficaz?`, resp: Vp / Math.SQRT2, unid: "V", exp: `V<sub>ef</sub> = V<sub>p</sub> / √2 = ${Vp} / 1,414 = ${fmt(Vp / Math.SQRT2)} V` }; },
  freq: () => { const dv = sorteio([4, 5, 8]), sd = sorteio([0.1, 0.2, 0.5, 1]); return { enunciado: `No osciloscópio, um período ocupa <b>${dv} divisões</b> com a base de tempo em <b>${fmt(sd)} ms/div</b>. Qual a frequência?`, resp: 1000 / (dv * sd), unid: "Hz", exp: `T = ${dv} × ${fmt(sd)} ms = ${fmt(dv * sd)} ms → f = 1/T = ${fmt(1000 / (dv * sd))} Hz` }; },
  resistividade: () => { const L = sorteio([10, 50, 100, 600]), S = sorteio([1.5, 2.5, 4]); return { enunciado: `Fio de cobre (ρ = 0,0172 Ω·mm²/m) com <b>${L} m</b> e <b>${fmt(S)} mm²</b>. Qual a resistência a 20 °C?`, resp: 0.0172 * L / S, unid: "Ω", exp: `R = ρ · L / S = 0,0172 × ${L} / ${fmt(S)} = ${fmt(0.0172 * L / S)} Ω` }; },
  rendimento: () => { const Pa = sorteio([500, 800, 1150, 2000]), e = sorteio([0.7, 0.75, 0.8, 0.85, 0.9]); const Pu = Pa * e; return { enunciado: `Um motor absorve <b>${Pa} W</b> e fornece <b>${fmt(Pu)} W</b> de potência útil. Qual o rendimento?`, resp: e * 100, unid: "%", exp: `η = P<sub>u</sub> / P<sub>a</sub> = ${fmt(Pu)} / ${Pa} = ${fmt(e * 100)} %` }; },
  gerador: () => { const E = sorteio([4.5, 9, 12]), ri = sorteio([0.1, 0.2, 0.5, 1]), I = sorteio([0.5, 1, 2, 4]); return { enunciado: `Um gerador com <b>E = ${fmt(E)} V</b> e <b>r<sub>i</sub> = ${fmt(ri)} Ω</b> fornece <b>${fmt(I)} A</b>. Qual a tensão aos terminais?`, resp: E - ri * I, unid: "V", exp: `U = E − r<sub>i</sub>·I = ${fmt(E)} − ${fmt(ri)} × ${fmt(I)} = ${fmt(E - ri * I)} V` }; },
  serie: () => { const R = [sorteio(E12) * 10, sorteio(E12) * 10, sorteio(E12) * 100].map(v => rnd(v)), U = sorteio([12, 24]); const Rt = R.reduce((a, b) => a + b); return { enunciado: `Três resistências de <b>${R.map(ohms).join("</b>, <b>")}</b> estão em série a <b>${U} V</b>. Qual a corrente?`, resp: U / Rt * 1000, unid: "mA", exp: `R<sub>t</sub> = ${fmt(Rt)} Ω; I = ${U} / ${fmt(Rt)} = ${fmt(U / Rt * 1000)} mA` }; },
  paralelo: () => { const a = rnd(sorteio(E12) * 100), b = rnd(sorteio(E12) * 100); return { enunciado: `Qual a resistência equivalente de <b>${ohms(a)}</b> em paralelo com <b>${ohms(b)}</b>?`, resp: a * b / (a + b), unid: "Ω", exp: `R<sub>eq</sub> = R1·R2 / (R1 + R2) = ${fmt(a * b / (a + b))} Ω` }; },
  divisor: () => { const V = sorteio([5, 9, 12, 24]), a = rnd(sorteio(E12) * 1000), b = rnd(sorteio(E12) * 1000); return { enunciado: `Divisor de tensão em vazio: <b>V<sub>in</sub> = ${V} V</b>, <b>R1 = ${ohms(a)}</b> (em cima), <b>R2 = ${ohms(b)}</b> (em baixo). Qual a tensão de saída em R2?`, resp: V * b / (a + b), unid: "V", exp: `V<sub>out</sub> = V<sub>in</sub> · R2 / (R1 + R2) = ${fmt(V * b / (a + b))} V` }; },
  led: () => { const U = sorteio([5, 9, 12]), [cor, Vf] = sorteio([["vermelho", 1.8], ["verde", 2.1], ["azul", 3.1]]); return { enunciado: `Um LED ${cor} (V<sub>f</sub> = ${fmt(Vf)} V; I<sub>f</sub> = 20 mA) é alimentado a <b>${U} V</b>. Que resistência limitadora é necessária (valor calculado)?`, resp: (U - Vf) / 0.02, unid: "Ω", exp: `R = (U − V<sub>f</sub>) / I = (${U} − ${fmt(Vf)}) / 0,02 = ${fmt((U - Vf) / 0.02)} Ω` }; },
  tau: () => { const R = sorteio([1, 4.7, 10, 47, 100]), C = sorteio([1, 10, 22, 47, 100]); return { enunciado: `Um circuito RC tem <b>R = ${fmt(R)} kΩ</b> e <b>C = ${C} µF</b>. Qual a constante de tempo?`, resp: R * 1e3 * C * 1e-6, unid: "s", exp: `τ = R·C = ${fmt(R * 1e3)} × ${C}×10<sup>−6</sup> = ${fmt(R * C / 1000)} s` }; },
  condSerie: () => { const a = sorteio([4, 6, 10, 12, 22]), b = sorteio([4, 6, 12, 15, 47]); return { enunciado: `Dois condensadores de <b>${a} µF</b> e <b>${b} µF</b> estão em série. Qual a capacidade equivalente?`, resp: a * b / (a + b), unid: "µF", exp: `C = C1·C2 / (C1 + C2) = ${fmt(a * b / (a + b))} µF` }; },
  ohmGen: () => { const E = sorteio([12, 24]), Ep = sorteio([6, 9, 10]), rr = sorteio([0.5, 1, 2]); return { enunciado: `Um gerador de <b>${E} V</b> carrega uma bateria de <b>E′ = ${Ep} V</b>; a resistência total do circuito é <b>${fmt(rr)} Ω</b>. Qual a corrente?`, resp: (E - Ep) / rr, unid: "A", exp: `I = (E − E′) / ΣR = (${E} − ${Ep}) / ${fmt(rr)} = ${fmt((E - Ep) / rr)} A` }; },
  no: () => { const a = sorteio([2, 3, 5]), b = sorteio([1, 4, 6]), c = sorteio([1, 2]); return { enunciado: `Num nó entram <b>${a} A</b> e <b>${b} A</b>; sai uma corrente de <b>${c} A</b> e outra desconhecida. Qual o valor da desconhecida?`, resp: a + b - c, unid: "A", exp: `ΣI<sub>entram</sub> = ΣI<sub>saem</sub> → ${a} + ${b} = ${c} + I → I = ${a + b - c} A` }; }
};
function numerica(g, pref) { const q = GERADORES[g](); return { id: (pref || "num") + "-" + g, tipo: "num", tol: 0.02, ...q }; }

// ------------------------------------------------------------ perguntas fixas
const mcBanco = (lista, pref) => (lista || []).map((q, i) => ({ id: `${pref}-${i + 1}`, tipo: "mc", enunciado: q.q, ops: q.ops, ok: q.ok, exp: q.exp || "" }));
const MA = mcBanco(BANCO.mini_quiz.A, "MA"), MB = mcBanco(BANCO.mini_quiz.B, "MB"), MC = mcBanco(BANCO.mini_quiz.C, "MC");
const Q1 = mcBanco(BANCO.quiz_manual.UC01988, "Q1"), Q2 = mcBanco(BANCO.quiz_manual.UC01992, "Q2"), Q3 = mcBanco(BANCO.quiz_manual.UC03116, "Q3");
const VF_DIAG = [
  ["Um relâmpago é um fenómeno elétrico.", true], ["A corrente elétrica é o movimento desordenado de neutrões.", false],
  ["O corpo humano é bom condutor de eletricidade.", true], ["Uma barra de plástico friccionada em lã atrai pedaços de papel.", true],
  ["Com o interruptor fechado, num circuito bem montado, há corrente.", true], ["As pilhas são recetores.", false],
  ["A corrente elétrica mede-se em volt.", false], ["A corrente alternada muda periodicamente de sentido.", true],
  ["A água destilada é boa condutora.", false], ["Mais eletrões por segundo numa secção significa maior corrente.", true]
].map(([t, v], i) => ({ id: "DG-" + (i + 1), tipo: "vf", enunciado: t, ok: v, exp: "" }));
const SIMBOLOS = { id: "C-simb", tipo: "corr", enunciado: "Faça corresponder cada símbolo IEC 60617 ao nome do componente.",
  pares: [["c_s_resistencia", "Resistência"], ["c_s_condensador", "Condensador"], ["c_s_cond_polarizado", "Condensador polarizado (eletrolítico)"],
          ["c_s_ldr", "LDR"], ["c_s_fusivel", "Fusível"], ["c_s_pilha", "Pilha / bateria"]], exp: "Tabela de símbolos IEC 60617 (secção C1)." };
const ORDEM_K = { id: "B-kirch-ordem", tipo: "ordem", enunciado: "Ordene os passos do procedimento de aplicação das leis de Kirchhoff.",
  itens: ["Arbitrar o sentido de cada corrente", "Marcar as polaridades nas resistências", "Marcar as polaridades das f.e.m.",
          "Arbitrar o sentido de circulação em cada malha", "Escrever as equações (nós − 1 pela LKC; restantes pela LKT)", "Resolver o sistema e interpretar os sinais"], exp: "Secção B7 — procedimento de aplicação." };
const ORDEM_MULT = { id: "A-mult-ordem", tipo: "ordem", enunciado: "Ordene os passos para medir a corrente num circuito com o multímetro.",
  itens: ["Desligar a alimentação do circuito", "Escolher a função de corrente e a escala mais alta", "Ligar a ponta vermelha ao borne A (ou mA)",
          "Abrir o circuito e ligar o multímetro em série", "Ligar a alimentação e ler o valor", "Desligar e voltar a ponta vermelha ao borne V"], exp: "Secção A7 e ficha do multímetro." };
const ABERTA = {
  UC01988: { id: "A-aberta", tipo: "aberta", enunciado: "Explique, por palavras suas, porque é que o voltímetro tem de ter uma resistência interna muito elevada e o amperímetro muito baixa.", max: 2 },
  UC01992: { id: "B-aberta", tipo: "aberta", enunciado: "Num divisor de tensão com carga, porque se escolhe a corrente em R2 igual a cerca de 10 % da corrente de carga? Justifique.", max: 2 },
  UC03116: { id: "C-aberta", tipo: "aberta", enunciado: "A simulação de um divisor deu 4,90 V e a medição em bancada deu 4,78 V. Indique três razões possíveis para a diferença.", max: 2 }
};

export const QUIZZES = [
  { id: "QA", titulo: "Mini-quiz da Parte A", uc: "UC01988", modo: "formativo", desc: "6 perguntas de síntese (manual-apresentação).", gerar: () => baralhar(MA) },
  { id: "Q1", titulo: "Quiz Q1 — grandezas, medição, geradores", uc: "UC01988", modo: "formativo", desc: "12 perguntas do banco do manual.", gerar: () => baralhar(Q1) },
  { id: "N1", titulo: "Cálculo — UC01988 (valores sorteados)", uc: "UC01988", modo: "formativo", desc: "8 cálculos com valores diferentes em cada tentativa.", gerar: () => baralhar(["ohmI", "ohmRrede", "energia", "carga", "vef", "freq", "resistividade", "rendimento"]).map(g => numerica(g, "N1")) },
  { id: "DG1", titulo: "Diagnóstico — fenómenos e circuitos", uc: "UC01988", modo: "formativo", desc: "Verdadeiro / falso (ficha diagnóstica da escola).", gerar: () => baralhar(VF_DIAG) },
  { id: "QB", titulo: "Mini-quiz da Parte B", uc: "UC01992", modo: "formativo", desc: "6 perguntas de síntese (manual-apresentação).", gerar: () => baralhar(MB) },
  { id: "Q2", titulo: "Quiz Q2 — componentes e análise de circuitos", uc: "UC01992", modo: "formativo", desc: "12 perguntas do banco do manual.", gerar: () => baralhar(Q2) },
  { id: "N2", titulo: "Cálculo — UC01992 (valores sorteados)", uc: "UC01992", modo: "formativo", desc: "8 cálculos com valores diferentes em cada tentativa.", gerar: () => baralhar(["gerador", "serie", "paralelo", "divisor", "led", "tau", "condSerie", "ohmGen", "no"]).slice(0, 8).map(g => numerica(g, "N2")) },
  { id: "CC", titulo: "Código de cores", uc: "UC01992", modo: "formativo", desc: "Leia 6 resistências geradas ao acaso.", gerar: () => Array.from({ length: 6 }, (_, i) => { const x = resistenciaAleatoria(i >= 4); return { id: "CC-" + (i >= 4 ? "5" : "4"), tipo: "cores", faixas: x.faixas, enunciado: "Qual o valor nominal desta resistência?", resp: x.valor, unid: "Ω", tol: 0.005, exp: `${x.faixas.map(f => f[0]).join(" · ")} → ${ohms(x.valor)} ± ${x.tol} %` }; }) },
  { id: "QC", titulo: "Mini-quiz da Parte C", uc: "UC03116", modo: "formativo", desc: "4 perguntas de síntese + símbolos IEC.", gerar: () => [...baralhar(MC), SIMBOLOS] },
  { id: "Q3", titulo: "Quiz Q3 — representação e simulação", uc: "UC03116", modo: "formativo", desc: "12 perguntas do banco do manual.", gerar: () => baralhar(Q3) },
  { id: "T1", titulo: "Teste — UC01988", uc: "UC01988", modo: "teste", tempo: 30, desc: "12 itens, 30 min, uma tentativa.", gerar: (extra) => [...baralhar([...Q1, ...MA]).slice(0, 6), ...baralhar(["ohmI", "energia", "vef", "rendimento", "resistividade"]).slice(0, 4).map(g => numerica(g, "T1")), ORDEM_MULT, ABERTA.UC01988, ...extra] },
  { id: "T2", titulo: "Teste — UC01992", uc: "UC01992", modo: "teste", tempo: 30, desc: "12 itens, 30 min, uma tentativa.", gerar: (extra) => [...baralhar([...Q2, ...MB]).slice(0, 6), ...baralhar(["serie", "paralelo", "divisor", "led", "tau", "no"]).slice(0, 4).map(g => numerica(g, "T2")), ORDEM_K, ABERTA.UC01992, ...extra] },
  { id: "T3", titulo: "Teste — UC03116", uc: "UC03116", modo: "teste", tempo: 25, desc: "10 itens, 25 min, uma tentativa.", gerar: (extra) => [...baralhar([...Q3, ...MC]).slice(0, 8), SIMBOLOS, ABERTA.UC03116, ...extra] }
];

// ------------------------------------------------------------ apresentação de cada pergunta
function htmlPergunta(q, i, modo) {
  const nome = `q${i}`;
  let corpo = "";
  if (q.tipo === "mc") {
    const ordem = q._ordem || (q._ordem = baralhar(q.ops.map((_, k) => k)));
    corpo = `<div class="d-grid gap-2">${ordem.map(k => `<label class="opcao" data-k="${k}"><input class="form-check-input" type="radio" name="${nome}" value="${k}"> <span>${q.ops[k]}</span></label>`).join("")}</div>`;
  } else if (q.tipo === "vf") {
    corpo = `<div class="d-flex gap-2 flex-wrap">${[["true", "Verdadeiro"], ["false", "Falso"]].map(([v, t]) => `<label class="opcao" data-k="${v}"><input class="form-check-input" type="radio" name="${nome}" value="${v}"> <span>${t}</span></label>`).join("")}</div>`;
  } else if (q.tipo === "num" || q.tipo === "cores") {
    corpo = `${q.tipo === "cores" ? `<div class="my-2">${svgResistencia(q.faixas)}</div>` : ""}
      <div class="input-group" style="max-width:320px"><input class="form-control mono" inputmode="decimal" name="${nome}" aria-label="Resposta" placeholder="ex.: 4,7"><span class="input-group-text">${q.unid}</span></div>
      <div class="form-text">Use vírgula decimal. ${q.tipo === "cores" ? "Pode escrever 4,7k ou 4700." : "Tolerância aceite: ±" + Math.round(q.tol * 100) + " %."}</div>`;
  } else if (q.tipo === "corr") {
    const nomes = q._nomes || (q._nomes = baralhar(q.pares.map(p => p[1])));
    corpo = `<div class="row g-2">${q.pares.map((p, k) => `<div class="col-sm-6 col-lg-4"><div class="painel p-2 d-flex gap-2 align-items-center">
      <img src="img/fig/${p[0]}.webp" alt="Símbolo ${k + 1}" style="width:96px;height:64px;object-fit:contain;background:#fff;border-radius:6px">
      <select class="form-select form-select-sm" name="${nome}-${k}" aria-label="Nome do símbolo ${k + 1}"><option value="">— escolha —</option>${nomes.map(n => `<option>${esc(n)}</option>`).join("")}</select></div></div>`).join("")}</div>`;
  } else if (q.tipo === "ordem") {
    const ord = q._ord || (q._ord = baralhar(q.itens));
    corpo = `<ol class="list-group list-group-numbered" data-ordem="${nome}">${ord.map(t => `<li class="list-group-item d-flex justify-content-between align-items-center gap-2" style="background:var(--surface);color:var(--ink)" data-t="${esc(t)}"><span class="me-auto">${esc(t)}</span>
      <span class="btn-group btn-group-sm"><button type="button" class="btn btn-outline-secondary" data-mv="-1" aria-label="Subir">▲</button><button type="button" class="btn btn-outline-secondary" data-mv="1" aria-label="Descer">▼</button></span></li>`).join("")}</ol>`;
  } else if (q.tipo === "aberta") {
    corpo = `<textarea class="form-control" rows="4" name="${nome}" aria-label="Resposta"></textarea><div class="form-text">Resposta corrigida pelo professor (${q.max || 2} pontos).</div>`;
  }
  return `<div class="q-card" id="card-${nome}" data-i="${i}">
    <div class="d-flex justify-content-between gap-2"><span class="q-num">${i + 1}.</span><span class="small txt-muted">${q.tipo === "aberta" ? (q.max || 2) + " pontos" : "1 ponto"}</span></div>
    <div class="mb-2">${q.enunciado}</div>${corpo}
    ${modo === "formativo" && q.tipo !== "aberta" ? `<button type="button" class="btn btn-sm btn-outline-primary mt-2" data-verificar="${i}">Verificar</button>` : ""}
    <div class="fb-box"></div></div>`;
}

function lerResposta(q, i, raiz) {
  const nome = `q${i}`;
  if (q.tipo === "mc") { const e = raiz.querySelector(`input[name="${nome}"]:checked`); return e ? +e.value : null; }
  if (q.tipo === "vf") { const e = raiz.querySelector(`input[name="${nome}"]:checked`); return e ? e.value === "true" : null; }
  if (q.tipo === "num" || q.tipo === "cores") { const t = raiz.querySelector(`input[name="${nome}"]`).value; return t.trim() ? t : null; }
  if (q.tipo === "corr") return q.pares.map((_, k) => raiz.querySelector(`select[name="${nome}-${k}"]`).value);
  if (q.tipo === "ordem") return [...raiz.querySelectorAll(`[data-ordem="${nome}"] li`)].map(li => li.dataset.t);
  if (q.tipo === "aberta") return raiz.querySelector(`textarea[name="${nome}"]`).value.trim();
}
export function corrigir(q, resp) {
  if (resp === null || resp === undefined || resp === "") return { certo: false, pontos: 0, max: q.tipo === "aberta" ? (q.max || 2) : 1 };
  switch (q.tipo) {
    case "mc": return { certo: resp === q.ok, pontos: resp === q.ok ? 1 : 0, max: 1 };
    case "vf": return { certo: resp === q.ok, pontos: resp === q.ok ? 1 : 0, max: 1 };
    case "num": case "cores": { const v = num(resp); const ok = perto(v, q.resp, q.tol); return { certo: ok, pontos: ok ? 1 : 0, max: 1, valor: v }; }
    case "corr": { const n = q.pares.filter((p, k) => resp[k] === p[1]).length; return { certo: n === q.pares.length, pontos: Math.round(n / q.pares.length * 100) / 100, max: 1 }; }
    case "ordem": { const ok = resp.every((t, k) => t === q.itens[k]); const n = resp.filter((t, k) => t === q.itens[k]).length; return { certo: ok, pontos: ok ? 1 : Math.round(n / q.itens.length * 50) / 100, max: 1 }; }
    case "aberta": return { certo: null, pontos: 0, max: q.max || 2, pendente: true };
  }
}
function respostaCerta(q) {
  if (q.tipo === "mc") return q.ops[q.ok];
  if (q.tipo === "vf") return q.ok ? "Verdadeiro" : "Falso";
  if (q.tipo === "num" || q.tipo === "cores") return `${fmt(q.resp, 4)} ${q.unid}`;
  if (q.tipo === "corr") return q.pares.map(p => p[1]).join(" · ");
  if (q.tipo === "ordem") return q.itens.map((t, k) => `${k + 1}. ${t}`).join("<br>");
  return "";
}
function mostrarFeedback(q, i, raiz, c) {
  const card = raiz.querySelector(`#card-q${i}`), box = card.querySelector(".fb-box");
  if (q.tipo === "mc" || q.tipo === "vf") {
    card.querySelectorAll(".opcao").forEach(o => { o.classList.remove("certa", "errada");
      const k = q.tipo === "mc" ? +o.dataset.k : o.dataset.k === "true";
      if (k === q.ok) o.classList.add("certa"); else if (o.querySelector("input").checked) o.classList.add("errada"); });
  }
  if (q.tipo === "aberta") { box.innerHTML = `<div class="fb" style="background:var(--surface-2)">Resposta registada para correção do professor.</div>`; return; }
  box.innerHTML = `<div class="fb ${c.certo ? "fb-ok" : "fb-no"}"><b>${c.certo ? "Certo." : (c.pontos > 0 ? "Parcialmente certo." : "Ainda não.")}</b>
    ${c.certo ? "" : `<div>Resposta certa: <b>${respostaCerta(q)}</b></div>`}${q.exp ? `<div class="exp small mt-1">${q.exp}</div>` : ""}</div>`;
}

// ------------------------------------------------------------ execução de um quiz
export async function executarQuiz(el, quiz, { db, user, cfg, extra = [], aoTerminar }) {
  const qs = quiz.gerar(extra);
  const inicio = new Date().toISOString();
  const teste = quiz.modo === "teste";
  el.innerHTML = `
    <div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
      <div><div class="eyebrow">${quiz.uc} · ${teste ? "teste" : "quiz formativo"}</div><h1 class="mb-0">${quiz.titulo}</h1></div>
      ${teste ? `<div class="relogio" id="relogio" aria-live="polite">${quiz.tempo}:00</div>` : ""}
    </div>
    ${teste ? `<div class="caixa caixa-nota"><div class="caixa-rot">Teste</div><p>Tem ${quiz.tempo} minutos e uma só tentativa. A entrega é automática quando o tempo acabar. ${cfg?.solucoes === false ? "As soluções serão mostradas depois de o professor fechar o teste." : ""}</p></div>` : `<p class="txt-muted">Use «Verificar» em cada pergunta para ver se acertou. No fim, «Terminar e guardar» regista o resultado no seu painel.</p>`}
    <form id="form-quiz" class="d-grid gap-3" novalidate>${qs.map((q, i) => htmlPergunta(q, i, quiz.modo)).join("")}
      <div class="d-flex gap-2 flex-wrap"><button class="btn btn-primary btn-lg" type="submit">${teste ? "Entregar teste" : "Terminar e guardar"}</button></div>
    </form><div id="res-quiz" class="mt-3"></div>`;
  const form = el.querySelector("#form-quiz");
  form.addEventListener("click", (ev) => {
    const mv = ev.target.closest("[data-mv]");
    if (mv) { const li = mv.closest("li"), d = +mv.dataset.mv; if (d < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling); if (d > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li); return; }
    const vb = ev.target.closest("[data-verificar]");
    if (vb) { const i = +vb.dataset.verificar; const c = corrigir(qs[i], lerResposta(qs[i], i, form)); mostrarFeedback(qs[i], i, form, c); }
  });
  let terminado = false, timer;
  const terminar = async () => {
    if (terminado) return; terminado = true; clearInterval(timer);
    const respostas = qs.map((q, i) => { const resp = lerResposta(q, i, form); const c = corrigir(q, resp); return { id: q.id, tipo: q.tipo, enunciado: q.tipo === "aberta" ? q.enunciado : undefined, resposta: resp, ...c }; });
    const pontos = respostas.reduce((a, r) => a + r.pontos, 0), max = respostas.reduce((a, r) => a + r.max, 0);
    const mostrar = !teste || cfg?.solucoes !== false;
    if (mostrar) qs.forEach((q, i) => mostrarFeedback(q, i, form, respostas[i]));
    form.querySelectorAll("input,select,textarea,button").forEach(x => x.disabled = true);
    const pend = respostas.some(r => r.pendente);
    let guardado = false;
    if (user) { try { await db.registarTentativa({ atividade: "quiz-" + quiz.id, tipo: teste ? "teste" : "quiz", uc: quiz.uc, respostas, pontuacao: pontos, maximo: max, inicio }); guardado = true; } catch (e) { aviso(e.message, "erro"); } }
    el.querySelector("#res-quiz").innerHTML = `<div class="painel painel-p d-flex flex-wrap gap-4 align-items-center">
      <div><div class="eyebrow">Resultado</div><div class="resultado-grande">${nota20(pontos, max).toLocaleString("pt-PT")}<small class="fs-5"> /20</small></div></div>
      <div><div>${fmt(pontos, 2)} de ${max} pontos (${pct(pontos, max)} %)${pend ? " — falta a correção da resposta aberta" : ""}.</div>
      <div class="small txt-muted">${guardado ? "Resultado guardado no seu painel." : "Entre na sua conta para guardar os resultados."}</div>
      <div class="mt-2 d-flex gap-2 flex-wrap">${!teste ? `<a class="btn btn-outline-primary" href="#quiz-${quiz.id}" data-repetir>Repetir</a>` : ""}<a class="btn btn-outline-secondary" href="#quizzes">Outros quizzes</a></div></div></div>`;
    el.querySelector("[data-repetir]")?.addEventListener("click", (e) => { e.preventDefault(); executarQuiz(el, quiz, { db, user, cfg, extra, aoTerminar }); window.scrollTo(0, 0); });
    el.querySelector("#res-quiz").scrollIntoView({ behavior: "smooth", block: "center" });
    aoTerminar?.();
  };
  form.addEventListener("submit", (e) => { e.preventDefault(); terminar(); });
  if (teste) {
    const fim = Date.now() + quiz.tempo * 60000, rel = el.querySelector("#relogio");
    timer = setInterval(() => { const s = Math.max(0, Math.round((fim - Date.now()) / 1000)); rel.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; if (s <= 60) rel.style.color = "var(--bad)"; if (!s) terminar(); }, 1000);
    return () => clearInterval(timer);
  }
  return () => {};
}
