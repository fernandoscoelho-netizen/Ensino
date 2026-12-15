// Simuladores S1–S9 em p5.js (modo instância). Cada simulador tem controlos HTML acessíveis,
// uma tarefa com objetivo mensurável e regista o resultado através de ctx.registar().
import { esc, fmt, num, perto, aviso, sorteio, cssVar, icon, $ } from "./ui.js";
import { resistenciaAleatoria, svgResistencia, CORES, TOL, E12, ohms } from "./quiz.js";

// ------------------------------------------------------------ utilitários de desenho (símbolos IEC)
function cores() {
  return { ink: cssVar("--ink"), muted: cssVar("--muted"), line: cssVar("--line"), surface: cssVar("--surface"), s2: cssVar("--surface-2"),
    acc: cssVar("--accent"), uc1: cssVar("--uc1"), uc2: cssVar("--uc2"), uc3: cssVar("--uc3"), ok: cssVar("--ok"), bad: cssVar("--bad"), warn: cssVar("--warn") };
}
const D = {
  wire(p, ...pts) { for (let i = 0; i < pts.length - 2; i += 2) p.line(pts[i], pts[i + 1], pts[i + 2], pts[i + 3]); },
  res(p, x1, y1, x2, y2, txt, C, cor) {
    const L = Math.hypot(x2 - x1, y2 - y1), bl = Math.min(54, L * 0.55), bw = 16, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    p.stroke(cor || C.ink); p.line(x1, y1, mx - ux * bl / 2, my - uy * bl / 2); p.line(mx + ux * bl / 2, my + uy * bl / 2, x2, y2);
    p.push(); p.translate(mx, my); p.rotate(Math.atan2(uy, ux)); p.fill(C.surface); p.rect(-bl / 2, -bw / 2, bl, bw); p.pop();
    if (txt) { p.noStroke(); p.fill(cor || C.ink); p.textSize(15); const v = Math.abs(uy) > .5; p.textAlign(v ? p.LEFT : p.CENTER, v ? p.CENTER : p.BOTTOM); p.text(txt, mx + (v ? 14 : 0), my + (v ? 0 : -12)); p.stroke(C.ink); }
  },
  src(p, x, y1, y2, txt, C, cor = C.bad) {
    const my = (y1 + y2) / 2, r = 17; p.stroke(cor); p.line(x, y1, x, my - r); p.line(x, my + r, x, y2);
    p.fill(C.surface); p.circle(x, my, 2 * r); p.noStroke(); p.fill(cor); p.textAlign(p.CENTER, p.CENTER); p.textSize(16); p.text("+", x, my - 8); p.text("−", x, my + 8);
    if (txt) { p.textAlign(p.RIGHT, p.CENTER); p.textSize(15); p.text(txt, x - r - 6, my); } p.stroke(C.ink);
  },
  meter(p, x1, y1, x2, y2, letra, C, cor = C.acc, txt) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, r = 15, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    p.stroke(cor); p.line(x1, y1, mx - ux * r, my - uy * r); p.line(mx + ux * r, my + uy * r, x2, y2); p.fill(C.surface); p.circle(mx, my, 2 * r);
    p.noStroke(); p.fill(cor); p.textAlign(p.CENTER, p.CENTER); p.textSize(16); p.text(letra, mx, my + 1);
    if (txt) { const v = Math.abs(uy) > .5; p.textAlign(v ? p.LEFT : p.CENTER, v ? p.CENTER : p.BOTTOM); p.textSize(15); p.text(txt, mx + (v ? r + 6 : 0), my - (v ? 0 : r + 4)); }
    p.stroke(C.ink);
  },
  dot(p, x, y, C, lab) { p.noStroke(); p.fill(C.ink); p.circle(x, y, 7); if (lab) { p.textSize(16); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.BOTTOM); p.text(lab, x, y - 6); p.textStyle(p.NORMAL); } p.stroke(C.ink); },
  txt(p, s, x, y, C, al = "left", tam = 15, cor) { p.noStroke(); p.fill(cor || C.ink); p.textSize(tam); p.textAlign(al === "left" ? p.LEFT : al === "right" ? p.RIGHT : p.CENTER, p.CENTER); p.text(s, x, y); p.stroke(C.ink); },
  // eixos de gráfico: devolve funções de mapeamento
  eixos(p, x, y, w, h, xmin, xmax, ymin, ymax, C, rx, ry, log = false) {
    p.stroke(C.line); p.strokeWeight(1); p.noFill(); p.rect(x, y, w, h);
    const X = v => log ? x + (Math.log10(v) - Math.log10(xmin)) / (Math.log10(xmax) - Math.log10(xmin)) * w : x + (v - xmin) / (xmax - xmin) * w;
    const Y = v => y + h - (v - ymin) / (ymax - ymin) * h;
    p.textSize(13); p.noStroke(); p.fill(C.muted);
    const tx = log ? [xmin, xmin * 10, xmin * 100, xmin * 1000, xmax].filter(v => v <= xmax) : [0, .25, .5, .75, 1].map(f => xmin + f * (xmax - xmin));
    tx.forEach(v => { p.textAlign(p.CENTER, p.TOP); p.text(fmtC(v), X(v), y + h + 3); p.stroke(C.line); p.line(X(v), y, X(v), y + h); p.noStroke(); });
    [0, .25, .5, .75, 1].map(f => ymin + f * (ymax - ymin)).forEach(v => { p.textAlign(p.RIGHT, p.CENTER); p.text(fmtC(v), x - 4, Y(v)); p.stroke(C.line); p.line(x, Y(v), x + w, Y(v)); p.noStroke(); });
    p.fill(C.ink); p.textAlign(p.CENTER, p.TOP); p.text(rx, x + w / 2, y + h + 16); p.push(); p.translate(x - 34, y + h / 2); p.rotate(-Math.PI / 2); p.textAlign(p.CENTER, p.BOTTOM); p.text(ry, 0, 0); p.pop();
    p.stroke(C.ink); p.strokeWeight(2);
    return { X, Y };
  }
};
const fmtC = v => { const a = Math.abs(v); if (a >= 1e6) return fmt(v / 1e6, 2) + "M"; if (a >= 1e3) return fmt(v / 1e3, 2) + "k"; return fmt(v, 2); };

// cria o p5 numa caixa responsiva; draw só quando pedido (redesenhar)
function criarP5(caixa, alt, desenhar, extra = {}) {
  let inst;
  const sk = (p) => {
    p.setup = () => { const w = Math.max(320, caixa.clientWidth - 2); p.createCanvas(w, Math.round(w * alt)).parent(caixa); p.pixelDensity(Math.min(2, window.devicePixelRatio || 1)); p.textFont("sans-serif"); p.noLoop(); };
    p.draw = () => { p.clear(); p.strokeWeight(2); desenhar(p, cores()); };
    p.windowResized = () => { const w = Math.max(320, caixa.clientWidth - 2); p.resizeCanvas(w, Math.round(w * alt)); p.redraw(); };
    Object.assign(p, extra.handlers ? extra.handlers(p) : {});
  };
  inst = new p5(sk);
  const obs = new MutationObserver(() => inst.redraw()); obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-bs-theme"] });
  return { p: inst, redraw: () => inst.redraw(), remove: () => { obs.disconnect(); inst.remove(); } };
}

// estrutura comum
function estrutura(el, { objetivo, controlos, tarefa, leituras = "" }) {
  el.innerHTML = `<div class="sim-layout">
    <div class="d-grid gap-2"><div class="sim-tela" id="tela" aria-label="Área de simulação"></div>${leituras}</div>
    <div class="d-grid gap-3"><div class="objetivo"><div class="caixa-rot" style="color:var(--uc3)">Objetivo</div>${objetivo}</div>
      <div class="painel painel-p ctrl d-grid gap-2"><div class="eyebrow">Controlos</div>${controlos}</div>
      <div class="painel painel-p d-grid gap-2" id="tarefa"><div class="eyebrow">Tarefa</div>${tarefa}
        <div class="d-flex gap-2 flex-wrap mt-1"><button class="btn btn-outline-primary" id="btn-verif">Verificar respostas</button><button class="btn btn-primary" id="btn-reg">${icon("ok", 18)} Concluir e registar</button></div>
        <div id="res-tarefa" aria-live="polite"></div></div></div></div>`;
}
const campo = (id, label, unid, ph = "") => `<div><label class="form-label small mb-1" for="${id}">${label}</label><div class="input-group input-group-sm"><input class="form-control mono" id="${id}" inputmode="decimal" placeholder="${ph}"><span class="input-group-text">${unid}</span></div></div>`;
const slider = (id, label, min, max, step, val, unid) => `<div><label class="d-flex justify-content-between" for="${id}"><span>${label}</span><span class="val" id="${id}-v"></span></label><input type="range" class="form-range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" aria-valuetext="${val} ${unid}"></div>`;
const sel = (id, label, ops, v) => `<div><label class="form-label small mb-1" for="${id}">${label}</label><select class="form-select form-select-sm" id="${id}">${ops.map(o => `<option value="${esc(o[0])}" ${String(o[0]) === String(v) ? "selected" : ""}>${o[1]}</option>`).join("")}</select></div>`;
function verificar(el, checks) {
  // checks: [{rot, ok}]
  const n = checks.filter(c => c.ok).length;
  $("#res-tarefa", el).innerHTML = `<ul class="list-unstyled mb-1">${checks.map(c => `<li style="color:var(${c.ok ? "--ok" : "--bad"})">${c.ok ? "✔" : "✘"} ${c.rot}${!c.ok && c.dica ? ` <span class="txt-muted small">— ${c.dica}</span>` : ""}</li>`).join("")}</ul><div class="fw-bold">${n} de ${checks.length} certas.</div>`;
  return n;
}
function ligarRegisto(el, ctx, avaliar) {
  $("#btn-verif", el).onclick = () => avaliar();
  $("#btn-reg", el).onclick = async () => { const r = avaliar(); await ctx.registar({ respostas: r.respostas, pontuacao: r.pontos, maximo: r.max }); };
}
const v = (el, id) => num($("#" + id, el).value);

// ============================================================ S1 — Lei de Ohm
function S1(el, ctx) {
  const Rx = sorteio([150, 180, 220, 270, 330, 390, 470, 560, 680]);
  const st = { comp: "R", U: 6, R: 470, pontos: [] };
  estrutura(el, {
    objetivo: "Registe pelo menos 5 pontos (U, I) com a <b>resistência desconhecida R<sub>x</sub></b>, determine R<sub>x</sub> pelo declive do gráfico e compare com o LED.",
    controlos: sel("s1-comp", "Componente", [["R", "Resistência (escolher valor)"], ["Rx", "Resistência desconhecida R<sub>x</sub>"], ["LED", "LED vermelho"]], "R")
      + sel("s1-R", "Valor da resistência", [100, 220, 470, 1000].map(r => [r, ohms(r)]), 470)
      + slider("s1-U", "Tensão da fonte U", 0, 12, 0.1, 6, "V")
      + `<div class="d-flex gap-2 flex-wrap"><button class="btn btn-sm btn-outline-primary" id="s1-add">Registar ponto</button><button class="btn btn-sm btn-outline-secondary" id="s1-limpa">Limpar pontos</button></div>
         <div class="table-responsive" style="max-height:180px"><table class="table table-sm leitura-tab mb-0"><thead><tr><th>Comp.</th><th>U (V)</th><th>I (mA)</th></tr></thead><tbody id="s1-tab"></tbody></table></div>`,
    tarefa: campo("s1-rx", "R<sub>x</sub> determinado pelo declive", "Ω") + sel("s1-led", "O LED é um componente óhmico?", [["", "— escolha —"], ["sim", "Sim"], ["nao", "Não"]], "")
  });
  const corrente = () => {
    if (st.comp === "LED") { const I = 1e-18 * (Math.exp(st.U / (1.9 * 0.02585)) - 1); return Math.min(I, 0.05); }
    return st.U / (st.comp === "Rx" ? Rx : st.R);
  };
  const g = criarP5($("#tela", el), 0.55, (p, C) => {
    const W = p.width, H = p.height, I = corrente(), fusao = st.comp === "LED" && I >= 0.05;
    // esquema
    const x0 = 70, x1 = W * 0.4, yT = 50, yB = H - 50;
    D.src(p, x0, yB, yT, fmt(st.U, 2) + " V", C); D.wire(p, x0, yT, x0 + 30, yT); D.meter(p, x0 + 30, yT, x1, yT, "A", C, C.acc, fmt(I * 1000, 3) + " mA");
    if (st.comp === "LED") { const mx = x1, my = (yT + yB) / 2; p.stroke(C.uc2); p.line(mx, yT, mx, my - 14); p.line(mx, my + 14, mx, yB); p.fill(C.surface); p.triangle(mx - 12, my - 12, mx + 12, my - 12, mx, my + 10); p.line(mx - 12, my + 12, mx + 12, my + 12); p.line(mx + 16, my - 4, mx + 26, my - 14); p.line(mx + 18, my + 4, mx + 28, my - 6); D.txt(p, "LED", mx - 20, my, C, "right", 15, C.uc2); }
    else { D.res(p, x1, yT, x1, yB, "", C, C.uc2); D.txt(p, st.comp === "Rx" ? "Rₓ = ?" : ohms(st.R), x1 - 14, (yT + yB) / 2, C, "right", 15, C.uc2); }
    const xv = x1 + Math.max(40, W * 0.07);
    D.wire(p, x1, yB, x0, yB); D.wire(p, x1, yT, xv, yT, xv, yT + 20); D.meter(p, xv, yT + 20, xv, yB - 20, "V", C, C.uc1); D.wire(p, xv, yB - 20, xv, yB, x1, yB);
    D.txt(p, fmt(st.U, 2) + " V", xv, yB + 16, C, "center", 15, C.uc1);
    D.dot(p, x1, yT, C); D.dot(p, x1, yB, C);
    if (fusao) D.txt(p, "Corrente excessiva: o LED danifica-se!", W * 0.22, H - 16, C, "center", 15, C.bad);
    // gráfico
    const gx = W * 0.58, gy = 24, gw = W * 0.38, gh = H - 70;
    const { X, Y } = D.eixos(p, gx, gy, gw, gh, 0, 12, 0, 60, C, "U (V)", "I (mA)");
    p.noStroke(); st.pontos.forEach(pt => { p.fill(pt.c === "LED" ? C.uc2 : pt.c === "Rx" ? C.uc3 : C.acc); p.circle(X(pt.U), Y(Math.min(60, pt.I * 1000)), 8); });
    p.fill(C.bad); p.circle(X(st.U), Y(Math.min(60, I * 1000)), 10);
  });
  const upd = () => { st.comp = $("#s1-comp", el).value; st.R = +$("#s1-R", el).value; st.U = +$("#s1-U", el).value; $("#s1-U-v", el).textContent = fmt(st.U, 2) + " V"; $("#s1-R", el).disabled = st.comp !== "R"; g.redraw(); };
  ["s1-comp", "s1-R", "s1-U"].forEach(id => $("#" + id, el).addEventListener("input", upd));
  const tab = () => { $("#s1-tab", el).innerHTML = st.pontos.map(p => `<tr><td>${p.c === "Rx" ? "Rₓ" : p.c === "LED" ? "LED" : ohms(p.R)}</td><td>${fmt(p.U, 2)}</td><td>${fmt(p.I * 1000, 3)}</td></tr>`).join(""); };
  $("#s1-add", el).onclick = () => { if (st.pontos.length >= 30) return; st.pontos.push({ c: st.comp, R: st.R, U: st.U, I: corrente() }); tab(); g.redraw(); };
  $("#s1-limpa", el).onclick = () => { st.pontos = []; tab(); g.redraw(); };
  upd();
  ligarRegisto(el, ctx, () => {
    const nx = new Set(st.pontos.filter(p => p.c === "Rx").map(p => p.U.toFixed(1))).size, rx = v(el, "s1-rx");
    const checks = [{ rot: "Pelo menos 5 pontos diferentes com Rₓ", ok: nx >= 5, dica: `tem ${nx}` }, { rot: "Valor de Rₓ (±5 %)", ok: perto(rx, Rx, 0.05), dica: "declive = ΔU/ΔI" }, { rot: "Comportamento do LED", ok: $("#s1-led", el).value === "nao", dica: "U/I não é constante" }];
    const n = verificar(el, checks); return { pontos: n, max: 3, respostas: { Rx, rx, pontos: st.pontos.length } };
  });
  return () => g.remove();
}

// ============================================================ S2 — Código de cores
function S2(el, ctx) {
  const ronda = []; for (let i = 0; i < 5; i++) ronda.push({ tipo: "ler", ...resistenciaAleatoria(i >= 3) });
  for (let i = 0; i < 3; i++) { const x = resistenciaAleatoria(false); ronda.push({ tipo: "cod", ...x }); }
  let i = 0; const res = [];
  el.innerHTML = `<div class="sim-layout"><div class="painel painel-p" id="s2-area" aria-live="polite"></div>
    <div class="d-grid gap-3"><div class="objetivo"><div class="caixa-rot" style="color:var(--uc3)">Objetivo</div>Leia 5 resistências (4 e 5 anéis) e indique as cores de outras 3. Tolerância de leitura: valor exato.</div>
    <div class="painel painel-p"><div class="eyebrow mb-2">Tabela de cores</div><div class="table-responsive"><table class="table table-sm mb-0"><thead><tr><th>Cor</th><th>Algarismo</th><th>Multiplicador</th></tr></thead><tbody>
    ${CORES.map((c, k) => `<tr><td><span style="display:inline-block;width:14px;height:14px;background:${c[1]};border:1px solid #888;border-radius:3px;vertical-align:middle"></span> ${c[0]}</td><td>${k}</td><td>×10<sup>${k}</sup></td></tr>`).join("")}
    <tr><td>dourado</td><td>—</td><td>×0,1 · tol. ±5 %</td></tr><tr><td>prateado</td><td>—</td><td>×0,01 · tol. ±10 %</td></tr></tbody></table></div></div>
    <div class="painel painel-p" id="tarefa"><div class="eyebrow">Resultado</div><div id="res-tarefa"></div><button class="btn btn-primary mt-2" id="btn-reg">${icon("ok", 18)} Concluir e registar</button></div></div></div>`;
  const area = $("#s2-area", el);
  const mostrar = () => {
    if (i >= ronda.length) { area.innerHTML = `<h2 class="h4">Ronda terminada</h2><p>${res.filter(Boolean).length} de ${ronda.length} certas.</p><button class="btn btn-outline-primary" id="s2-nova">Nova ronda</button>`; $("#s2-nova", el).onclick = () => S2(el, ctx); return; }
    const r = ronda[i];
    if (r.tipo === "ler") {
      area.innerHTML = `<div class="eyebrow">${i + 1} de ${ronda.length} · ler</div><h2 class="h4">Qual o valor desta resistência?</h2><div class="my-3">${svgResistencia(r.faixas, 420)}</div>
        <div class="row g-2 align-items-end"><div class="col-sm-6">${campo("s2-v", "Valor (pode usar k e M: 4,7k)", "Ω")}</div><div class="col-sm-4">${sel("s2-t", "Tolerância", [[5, "±5 %"], [10, "±10 %"], [1, "±1 %"], [2, "±2 %"]], 5)}</div>
        <div class="col-sm-2"><button class="btn btn-primary w-100" id="s2-ok">OK</button></div></div><div id="s2-fb" class="mt-2"></div>`;
      $("#s2-ok", el).onclick = () => { const val = num($("#s2-v", el).value), t = +$("#s2-t", el).value, ok = perto(val, r.valor, 0.001) && t === r.tol; res[i] = ok;
        $("#s2-fb", el).innerHTML = `<div class="fb ${ok ? "fb-ok" : "fb-no"}">${ok ? "Certo." : `Resposta certa: <b>${ohms(r.valor)} ± ${r.tol} %</b>`}</div><button class="btn btn-outline-primary mt-2" id="s2-seg">Seguinte</button>`; $("#s2-ok", el).disabled = true; $("#s2-seg", el).onclick = () => { i++; mostrar(); }; };
    } else {
      const opsD = CORES.map((c, k) => [k, c[0]]), opsM = CORES.slice(0, 7).map((c, k) => [k, c[0] + " (×10" + "⁰¹²³⁴⁵⁶"[k] + ")"]);
      area.innerHTML = `<div class="eyebrow">${i + 1} de ${ronda.length} · codificar</div><h2 class="h4">Indique as cores de <b>${ohms(r.valor)} ± ${r.tol} %</b></h2>
        <div class="row g-2">${sel("s2-a", "1.º anel", opsD, 1).replace("<div>", '<div class="col-6 col-md-3">')}${sel("s2-b", "2.º anel", opsD, 0).replace("<div>", '<div class="col-6 col-md-3">')}${sel("s2-c", "Multiplicador", opsM, 2).replace("<div>", '<div class="col-6 col-md-3">')}${sel("s2-d", "Tolerância", [[5, "dourado"], [10, "prateado"], [1, "castanho"], [2, "vermelho"]], 5).replace("<div>", '<div class="col-6 col-md-3">')}</div>
        <div class="my-3" id="s2-prev"></div><button class="btn btn-primary" id="s2-ok">OK</button><div id="s2-fb" class="mt-2"></div>`;
      const prev = () => { $("#s2-prev", el).innerHTML = svgResistencia([CORES[+$("#s2-a", el).value], CORES[+$("#s2-b", el).value], CORES[+$("#s2-c", el).value], TOL[+$("#s2-d", el).value]], 420); };
      ["s2-a", "s2-b", "s2-c", "s2-d"].forEach(id => $("#" + id, el).onchange = prev); prev();
      $("#s2-ok", el).onclick = () => { const val = (+$("#s2-a", el).value * 10 + +$("#s2-b", el).value) * 10 ** +$("#s2-c", el).value, ok = perto(val, r.valor, 0.001) && +$("#s2-d", el).value === r.tol; res[i] = ok;
        $("#s2-fb", el).innerHTML = `<div class="fb ${ok ? "fb-ok" : "fb-no"}">${ok ? "Certo." : `Cores certas: <b>${r.faixas.map(f => f[0]).join(" · ")}</b>`}</div><button class="btn btn-outline-primary mt-2" id="s2-seg">Seguinte</button>`; $("#s2-ok", el).disabled = true; $("#s2-seg", el).onclick = () => { i++; mostrar(); }; };
    }
    $("#res-tarefa", el).textContent = `${res.filter(Boolean).length} certas de ${res.filter(x => x !== undefined).length} respondidas.`;
  };
  mostrar();
  $("#btn-reg", el).onclick = async () => { const n = res.filter(Boolean).length; await ctx.registar({ respostas: { certas: n, respondidas: res.filter(x => x !== undefined).length }, pontuacao: n, maximo: ronda.length }); };
  return () => {};
}

// ============================================================ S3 — Multímetro virtual
function S3(el, ctx) {
  const E = sorteio([6, 9, 12]), R1 = sorteio([1, 2.2, 3.3, 4.7]) * 1000, R2 = sorteio([1, 1.5, 2.2, 3.3]) * 1000;
  const st = { fun: "V", lig: "par", ver: "B", pre: "C", fonte: true, isol: false, fus: false, erros: 0 };
  const V = { A: E, B: E * R2 / (R1 + R2), C: 0 }, I = E / (R1 + R2);
  estrutura(el, {
    objetivo: `Com o multímetro, meça a <b>tensão em R2</b>, a <b>corrente no circuito</b> e o valor de <b>R1</b>. Escolha a função e a forma de ligar antes de ler.`,
    controlos: sel("s3-fun", "Função", [["V", "V⎓ (tensão contínua)"], ["A", "A⎓ (corrente contínua)"], ["O", "Ω (resistência)"]], "V")
      + sel("s3-lig", "Ligação", [["par", "Pontas em paralelo entre dois pontos"], ["ser", "Abrir o circuito e ligar em série"]], "par")
      + `<div class="row g-2"><div class="col-6">${sel("s3-ver", "Ponta vermelha", [["A", "A"], ["B", "B"], ["C", "C"]], "B")}</div><div class="col-6">${sel("s3-pre", "Ponta preta (COM)", [["A", "A"], ["B", "B"], ["C", "C"]], "C")}</div></div>
         <div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="s3-fonte" checked><label class="form-check-label" for="s3-fonte">Fonte ligada</label></div>
         <div class="form-check"><input class="form-check-input" type="checkbox" id="s3-isol"><label class="form-check-label" for="s3-isol">Componente desligado do circuito (para medir R)</label></div>
         <button class="btn btn-sm btn-outline-secondary" id="s3-fus" hidden>Substituir o fusível</button>`,
    tarefa: campo("s3-u2", "Tensão em R2", "V") + campo("s3-i", "Corrente no circuito", "mA") + campo("s3-r1", "Resistência R1", "Ω"),
    leituras: `<div class="d-flex gap-3 align-items-center flex-wrap"><div class="lcd" id="s3-lcd" style="min-width:12rem" aria-live="polite">—</div><div id="s3-msg" class="small"></div></div>`
  });
  const leitura = () => {
    if (st.fus) return ["FUSE", "O fusível de corrente fundiu: um amperímetro ligado em paralelo é um curto-circuito. Substitua-o e ligue em série.", "bad"];
    const fonte = st.fonte;
    if (st.fun === "V") {
      if (st.lig === "ser") return [fmt(fonte ? E * 0.999 : 0, 3) + " V", "Voltímetro em série: lê praticamente toda a tensão da fonte e o circuito deixa de funcionar. Ligue em paralelo.", "warn"];
      return [fmt(fonte ? V[st.ver] - V[st.pre] : 0, 3) + " V", st.ver === st.pre ? "As duas pontas estão no mesmo ponto." : "", ""];
    }
    if (st.fun === "A") {
      if (st.lig === "ser") return [fmt(fonte ? I * 1000 : 0, 3) + " mA", "Amperímetro em série: correto.", "ok"];
      if (fonte && Math.abs(V[st.ver] - V[st.pre]) > 0.01) { st.fus = true; st.erros++; return leitura(); }
      return ["0,000 mA", "", ""];
    }
    if (st.fun === "O") {
      if (fonte) return ["Err", "Nunca meça resistências com o circuito alimentado: desligue a fonte.", "bad"];
      if (st.lig === "ser") return ["OL", "Para medir resistência, ligue as pontas aos terminais do componente.", "warn"];
      const par = [st.ver, st.pre].sort().join("");
      let r = { AB: R1, BC: R2, AC: R1 + R2 }[par];
      if (!st.isol && par !== "AC") r = { AB: R1 * R2 / (R1 + R2), BC: R1 * R2 / (R1 + R2) }[par];
      if (!st.isol && par === "AC") r = 0.05;
      if (par.length < 2 || st.ver === st.pre) r = 0;
      return [fmt(r, 4) + " Ω", !st.isol && st.ver !== st.pre ? "O componente está ligado ao resto do circuito: a leitura inclui outros caminhos. Desligue-o (retire um terminal) para medir só esse componente." : "", !st.isol ? "warn" : ""];
    }
  };
  const g = criarP5($("#tela", el), 0.55, (p, C) => {
    const W = p.width, H = p.height, x0 = 70, x1 = W * 0.55, yT = 50, yB = H - 50, yM = (yT + yB) / 2;
    D.src(p, x0, yB, yT, st.fonte ? E + " V" : "desligada", C, st.fonte ? C.bad : C.muted);
    D.wire(p, x0, yT, x1, yT); D.res(p, x1, yT, x1, yM, "R1 = " + ohms(R1), C, C.uc2); D.res(p, x1, yM, x1, yB, "R2 = " + ohms(R2), C, C.uc2); D.wire(p, x1, yB, x0, yB);
    D.dot(p, x1, yT, C, "A"); D.dot(p, x1, yM, C); D.txt(p, "B", x1 - 14, yM, C, "right", 16); D.dot(p, x1, yB, C); D.txt(p, "C", x1 - 14, yB + 2, C, "right", 16);
    const pos = { A: [x1, yT], B: [x1, yM], C: [x1, yB] };
    // multímetro
    const mx = W * 0.8, my = H * 0.42; p.fill(C.s2); p.stroke(C.line); p.rect(mx - 55, my - 70, 110, 150, 14); p.fill(C.surface); p.rect(mx - 42, my - 58, 84, 30, 4);
    D.txt(p, leitura()[0], mx + 36, my - 43, C, "right", 17, C.ink); D.txt(p, { V: "V⎓", A: "A⎓", O: "Ω" }[st.fun], mx, my + 5, C, "center", 22, C.acc);
    p.stroke(C.ink); p.strokeWeight(2);
    if (st.lig === "par") { p.stroke(C.bad); p.noFill(); p.bezier(mx - 20, my + 75, mx - 40, H - 10, pos[st.ver][0] + 80, pos[st.ver][1], ...pos[st.ver]); p.stroke(C.ink); p.bezier(mx + 20, my + 75, mx + 30, H, pos[st.pre][0] + 120, pos[st.pre][1] + 20, ...pos[st.pre]); }
    else { p.stroke(C.bad); p.noFill(); p.line(x0 + 60, yT - 12, x0 + 60, yT + 12); D.txt(p, "multímetro inserido aqui (em série)", x0 + 70, yT - 20, C, "left", 14, C.bad); }
    p.strokeWeight(2);
  });
  const atualizar = () => {
    st.fun = $("#s3-fun", el).value; st.lig = $("#s3-lig", el).value; st.ver = $("#s3-ver", el).value; st.pre = $("#s3-pre", el).value; st.fonte = $("#s3-fonte", el).checked; st.isol = $("#s3-isol", el).checked;
    const [l, msg, cls] = leitura(); $("#s3-lcd", el).textContent = l; $("#s3-msg", el).innerHTML = msg ? `<span style="color:var(--${cls === "bad" ? "bad" : cls === "ok" ? "ok" : "warn"})">${msg}</span>` : "";
    $("#s3-fus", el).hidden = !st.fus; g.redraw();
  };
  el.querySelectorAll("#s3-fun,#s3-lig,#s3-ver,#s3-pre,#s3-fonte,#s3-isol").forEach(x => x.addEventListener("change", atualizar));
  $("#s3-fus", el).onclick = () => { st.fus = false; atualizar(); };
  atualizar();
  ligarRegisto(el, ctx, () => {
    const checks = [{ rot: "Tensão em R2", ok: perto(v(el, "s3-u2"), V.B, 0.02), dica: "pontas entre B e C, em paralelo" }, { rot: "Corrente", ok: perto(v(el, "s3-i"), I * 1000, 0.02), dica: "abrir o circuito e ligar em série" }, { rot: "R1", ok: perto(v(el, "s3-r1"), R1, 0.02), dica: "fonte desligada e componente isolado" }];
    const n = verificar(el, checks); if (st.erros) $("#res-tarefa", el).insertAdjacentHTML("beforeend", `<div class="small" style="color:var(--bad)">Fusíveis fundidos: ${st.erros}</div>`);
    return { pontos: n, max: 3, respostas: { E, R1, R2, fusiveis: st.erros } };
  });
  return () => g.remove();
}

// ============================================================ S4 — Gerador e osciloscópio
function S4(el, ctx) {
  const VD = [0.05, 0.1, 0.2, 0.5, 1, 2, 5], SD = [10e-6, 20e-6, 50e-6, 1e-4, 2e-4, 5e-4, 1e-3, 2e-3, 5e-3, 10e-3];
  const oculto = { forma: sorteio(["sin", "quad", "tri"]), f: sorteio([50, 200, 400, 1000, 2500, 5000]), vpp: sorteio([1, 2, 3, 4, 6, 8]), off: 0 };
  const st = { modo: "livre", forma: "sin", f: 1000, vpp: 4, off: 0, vd: 1, sd: 2e-4, ac: false, pos: 0, trig: 0 };
  const sdTxt = s => s >= 1e-3 ? fmt(s * 1e3) + " ms" : fmt(s * 1e6) + " µs";
  estrutura(el, {
    objetivo: "Primeiro explore o gerador (modo livre). Depois, no modo <b>sinal desconhecido</b>, ajuste V/div e s/div e determine V<sub>pp</sub>, a frequência, a forma e o valor eficaz.",
    controlos: sel("s4-modo", "Modo", [["livre", "Livre — eu controlo o gerador"], ["desc", "Sinal desconhecido (tarefa)"]], "livre")
      + `<div id="s4-gen" class="d-grid gap-2"><div class="eyebrow">Gerador (AFG-2225)</div>${sel("s4-forma", "Forma de onda", [["sin", "Sinusoidal"], ["quad", "Quadrada"], ["tri", "Triangular"]], "sin")}
         ${sel("s4-f", "Frequência", [50, 100, 200, 500, 1000, 2000, 5000, 10000].map(f => [f, f >= 1000 ? fmt(f / 1000) + " kHz" : f + " Hz"]), 1000)}
         ${slider("s4-vpp", "Amplitude V<sub>pp</sub>", 0.2, 10, 0.2, 4, "V")}${slider("s4-off", "Offset", -3, 3, 0.5, 0, "V")}</div>
       <div class="eyebrow">Osciloscópio (GDS-2102E) · CH1</div>
       <div class="row g-2"><div class="col-6">${sel("s4-vd", "V/div", VD.map(x => [x, x < 1 ? fmt(x * 1000) + " mV" : x + " V"]), 1)}</div><div class="col-6">${sel("s4-sd", "Tempo/div", SD.map(x => [x, sdTxt(x)]), 2e-4)}</div></div>
       <div class="row g-2"><div class="col-6">${sel("s4-ac", "Acoplamento", [["dc", "DC"], ["ac", "AC"]], "dc")}</div><div class="col-6">${slider("s4-pos", "Posição", -4, 4, 0.5, 0, "div")}</div></div>
       ${slider("s4-trig", "Nível de trigger", -5, 5, 0.1, 0, "V")}`,
    tarefa: `<p class="small mb-1">Só no modo «sinal desconhecido».</p>` + campo("s4-rvpp", "V<sub>pp</sub>", "V") + campo("s4-rf", "Frequência", "Hz") + campo("s4-rvef", "Valor eficaz", "V") + sel("s4-rforma", "Forma de onda", [["", "— escolha —"], ["sin", "Sinusoidal"], ["quad", "Quadrada"], ["tri", "Triangular"]], ""),
    leituras: `<div class="d-flex gap-3 flex-wrap align-items-center"><div><div class="small txt-muted">Multímetro TRMS (V~)</div><div class="lcd" id="s4-lcd">—</div></div><div class="small" id="s4-info"></div></div>`
  });
  const sinal = () => st.modo === "desc" ? oculto : st;
  const val = (s, t) => { const ph = (t * s.f) % 1, A = s.vpp / 2; const b = s.forma === "sin" ? Math.sin(2 * Math.PI * ph) : s.forma === "quad" ? (ph < 0.5 ? 1 : -1) : (ph < 0.25 ? 4 * ph : ph < 0.75 ? 2 - 4 * ph : 4 * ph - 4); return A * b + s.off; };
  const g = criarP5($("#tela", el), 0.62, (p, C) => {
    const W = p.width, H = p.height, s = sinal(), m = 14, dw = (W - 2 * m) / 10, dh = (H - 2 * m - 18) / 8, x0 = m, y0 = m, cy = y0 + 4 * dh;
    p.noStroke(); p.fill(cssVar("--scope-bg")); p.rect(0, 0, W, H, 8);
    p.stroke(cssVar("--scope-grid")); p.strokeWeight(1);
    for (let i = 0; i <= 10; i++) p.line(x0 + i * dw, y0, x0 + i * dw, y0 + 8 * dh); for (let j = 0; j <= 8; j++) p.line(x0, y0 + j * dh, x0 + 10 * dw, y0 + j * dh);
    for (let i = 0; i <= 50; i++) p.line(x0 + i * dw / 5, cy - 3, x0 + i * dw / 5, cy + 3); for (let j = 0; j <= 40; j++) p.line(x0 + 5 * dw - 3, y0 + j * dh / 5, x0 + 5 * dw + 3, y0 + j * dh / 5);
    const off = st.ac ? 0 : s.off, tl = st.trig;
    // trigger: procura um instante com flanco ascendente que cruze o nível
    let t0 = 0, trig = false; const T = 1 / s.f;
    for (let k = 0; k < 400; k++) { const a = val(s, k * T / 400) - s.off + off, b = val(s, (k + 1) * T / 400) - s.off + off; if (a < tl && b >= tl) { t0 = (k + 1) * T / 400; trig = true; break; } }
    p.stroke(cssVar("--scope-tr1")); p.strokeWeight(2); p.noFill(); p.beginShape();
    const N = Math.round(10 * dw);
    for (let i = 0; i <= N; i++) { const t = t0 + i / N * 10 * st.sd; let y = (val(s, t) - s.off + off) / st.vd + st.pos; y = Math.max(-4.3, Math.min(4.3, y)); p.vertex(x0 + i * 10 * dw / N, cy - y * dh); }
    p.endShape();
    p.noStroke(); p.fill(cssVar("--scope-tr1")); p.textSize(14); p.textAlign(p.LEFT, p.CENTER);
    p.text(`CH1 ${st.vd < 1 ? fmt(st.vd * 1000) + " mV" : st.vd + " V"}/div  ${st.ac ? "AC" : "DC"}`, x0 + 4, H - 10);
    p.fill("#9FD8C8"); p.textAlign(p.RIGHT, p.CENTER); p.text(`${sdTxt(st.sd)}/div   Trig ${trig ? "✓" : "?"} ${fmt(tl, 2)} V`, W - m, H - 10);
    p.fill(cssVar("--scope-tr1")); p.triangle(x0 - 2, cy - st.pos * dh - 5, x0 - 2, cy - st.pos * dh + 5, x0 + 6, cy - st.pos * dh);
  });
  const trms = (s) => { const A = s.vpp / 2; const ac = s.forma === "sin" ? A / Math.SQRT2 : s.forma === "quad" ? A : A / Math.sqrt(3); return ac; };
  const upd = () => {
    st.modo = $("#s4-modo", el).value; st.forma = $("#s4-forma", el).value; st.f = +$("#s4-f", el).value; st.vpp = +$("#s4-vpp", el).value; st.off = +$("#s4-off", el).value;
    st.vd = +$("#s4-vd", el).value; st.sd = +$("#s4-sd", el).value; st.ac = $("#s4-ac", el).value === "ac"; st.pos = +$("#s4-pos", el).value; st.trig = +$("#s4-trig", el).value;
    $("#s4-vpp-v", el).textContent = fmt(st.vpp) + " V"; $("#s4-off-v", el).textContent = fmt(st.off) + " V"; $("#s4-pos-v", el).textContent = fmt(st.pos) + " div"; $("#s4-trig-v", el).textContent = fmt(st.trig) + " V";
    $("#s4-gen", el).classList.toggle("bloqueado", st.modo === "desc");
    $("#s4-lcd", el).textContent = st.modo === "desc" ? "— — —" : fmt(trms(st), 3) + " V";
    $("#s4-info", el).innerHTML = st.modo === "desc" ? "No modo de tarefa o multímetro está tapado: calcule o valor eficaz a partir do osciloscópio." : `Período T = ${sdTxt(1 / st.f)} · ocupa ${fmt(1 / st.f / st.sd, 2)} divisões`;
    g.redraw();
  };
  el.querySelectorAll("select,input[type=range]").forEach(x => x.addEventListener("input", upd)); upd();
  ligarRegisto(el, ctx, () => {
    if (st.modo !== "desc") aviso("Mude para o modo «sinal desconhecido» para fazer a tarefa.", "info");
    const checks = [{ rot: "V<sub>pp</sub> (±5 %)", ok: perto(v(el, "s4-rvpp"), oculto.vpp, 0.05) }, { rot: "Frequência (±5 %)", ok: perto(v(el, "s4-rf"), oculto.f, 0.05) },
                    { rot: "Forma de onda", ok: $("#s4-rforma", el).value === oculto.forma }, { rot: "Valor eficaz (±5 %)", ok: perto(v(el, "s4-rvef"), trms(oculto), 0.05), dica: "seno: V<sub>p</sub>/√2; quadrada: V<sub>p</sub>; triangular: V<sub>p</sub>/√3" }];
    const n = verificar(el, checks); return { pontos: n, max: 4, respostas: { oculto } };
  });
  return () => g.remove();
}

// ============================================================ S5 — Associações
function S5(el, ctx) {
  const tipos = ["serie", "paralelo", "misto"]; let k = 0; const acertos = [];
  let ex;
  const novo = () => { const tipo = tipos[k % 3]; const R = [0, 1, 2].map(() => sorteio(E12) * sorteio([10, 100])).map(x => Math.round(x * 10) / 10); const U = sorteio([12, 24]);
    let Rt; if (tipo === "serie") Rt = R[0] + R[1] + R[2]; else if (tipo === "paralelo") Rt = 1 / (1 / R[0] + 1 / R[1] + 1 / R[2]); else Rt = R[0] + R[1] * R[2] / (R[1] + R[2]);
    ex = { tipo, R, U, Rt, I: U / Rt, ver: false }; };
  novo();
  estrutura(el, {
    objetivo: "Para cada circuito (série, paralelo e misto), calcule a <b>resistência total</b> e a <b>corrente fornecida pela fonte</b>. Depois veja as tensões e correntes em cada resistência.",
    controlos: `<div id="s5-info"></div><div class="d-flex gap-2 flex-wrap"><button class="btn btn-sm btn-outline-secondary" id="s5-ver">Mostrar todos os valores</button><button class="btn btn-sm btn-outline-primary" id="s5-novo">Circuito seguinte</button></div>`,
    tarefa: campo("s5-rt", "R<sub>t</sub>", "Ω") + campo("s5-i", "I fornecida pela fonte", "mA")
  });
  const g = criarP5($("#tela", el), 0.55, (p, C) => {
    const W = p.width, H = p.height, x0 = 60, yT = 50, yB = H - 50, { tipo, R, U, I } = ex, sh = ex.ver;
    D.src(p, x0, yB, yT, U + " V", C);
    if (tipo === "serie") {
      const xs = [x0, W * .33, W * .6, W * .85]; D.wire(p, x0, yT, xs[1] - 50, yT);
      D.res(p, xs[1] - 50, yT, xs[1] + 50, yT, "R1 = " + ohms(R[0]) + (sh ? `  ${fmt(R[0] * I, 3)} V` : ""), C, C.uc2); D.wire(p, xs[1] + 50, yT, xs[2] - 50, yT);
      D.res(p, xs[2] - 50, yT, xs[2] + 50, yT, "R2 = " + ohms(R[1]) + (sh ? `  ${fmt(R[1] * I, 3)} V` : ""), C, C.uc2); D.wire(p, xs[2] + 50, yT, xs[3], yT);
      D.res(p, xs[3], yT, xs[3], yB, "R3 = " + ohms(R[2]) + (sh ? `\n${fmt(R[2] * I, 3)} V` : ""), C, C.uc2); D.wire(p, xs[3], yB, x0, yB);
    } else if (tipo === "paralelo") {
      const xs = [W * .38, W * .6, W * .82]; D.wire(p, x0, yT, xs[2], yT); D.wire(p, x0, yB, xs[2], yB);
      xs.forEach((x, i) => { D.res(p, x, yT, x, yB, `R${i + 1} = ${ohms(R[i])}` + (sh ? `\n${fmt(U / R[i] * 1000, 3)} mA` : ""), C, C.uc2); D.dot(p, x, yT, C); D.dot(p, x, yB, C); });
    } else {
      const xa = W * .5, xb = W * .68, xc = W * .86, Rp = R[1] * R[2] / (R[1] + R[2]), Up = U * Rp / (R[0] + Rp);
      D.wire(p, x0, yT, xa - 60, yT); D.res(p, xa - 60, yT, xa + 20, yT, "R1 = " + ohms(R[0]) + (sh ? `  ${fmt(U - Up, 3)} V` : ""), C, C.uc2); D.wire(p, xa + 20, yT, xc, yT);
      D.res(p, xb, yT, xb, yB, "R2 = " + ohms(R[1]) + (sh ? `\n${fmt(Up / R[1] * 1000, 3)} mA` : ""), C, C.uc2); D.res(p, xc, yT, xc, yB, "R3 = " + ohms(R[2]) + (sh ? `\n${fmt(Up / R[2] * 1000, 3)} mA` : ""), C, C.uc2);
      D.wire(p, xc, yB, x0, yB); D.dot(p, xb, yT, C); D.dot(p, xb, yB, C);
      if (sh) D.txt(p, `U paralelo = ${fmt(Up, 3)} V`, xb + 10, H - 18, C, "left", 15, C.acc);
    }
    if (sh) D.txt(p, `Rt = ${fmt(ex.Rt, 4)} Ω   I = ${fmt(I * 1000, 4)} mA`, x0 + 30, 20, C, "left", 16, C.acc);
  });
  const info = () => { $("#s5-info", el).innerHTML = `<div>Circuito ${k % 3 + 1} de 3: <b>${{ serie: "série", paralelo: "paralelo", misto: "misto (R1 + R2 // R3)" }[ex.tipo]}</b></div><div class="small txt-muted">Certos até agora: ${acertos.filter(Boolean).length / 1}</div>`; };
  $("#s5-ver", el).onclick = () => { ex.ver = true; g.redraw(); };
  $("#s5-novo", el).onclick = () => { k++; novo(); $("#s5-rt", el).value = ""; $("#s5-i", el).value = ""; $("#res-tarefa", el).innerHTML = ""; info(); g.redraw(); };
  info();
  ligarRegisto(el, ctx, () => {
    const a = perto(v(el, "s5-rt"), ex.Rt, 0.02), b = perto(v(el, "s5-i"), ex.I * 1000, 0.02);
    acertos[k * 2] = a; acertos[k * 2 + 1] = b;
    const n = verificar(el, [{ rot: "R<sub>t</sub>", ok: a, dica: ex.tipo === "paralelo" ? "1/Rt = Σ 1/Ri" : ex.tipo === "misto" ? "R1 + (R2·R3)/(R2+R3)" : "soma" }, { rot: "I", ok: b, dica: "I = U / Rt (em mA)" }]);
    const tot = acertos.filter(Boolean).length; info();
    return { pontos: tot, max: 6, respostas: { circuitos: k + 1, acertos } };
  });
  return () => g.remove();
}

// ============================================================ S6 — Divisor com carga
function S6(el, ctx) {
  const ESPEC = [{ nome: "Lâmpada 6 V – 0,5 W a partir de 10 V", Vin: 10, Vo: 6, IL: 0.5 / 6 }, { nome: "Rádio 1,5 V – 10 mA a partir de 9 V", Vin: 9, Vo: 1.5, IL: 0.01 },
                 { nome: "Módulo 5 V – 20 mA a partir de 12 V", Vin: 12, Vo: 5, IL: 0.02 }, { nome: "Sensor 3,3 V – 5 mA a partir de 9 V", Vin: 9, Vo: 3.3, IL: 0.005 }];
  const esp = sorteio(ESPEC), RLesp = esp.Vo / esp.IL;
  const st = { Vin: 12, R1: 1000, R2: 1000, RL: 10000, semCarga: false };
  estrutura(el, {
    objetivo: `Explore o efeito da carga num divisor. Depois dimensione R1 e R2 para: <b>${esp.nome}</b> (a carga equivale a ${ohms(RLesp)}), com I<sub>R2</sub> ≈ 10 % de I<sub>L</sub>.`,
    controlos: `<div class="row g-2"><div class="col-4">${campo("s6-vin", "V<sub>in</sub>", "V").replace('placeholder=""', 'value="12"')}</div><div class="col-4">${campo("s6-r1", "R1", "Ω").replace('placeholder=""', 'value="1000"')}</div><div class="col-4">${campo("s6-r2", "R2", "Ω").replace('placeholder=""', 'value="1000"')}</div></div>
      ${slider("s6-rl", "Carga R<sub>L</sub> (escala logarítmica)", 2, 6, 0.01, 4, "")}
      <div class="form-check"><input class="form-check-input" type="checkbox" id="s6-sem"><label class="form-check-label" for="s6-sem">Sem carga (em vazio)</label></div>
      <button class="btn btn-sm btn-outline-secondary" id="s6-esp">Usar a carga da especificação (${ohms(RLesp)})</button>`,
    tarefa: campo("s6-tr1", "R1 dimensionada", "Ω") + campo("s6-tr2", "R2 dimensionada", "Ω"),
    leituras: `<div class="table-responsive"><table class="table table-sm leitura-tab mb-0"><tbody id="s6-tab"></tbody></table></div>`
  });
  const calc = (Vin, R1, R2, RL, sem) => { const Rp = sem ? R2 : R2 * RL / (R2 + RL), Vo = Vin * Rp / (R1 + Rp), Iv = Vin / (R1 + R2); return { Vo, Vv: Vin * R2 / (R1 + R2), IR2: Vo / R2, IL: sem ? 0 : Vo / RL, I: Vin / (R1 + Rp), Iv }; };
  const g = criarP5($("#tela", el), 0.55, (p, C) => {
    const W = p.width, H = p.height, x0 = 50, x1 = W * 0.28, x2 = W * 0.4, yT = 40, yB = H - 40, yM = (yT + yB) / 2, r = calc(st.Vin, st.R1, st.R2, st.RL, st.semCarga);
    D.src(p, x0, yB, yT, fmt(st.Vin) + " V", C); D.wire(p, x0, yT, x1, yT); D.res(p, x1, yT, x1, yM, "R1", C, C.uc2); D.res(p, x1, yM, x1, yB, "R2", C, C.uc2); D.wire(p, x1, yB, x0, yB);
    D.dot(p, x1, yM, C); D.wire(p, x1, yM, x2, yM);
    if (!st.semCarga) { D.res(p, x2, yM, x2, yB, "RL", C, C.uc3); D.wire(p, x2, yB, x1, yB); D.dot(p, x1, yB, C); }
    D.txt(p, "Vout = " + fmt(r.Vo, 3) + " V", x2 + 6, yM - 16, C, "left", 15, C.acc);
    const gx = W * 0.58, gy = 22, gw = W * 0.38, gh = H - 64; const { X, Y } = D.eixos(p, gx, gy, gw, gh, 100, 1e6, 0, Math.max(1, st.Vin), C, "RL (Ω)", "Vout (V)", true);
    p.noFill(); p.stroke(C.acc); p.beginShape(); for (let e = 2; e <= 6.001; e += 0.04) { const RL = 10 ** e; p.vertex(X(RL), Y(calc(st.Vin, st.R1, st.R2, RL, false).Vo)); } p.endShape();
    p.stroke(C.muted); p.drawingContext.setLineDash([5, 4]); p.line(gx, Y(r.Vv), gx + gw, Y(r.Vv)); p.drawingContext.setLineDash([]);
    if (!st.semCarga) { p.noStroke(); p.fill(C.bad); p.circle(X(st.RL), Y(r.Vo), 10); }
  });
  const upd = () => {
    st.Vin = num($("#s6-vin", el).value) || 0; st.R1 = num($("#s6-r1", el).value) || 1; st.R2 = num($("#s6-r2", el).value) || 1; st.RL = 10 ** +$("#s6-rl", el).value; st.semCarga = $("#s6-sem", el).checked;
    $("#s6-rl-v", el).textContent = ohms(Math.round(st.RL)); const r = calc(st.Vin, st.R1, st.R2, st.RL, st.semCarga);
    $("#s6-tab", el).innerHTML = [["V<sub>out</sub> em vazio", fmt(r.Vv, 4) + " V"], ["V<sub>out</sub> com carga", st.semCarga ? "—" : fmt(r.Vo, 4) + " V"], ["Erro devido à carga", st.semCarga ? "—" : fmt((r.Vo - r.Vv) / r.Vv * 100, 3) + " %"],
      ["I<sub>R2</sub> / I<sub>L</sub>", st.semCarga ? "—" : `${fmt(r.IR2 * 1000, 3)} mA / ${fmt(r.IL * 1000, 3)} mA`], ["P em R1", fmt((st.Vin - r.Vo) * r.I * 1000, 3) + " mW"]].map(([a, b]) => `<tr><th>${a}</th><td class="mono text-end">${b}</td></tr>`).join("");
    g.redraw();
  };
  el.querySelectorAll("#s6-vin,#s6-r1,#s6-r2,#s6-rl,#s6-sem").forEach(x => x.addEventListener("input", upd));
  $("#s6-esp", el).onclick = () => { $("#s6-vin", el).value = String(esp.Vin).replace(".", ","); $("#s6-rl", el).value = Math.log10(RLesp); $("#s6-sem", el).checked = false; upd(); };
  upd();
  ligarRegisto(el, ctx, () => {
    const R1 = v(el, "s6-tr1"), R2 = v(el, "s6-tr2"), r = calc(esp.Vin, R1, R2, RLesp, false);
    const checks = [{ rot: `Tensão na carga ${fmt(esp.Vo)} V ± 5 % (obtido: ${isFinite(r.Vo) ? fmt(r.Vo, 3) : "—"} V)`, ok: perto(r.Vo, esp.Vo, 0.05), dica: "R1 = (V<sub>in</sub> − V<sub>o</sub>)/(I<sub>L</sub> + I<sub>R2</sub>)" },
                    { rot: `I<sub>R2</sub> entre 5 % e 20 % de I<sub>L</sub>`, ok: isFinite(r.IR2) && r.IR2 >= 0.05 * r.IL && r.IR2 <= 0.2 * r.IL, dica: "R2 = V<sub>o</sub> / (0,1·I<sub>L</sub>)" }];
    const n = verificar(el, checks); return { pontos: n, max: 2, respostas: { espec: esp.nome, R1, R2 } };
  });
  return () => g.remove();
}

// ============================================================ S7 — Kirchhoff, sobreposição, Thévenin
function S7(el, ctx) {
  const E1 = sorteio([6, 9, 12]), E2 = sorteio([12, 15, 20]), R1 = sorteio([22, 33, 47]), R2 = sorteio([33, 47, 68]), R3 = sorteio([100, 150, 220]);
  const VA = (E1 / R1 + E2 / R2) / (1 / R1 + 1 / R2 + 1 / R3), I1 = (E1 - VA) / R1, I2 = (E2 - VA) / R2, I3 = VA / R3;
  const VA1 = (E1 / R1) / (1 / R1 + 1 / R2 + 1 / R3), VA2 = (E2 / R2) / (1 / R1 + 1 / R2 + 1 / R3), Vth = (E1 / R1 + E2 / R2) / (1 / R1 + 1 / R2), Rth = R1 * R2 / (R1 + R2);
  const st = { anula: "" };
  estrutura(el, {
    objetivo: "Calcule as três correntes (com o sinal, de acordo com os sentidos arbitrados no esquema) e a tensão V<sub>A</sub>. Depois compare os três métodos.",
    controlos: `<div class="small">Sentidos arbitrados: I1 e I2 sobem nos ramos das fontes em direção a A; I3 desce em R3.</div>
      ${sel("s7-anula", "Visualizar (sobreposição)", [["", "Circuito completo"], ["E2", "Só E1 (E2 substituída por um fio)"], ["E1", "Só E2 (E1 substituída por um fio)"]], "")}
      <button class="btn btn-sm btn-outline-secondary" id="s7-sol">Mostrar as três resoluções</button><div id="s7-solbox" hidden></div>`,
    tarefa: campo("s7-i1", "I1", "mA") + campo("s7-i2", "I2", "mA") + campo("s7-i3", "I3", "mA") + campo("s7-va", "V<sub>A</sub>", "V")
  });
  const g = criarP5($("#tela", el), 0.55, (p, C) => {
    const W = p.width, H = p.height, xa = Math.max(110, W * 0.2), xb = W * 0.52, xc = W - 60, yT = 50, yB = H - 50, yM = (yT + yB) / 2;
    if (st.anula === "E1") D.wire(p, xa, yB, xa, yM + 10); else D.src(p, xa, yB, yM + 10, "E1 = " + E1 + " V", C);
    D.res(p, xa, yM + 10, xa, yT, "", C, C.uc2); D.txt(p, "R1 = " + R1 + " Ω", xa - 14, (yM + yT) / 2, C, "right", 15, C.uc2); D.wire(p, xa, yT, xc, yT);
    D.res(p, xb, yT, xb, yB, "R3 = " + R3 + " Ω", C, C.uc2);
    D.res(p, xc, yT, xc, yM - 10, "", C, C.uc2); D.txt(p, "R2 = " + R2 + " Ω", xc - 12, (yT + yM) / 2, C, "right", 15);
    if (st.anula === "E2") D.wire(p, xc, yM - 10, xc, yB); else { D.src(p, xc, yB, yM - 10, "", C); D.txt(p, "E2 = " + E2 + " V", xc - 22, (yM + yB) / 2, C, "right", 15, C.bad); }
    D.wire(p, xc, yB, xa, yB); D.dot(p, xb, yT, C, "A"); D.dot(p, xb, yB, C); D.txt(p, "B", xb, yB + 14, C, "center", 16);
    p.stroke(C.acc); p.fill(C.acc); const arrow = (x, y, dx, dy, lab) => { p.line(x, y, x + dx, y + dy); const a = Math.atan2(dy, dx); p.triangle(x + dx, y + dy, x + dx - 9 * Math.cos(a - .4), y + dy - 9 * Math.sin(a - .4), x + dx - 9 * Math.cos(a + .4), y + dy - 9 * Math.sin(a + .4)); D.txt(p, lab, x + dx / 2 + 10, y + dy / 2 - 10, C, "left", 15, C.acc); p.stroke(C.acc); };
    arrow(xa + 20, yT - 14, 40, 0, "I1"); arrow(xc - 20, yT - 14, -40, 0, "I2"); arrow(xb - 26, yM - 20, 0, 40, ""); D.txt(p, "I3", xb - 32, yM, C, "right", 15, C.acc); p.stroke(C.ink);
  });
  $("#s7-anula", el).onchange = (e) => { st.anula = e.target.value; g.redraw(); };
  $("#s7-sol", el).onclick = () => { const b = $("#s7-solbox", el); b.hidden = !b.hidden;
    b.innerHTML = `<div class="caixa caixa-res"><div class="caixa-rot">1 · Kirchhoff</div><p class="mono small mb-1">I1 + I2 = I3<br>E1 − R1·I1 − R3·I3 = 0<br>E2 − R2·I2 − R3·I3 = 0</p><p class="small mb-0">I1 = ${fmt(I1 * 1000, 4)} mA · I2 = ${fmt(I2 * 1000, 4)} mA · I3 = ${fmt(I3 * 1000, 4)} mA${I1 < 0 ? " — I1 negativa: E1 recebe corrente (sentido real contrário ao arbitrado)" : ""}</p></div>
      <div class="caixa caixa-res"><div class="caixa-rot">2 · Sobreposição</div><p class="small mb-0">Só E1: V<sub>A</sub>′ = ${fmt(VA1, 4)} V · só E2: V<sub>A</sub>″ = ${fmt(VA2, 4)} V · soma: <b>${fmt(VA1 + VA2, 4)} V</b></p></div>
      <div class="caixa caixa-res"><div class="caixa-rot">3 · Thévenin visto por R3</div><p class="small mb-0">V<sub>Th</sub> = ${fmt(Vth, 4)} V · R<sub>Th</sub> = R1 // R2 = ${fmt(Rth, 4)} Ω → I3 = V<sub>Th</sub>/(R<sub>Th</sub> + R3) = <b>${fmt(Vth / (Rth + R3) * 1000, 4)} mA</b></p></div>`; };
  ligarRegisto(el, ctx, () => {
    const checks = [["s7-i1", I1 * 1000, "I1"], ["s7-i2", I2 * 1000, "I2"], ["s7-i3", I3 * 1000, "I3"], ["s7-va", VA, "V<sub>A</sub>"]].map(([id, alvo, rot]) => ({ rot: rot + " (±2 %, com sinal)", ok: perto(v(el, id), alvo, 0.02) }));
    const n = verificar(el, checks); return { pontos: n, max: 4, respostas: { E1, E2, R1, R2, R3 } };
  });
  return () => g.remove();
}

// ============================================================ S8 — Carga e descarga RC
function S8(el, ctx) {
  const Cx = sorteio([22, 33, 47, 68, 100]) * 1e-6, Rx = 10000;
  const st = { modo: "carga", R: 10000, C: 100e-6, E: 10, desc: false, cur: null };
  estrutura(el, {
    objetivo: "Observe como R e C alteram a velocidade de carga. Na tarefa, com R = 10 kΩ e um <b>condensador desconhecido</b>, use o cursor para medir τ (63,2 % de E) e calcule C.",
    controlos: sel("s8-modo", "Situação", [["carga", "Carga (interruptor fechado em t = 0)"], ["descarga", "Descarga"], ["quad", "Onda quadrada do gerador"]], "carga")
      + `<div class="row g-2"><div class="col-6">${sel("s8-R", "R", [1000, 4700, 10000, 47000, 100000].map(r => [r, ohms(r)]), 10000)}</div><div class="col-6">${sel("s8-C", "C", [1, 10, 22, 47, 100, 470, 1000].map(c => [c * 1e-6, c + " µF"]), 100e-6)}</div></div>`
      + sel("s8-E", "E", [5, 9, 10, 12].map(e => [e, e + " V"]), 10)
      + `<div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="s8-desc"><label class="form-check-label" for="s8-desc">Tarefa: R = 10 kΩ e C desconhecido</label></div>
         <div class="small txt-muted">Clique ou arraste no gráfico para colocar o cursor.</div>`,
    tarefa: campo("s8-tau", "τ medido", "s") + campo("s8-c", "C calculada", "µF"),
    leituras: `<div class="small mono" id="s8-cur" aria-live="polite">Cursor: —</div>`
  });
  const par = () => st.desc ? { R: Rx, C: Cx, E: st.E } : { R: st.R, C: st.C, E: st.E };
  let G = null;
  const g = criarP5($("#tela", el), 0.55, (p, C) => {
    const W = p.width, H = p.height, { R, C: Cc, E } = par(), tau = R * Cc, tmax = st.modo === "quad" ? 20 * tau : 6 * tau;
    const vc = (t) => { if (st.modo === "carga") return E * (1 - Math.exp(-t / tau)); if (st.modo === "descarga") return E * Math.exp(-t / tau);
      const T2 = 5 * tau; let v = 0, tt = 0; while (tt + T2 <= t) { const alto = Math.floor(tt / T2) % 2 === 0; v = alto ? E + (v - E) * Math.exp(-T2 / tau) : v * Math.exp(-T2 / tau); tt += T2; } const alto = Math.floor(tt / T2) % 2 === 0; const d = t - tt; return alto ? E + (v - E) * Math.exp(-d / tau) : v * Math.exp(-d / tau); };
    const gx = 60, gy = 20, gw = W - 90, gh = H - 64; G = { gx, gw, tmax };
    const { X, Y } = D.eixos(p, gx, gy, gw, gh, 0, tmax, 0, E * 1.05, C, "t (s)", "u_C (V)");
    p.noFill(); p.stroke(C.acc); p.strokeWeight(2.5); p.beginShape(); for (let i = 0; i <= 300; i++) { const t = i / 300 * tmax; p.vertex(X(t), Y(vc(t))); } p.endShape();
    if (st.modo !== "quad") { p.stroke(C.uc2); p.strokeWeight(1.5); p.beginShape(); for (let i = 0; i <= 300; i++) { const t = i / 300 * tmax; const ic = Math.exp(-t / tau); p.vertex(X(t), Y(E * ic)); } p.endShape(); D.txt(p, "i (relativa)", X(tmax * 0.75), Y(E * 0.12), C, "left", 14, C.uc2); }
    if (!st.desc && st.modo === "carga") { p.stroke(C.muted); p.drawingContext.setLineDash([4, 4]); p.line(X(tau), Y(0), X(tau), Y(0.632 * E)); p.line(gx, Y(0.632 * E), X(tau), Y(0.632 * E)); p.drawingContext.setLineDash([]); D.txt(p, "τ", X(tau) + 4, Y(0) - 10, C, "left", 15, C.muted); }
    if (st.cur !== null) { const t = st.cur * tmax; p.stroke(C.bad); p.strokeWeight(1.5); p.line(X(t), gy, X(t), gy + gh); p.noStroke(); p.fill(C.bad); p.circle(X(t), Y(vc(t)), 8);
      $("#s8-cur", el).textContent = `Cursor: t = ${fmt(t, 4)} s · u_C = ${fmt(vc(t), 4)} V (${fmt(vc(t) / E * 100, 3)} % de E)`; }
    p.strokeWeight(2);
  }, { handlers: (p) => ({ mousePressed: () => mover(p), mouseDragged: () => mover(p) }) });
  function mover(p) { if (!G || p.mouseY < 0 || p.mouseY > p.height || p.mouseX < G.gx || p.mouseX > G.gx + G.gw) return; st.cur = (p.mouseX - G.gx) / G.gw; p.redraw(); }
  const upd = () => { st.modo = $("#s8-modo", el).value; st.R = +$("#s8-R", el).value; st.C = +$("#s8-C", el).value; st.E = +$("#s8-E", el).value; st.desc = $("#s8-desc", el).checked;
    $("#s8-R", el).disabled = $("#s8-C", el).disabled = st.desc; if (st.desc) $("#s8-modo", el).value = st.modo = "carga"; g.redraw(); };
  el.querySelectorAll("#s8-modo,#s8-R,#s8-C,#s8-E,#s8-desc").forEach(x => x.addEventListener("change", upd)); upd();
  ligarRegisto(el, ctx, () => {
    const tau = Rx * Cx, checks = [{ rot: "τ (±5 %)", ok: perto(v(el, "s8-tau"), tau, 0.05), dica: "instante em que u_C = 63,2 % de E" }, { rot: "C (±5 %)", ok: perto(v(el, "s8-c"), Cx * 1e6, 0.05), dica: "C = τ / R" }];
    const n = verificar(el, checks); return { pontos: n, max: 2, respostas: { Cx } };
  });
  return () => g.remove();
}

// ============================================================ S9 — Gerador real
function S9(el, ctx) {
  const Et = sorteio([4.5, 9, 12]), rt = sorteio([0.5, 1, 1.5, 2]);
  const st = { E: 12, r: 1, RL: 5 };
  estrutura(el, {
    objetivo: `Veja como a tensão aos terminais desce com a corrente e onde a potência na carga é máxima. Tarefa: para um gerador com <b>E = ${fmt(Et)} V</b> e <b>r = ${fmt(rt)} Ω</b>, responda às três perguntas.`,
    controlos: slider("s9-E", "f.e.m. E", 1, 24, 0.5, 12, "V") + slider("s9-r", "Resistência interna r", 0.1, 5, 0.1, 1, "Ω") + slider("s9-RL", "Carga R<sub>L</sub> (log)", -1, 2, 0.01, 0.7, "Ω"),
    tarefa: campo("s9-icc", "Corrente de curto-circuito (R<sub>L</sub> = 0)", "A") + campo("s9-rl", "R<sub>L</sub> para potência máxima na carga", "Ω") + campo("s9-eta", "Rendimento nessa situação", "%"),
    leituras: `<div class="table-responsive"><table class="table table-sm leitura-tab mb-0"><tbody id="s9-tab"></tbody></table></div>`
  });
  const g = criarP5($("#tela", el), 0.5, (p, C) => {
    const W = p.width, H = p.height, { E, r, RL } = st, I = E / (r + RL), U = E - r * I;
    const g1 = D.eixos(p, 60, 20, W * 0.38, H - 64, 0, E / r, 0, E, C, "I (A)", "U (V)");
    p.stroke(C.acc); p.line(g1.X(0), g1.Y(E), g1.X(E / r), g1.Y(0)); p.noStroke(); p.fill(C.bad); p.circle(g1.X(I), g1.Y(U), 10);
    const x2 = W * 0.56, g2 = D.eixos(p, x2, 20, W * 0.4, H - 64, 0.1, 100, 0, E * E / (4 * r) * 1.1, C, "RL (Ω)", "P útil (W)", true);
    p.noFill(); p.stroke(C.uc2); p.beginShape(); for (let e = -1; e <= 2.001; e += 0.03) { const R = 10 ** e, i = E / (r + R); p.vertex(g2.X(R), g2.Y(i * i * R)); } p.endShape();
    p.stroke(C.muted); p.drawingContext.setLineDash([4, 4]); p.line(g2.X(r), 20, g2.X(r), H - 44); p.drawingContext.setLineDash([]);
    p.noStroke(); p.fill(C.bad); p.circle(g2.X(RL), g2.Y(I * I * RL), 10); p.stroke(C.ink);
  });
  const upd = () => { st.E = +$("#s9-E", el).value; st.r = +$("#s9-r", el).value; st.RL = 10 ** +$("#s9-RL", el).value;
    $("#s9-E-v", el).textContent = fmt(st.E) + " V"; $("#s9-r-v", el).textContent = fmt(st.r) + " Ω"; $("#s9-RL-v", el).textContent = fmt(st.RL, 3) + " Ω";
    const I = st.E / (st.r + st.RL), U = st.E - st.r * I;
    $("#s9-tab", el).innerHTML = [["I", fmt(I, 4) + " A"], ["U = E − r·I", fmt(U, 4) + " V"], ["P útil (U·I)", fmt(U * I, 4) + " W"], ["P perdida (r·I²)", fmt(st.r * I * I, 4) + " W"], ["Rendimento η", fmt(U / st.E * 100, 3) + " %"]].map(([a, b]) => `<tr><th>${a}</th><td class="mono text-end">${b}</td></tr>`).join("");
    g.redraw(); };
  el.querySelectorAll("input[type=range]").forEach(x => x.addEventListener("input", upd)); upd();
  ligarRegisto(el, ctx, () => {
    const checks = [{ rot: "Corrente de curto-circuito", ok: perto(v(el, "s9-icc"), Et / rt, 0.02), dica: "I = E / r" }, { rot: "R<sub>L</sub> para potência máxima", ok: perto(v(el, "s9-rl"), rt, 0.02), dica: "R<sub>L</sub> = r" }, { rot: "Rendimento", ok: perto(v(el, "s9-eta"), 50, 0.02), dica: "U = E/2" }];
    const n = verificar(el, checks); return { pontos: n, max: 3, respostas: { Et, rt } };
  });
  return () => g.remove();
}

const SIMS = { S1, S2, S3, S4, S5, S6, S7, S8, S9 };
export function montarSimulador(id, el, ctx) {
  if (typeof p5 === "undefined") { el.innerHTML = `<div class="vazio">A biblioteca p5.js não carregou. Verifique a ligação à Internet ou os ficheiros em assets/vendor.</div>`; return () => {}; }
  return SIMS[id](el, ctx);
}
