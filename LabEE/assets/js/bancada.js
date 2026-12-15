// Fichas de bancada (Sala E3) e atividades guiadas (Tinkercad / Multisim).
import { EQUIPAMENTOS, SEGURANCA, SIMULADORES } from "../../data/lab.js";
import { esc, icon, fmt, num, perto, aviso, janela, lerFicheiroTexto, dataPt, cssVar, $, $$ } from "./ui.js";

const est = s => `<span class="estado estado-${s}">${{ rascunho: "rascunho", submetida: "submetida ao professor", validada: "validada", a_corrigir: "a corrigir" }[s] || s}</span>`;
const pill = uc => `<span class="uc-pill uc-${uc}">${uc}</span>`;

async function submissaoAtual(S, atividade) {
  if (S.user?.papel !== "aluno") return null;
  const l = await S.db.submissoes({ alunoId: S.user.id, atividade });
  return l.sort((a, b) => (b.atualizado || "").localeCompare(a.atualizado || ""))[0] || null;
}

// leitura de CSV (ex.: exportado pelo FlukeView Forms): devolve as colunas numéricas
export function lerCSV(txt) {
  const linhas = txt.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const sep = (linhas[0].match(/;/g) || []).length >= (linhas[0].match(/,/g) || []).length && linhas[0].includes(";") ? ";" : linhas.some(l => l.includes("\t")) ? "\t" : ",";
  const rows = linhas.map(l => l.split(sep).map(c => c.replace(/^"|"$/g, "").trim()));
  const nums = rows.map(r => r.map(c => num(c.replace(/\s*(V|A|Ω|ohm|mA|s)$/i, "")))).filter(r => r.some(x => isFinite(x)));
  const ncol = Math.max(0, ...nums.map(r => r.length));
  const cols = []; for (let c = 0; c < ncol; c++) { const col = nums.map(r => r[c]); if (col.filter(isFinite).length >= Math.max(1, col.length * 0.6)) cols.push(col.filter(isFinite)); }
  return cols;
}

// ------------------------------------------------------------------ tabelas de medição
export function tabelaHTML(b, d) {
  const T = b.tabela, inst = `<option value="">—</option>` + EQUIPAMENTOS.map(e => `<option value="${e.id}">${esc(e.nome.split(" (")[0].replace("Multímetro digital ", "").replace("Multímetro de bancada ", ""))}</option>`).join("");
  const iv = (k, ph = "") => `<input class="form-control form-control-sm" data-k="${k}" value="${esc(d?.[k] ?? "")}" placeholder="${ph}" inputmode="decimal" aria-label="${k}">`;
  if (T.tipo === "ohm") {
    return `<div class="table-responsive"><table class="table table-sm tab-med align-middle"><thead><tr><th>U fonte (V)</th><th>1 kΩ: U (V)</th><th>1 kΩ: I (mA)</th><th>R = U/I</th><th>470 Ω: U (V)</th><th>470 Ω: I (mA)</th><th>R = U/I</th></tr></thead><tbody>
      ${T.linhas.map((u, i) => `<tr><td class="calc">${u}</td><td>${iv(`a${i}u`)}</td><td>${iv(`a${i}i`)}</td><td class="calc" data-c="a${i}"></td><td>${iv(`b${i}u`)}</td><td>${iv(`b${i}i`)}</td><td class="calc" data-c="b${i}"></td></tr>`).join("")}</tbody></table></div>
      <div class="row g-3"><div class="col-lg-7"><div class="painel p-2"><canvas id="graf" height="220" aria-label="Gráfico U = f(I)"></canvas></div></div><div class="col-lg-5"><div id="ajuste" class="small"></div></div></div>`;
  }
  if (T.tipo === "comparacao") {
    return `<div class="table-responsive"><table class="table table-sm tab-med align-middle"><thead><tr><th>Grandeza</th><th>Previsto</th><th>Simulado</th><th>Medido</th><th>Instrumento</th><th>Erro abs.</th><th>Erro rel.</th></tr></thead><tbody>
      ${T.grandezas.map(([g, u], i) => `<tr><td>${g} <span class="txt-muted">(${u})</span></td><td>${iv(`p${i}`)}</td><td>${iv(`s${i}`)}</td><td>${iv(`m${i}`)}</td><td><select class="form-select form-select-sm" data-k="i${i}" aria-label="Instrumento">${inst}</select></td><td class="calc" data-c="ea${i}"></td><td class="calc" data-c="er${i}"></td></tr>`).join("")}</tbody></table></div>
      <div class="small txt-muted">Erro em relação ao valor previsto: Δ = |medido − previsto|; ε = Δ / |previsto| × 100 %.</div>`;
  }
  if (T.tipo === "repeticoes") {
    return `<div class="row g-2 mb-2"><div class="col-sm-6"><label class="form-label small" for="ref">Valor de referência (Fluke 8808A)</label><div class="input-group input-group-sm"><input class="form-control mono" id="ref" data-k="ref" value="${esc(d?.ref ?? "")}" inputmode="decimal"><span class="input-group-text">${T.unid}</span></div></div></div>
      <div class="table-responsive"><table class="table table-sm tab-med align-middle"><thead><tr><th>Medição</th><th>Valor (${T.unid})</th><th>Instrumento</th><th>Desvio à média</th></tr></thead><tbody>
      ${Array.from({ length: T.n }, (_, i) => `<tr><td class="calc">${i + 1}</td><td>${iv(`r${i}`)}</td><td><select class="form-select form-select-sm" data-k="i${i}" aria-label="Instrumento">${inst}</select></td><td class="calc" data-c="d${i}"></td></tr>`).join("")}</tbody></table></div><div id="estat" class="small"></div>`;
  }
  if (T.tipo === "componentes") {
    return `<div class="table-responsive"><table class="table table-sm tab-med align-middle"><thead><tr><th>Ref.</th><th>Tipo</th><th>Marcação lida</th><th>Nominal</th><th>Tol. (%)</th><th>Medido</th><th>Dentro?</th></tr></thead><tbody>
      ${Array.from({ length: T.n }, (_, i) => `<tr><td class="calc">${i + 1}</td><td><select class="form-select form-select-sm" data-k="t${i}" aria-label="Tipo"><option value="">—</option><option>Resistência 4 anéis</option><option>Resistência 5 anéis</option><option>Resistência SMD</option><option>Condensador cerâmico</option><option>Condensador poliéster</option><option>Condensador eletrolítico</option></select></td>
        <td><input class="form-control form-control-sm" data-k="c${i}" value="${esc(d?.["c" + i] ?? "")}" aria-label="Marcação"></td><td>${iv(`n${i}`, "4,7k")}</td><td>${iv(`o${i}`, "5")}</td><td>${iv(`m${i}`, "4,65k")}</td><td class="calc" data-c="ok${i}"></td></tr>`).join("")}</tbody></table></div>
      <div class="small txt-muted">Pode escrever os valores com prefixos: 4,7k · 100µ · 22n · 1M (a mesma unidade no nominal e no medido).</div>`;
  }
  if (T.tipo === "rc") {
    return `<div class="row g-2 mb-2"><div class="col-sm-4"><label class="form-label small" for="E">E (V)</label><input class="form-control form-control-sm mono" id="E" data-k="E" value="${esc(d?.E ?? T.E)}" inputmode="decimal"></div></div>
      <div class="table-responsive"><table class="table table-sm tab-med align-middle"><thead><tr><th>t (s)</th><th>u<sub>C</sub> (V)</th><th>% de E</th></tr></thead><tbody>
      ${Array.from({ length: T.linhas + 1 }, (_, i) => `<tr><td>${iv(`t${i}`, String(i))}</td><td>${iv(`v${i}`)}</td><td class="calc" data-c="pc${i}"></td></tr>`).join("")}</tbody></table></div>
      <div class="row g-3"><div class="col-lg-7"><div class="painel p-2"><canvas id="graf" height="220" aria-label="Gráfico u_C(t)"></canvas></div></div><div class="col-lg-5"><div id="ajuste" class="small"></div></div></div>`;
  }
}

export function calcular(b, raiz, chart) {
  const T = b.tabela, g = k => num(raiz.querySelector(`[data-k="${k}"]`)?.value), put = (c, h) => { const x = raiz.querySelector(`[data-c="${c}"]`); if (x) x.innerHTML = h; };
  if (T.tipo === "ohm") {
    const series = [["a", 1000], ["b", 470]].map(([s, Rn]) => {
      const pts = T.linhas.map((_, i) => ({ u: g(`${s}${i}u`), i: g(`${s}${i}i`) })).filter(p => isFinite(p.u) && isFinite(p.i));
      T.linhas.forEach((_, i) => { const u = g(`${s}${i}u`), I = g(`${s}${i}i`); put(`${s}${i}`, isFinite(u) && isFinite(I) && I ? fmt(u / (I / 1000), 4) + " Ω" : ""); });
      // ajuste pela origem: R = Σ(U·I) / Σ(I²)
      const sx = pts.reduce((a, p) => a + (p.i / 1000) ** 2, 0), sxy = pts.reduce((a, p) => a + p.u * p.i / 1000, 0);
      return { s, Rn, pts, R: sx ? sxy / sx : NaN };
    });
    $("#ajuste", raiz).innerHTML = series.map(s => `<div class="painel p-2 mb-2"><b>${s.Rn === 1000 ? "1 kΩ" : "470 Ω"}</b>: declive (ajuste pela origem) = <span class="mono">${isFinite(s.R) ? fmt(s.R, 4) + " Ω" : "—"}</span>${isFinite(s.R) ? ` · desvio ao nominal: <span class="mono">${fmt((s.R - s.Rn) / s.Rn * 100, 3)} %</span>` : ""}</div>`).join("");
    if (chart) { chart.data.datasets[0].data = series[0].pts.map(p => ({ x: p.i, y: p.u })); chart.data.datasets[1].data = series[1].pts.map(p => ({ x: p.i, y: p.u })); chart.update("none"); }
  } else if (T.tipo === "comparacao") {
    T.grandezas.forEach((_, i) => { const p = g(`p${i}`), m = g(`m${i}`); if (isFinite(p) && isFinite(m)) { const ea = Math.abs(m - p); put(`ea${i}`, fmt(ea, 4)); put(`er${i}`, p ? fmt(ea / Math.abs(p) * 100, 3) + " %" : "—"); } else { put(`ea${i}`, ""); put(`er${i}`, ""); } });
  } else if (T.tipo === "repeticoes") {
    const xs = Array.from({ length: T.n }, (_, i) => g(`r${i}`)), ok = xs.filter(isFinite), n = ok.length, med = n ? ok.reduce((a, x) => a + x, 0) / n : NaN;
    const sd = n > 1 ? Math.sqrt(ok.reduce((a, x) => a + (x - med) ** 2, 0) / (n - 1)) : NaN, ref = g("ref");
    xs.forEach((x, i) => put(`d${i}`, isFinite(x) && isFinite(med) ? fmt(x - med, 4) : ""));
    $("#estat", raiz).innerHTML = `<div class="painel p-2">Média: <span class="mono">${fmt(med, 5)} ${T.unid}</span> · desvio padrão: <span class="mono">${fmt(sd, 4)} ${T.unid}</span>${isFinite(ref) && isFinite(med) ? ` · erro da média face à referência: <span class="mono">${fmt((med - ref) / ref * 100, 3)} %</span>` : ""}</div>`;
  } else if (T.tipo === "componentes") {
    for (let i = 0; i < T.n; i++) { const nn = g(`n${i}`), t = g(`o${i}`), m = g(`m${i}`);
      if (isFinite(nn) && isFinite(t) && isFinite(m)) { const ok = Math.abs(m - nn) <= nn * t / 100; put(`ok${i}`, `<span style="color:var(${ok ? "--ok" : "--bad"})">${ok ? "✔ sim" : "✘ não"}</span> <span class="txt-muted">(${fmt((m - nn) / nn * 100, 3)} %)</span>`); } else put(`ok${i}`, ""); }
  } else if (T.tipo === "rc") {
    const E = g("E"), pts = [];
    for (let i = 0; i <= T.linhas; i++) { let t = g(`t${i}`); if (!isFinite(t)) t = i; const v = g(`v${i}`); if (isFinite(v)) { pts.push({ x: t, y: v }); put(`pc${i}`, isFinite(E) && E ? fmt(v / E * 100, 3) + " %" : ""); } else put(`pc${i}`, ""); }
    let tau = NaN; const alvo = 0.632 * E;
    for (let k = 1; k < pts.length; k++) if (pts[k - 1].y < alvo && pts[k].y >= alvo) { tau = pts[k - 1].x + (alvo - pts[k - 1].y) / (pts[k].y - pts[k - 1].y) * (pts[k].x - pts[k - 1].x); break; }
    $("#ajuste", raiz).innerHTML = `<div class="painel p-2">63,2 % de E = <span class="mono">${fmt(alvo, 4)} V</span><br>τ experimental (interpolação): <span class="mono">${isFinite(tau) ? fmt(tau, 4) + " s" : "—"}</span></div>`;
    if (chart) { chart.data.datasets[0].data = pts; chart.update("none"); }
  }
}

function criarGrafico(b, raiz) {
  const cv = raiz.querySelector("#graf"); if (!cv || typeof Chart === "undefined") return null;
  const ink = cssVar("--ink"), line = cssVar("--line");
  const base = { animation: false, responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: ink } } },
    scales: { x: { type: "linear", ticks: { color: ink }, grid: { color: line } }, y: { ticks: { color: ink }, grid: { color: line }, beginAtZero: true } } };
  cv.parentElement.style.height = "260px";
  if (b.tabela.tipo === "ohm") {
    base.scales.x.title = { display: true, text: "I (mA)", color: ink }; base.scales.y.title = { display: true, text: "U (V)", color: ink };
    return new Chart(cv, { type: "scatter", data: { datasets: [{ label: "1 kΩ", data: [], backgroundColor: cssVar("--uc1"), showLine: true, borderColor: cssVar("--uc1") }, { label: "470 Ω", data: [], backgroundColor: cssVar("--uc2"), showLine: true, borderColor: cssVar("--uc2") }] }, options: base });
  }
  base.scales.x.title = { display: true, text: "t (s)", color: ink }; base.scales.y.title = { display: true, text: "u_C (V)", color: ink };
  return new Chart(cv, { type: "scatter", data: { datasets: [{ label: "u_C(t)", data: [], backgroundColor: cssVar("--accent"), borderColor: cssVar("--accent"), showLine: true }] }, options: base });
}

function aplicarCSV(b, raiz, cols) {
  const T = b.tabela, set = (k, v) => { const e = raiz.querySelector(`[data-k="${k}"]`); if (e && isFinite(v)) e.value = String(+v.toPrecision(6)).replace(".", ","); };
  if (!cols.length) throw new Error("Não encontrei colunas numéricas no ficheiro.");
  if (T.tipo === "rc") { const [a, bb] = cols.length >= 2 ? [cols[0], cols[1]] : [null, cols[0]]; bb.slice(0, T.linhas + 1).forEach((v, i) => { set(`v${i}`, v); if (a) set(`t${i}`, a[i]); }); }
  else if (T.tipo === "repeticoes") cols[cols.length - 1].slice(0, T.n).forEach((v, i) => set(`r${i}`, v));
  else if (T.tipo === "comparacao") cols[cols.length - 1].slice(0, T.grandezas.length).forEach((v, i) => set(`m${i}`, v));
  else if (T.tipo === "ohm" && cols.length >= 2) cols[0].slice(0, T.linhas.length).forEach((v, i) => { set(`a${i}u`, v); set(`a${i}i`, cols[1][i]); });
  else throw new Error("Este tipo de tabela precisa de duas colunas (U e I).");
}

// ------------------------------------------------------------------ ficha de bancada
export async function vistaLab(el, b, S, fechada) {
  const sub = await submissaoAtual(S, "lab-" + b.id);
  const d = sub?.dados || {}, fotos = [...(sub?.ficheiros || [])];
  const so = sub && ["validada"].includes(sub.estado);
  const f = fechada("lab-" + b.id);
  const sim = SIMULADORES.find(s => s.id === b.sim);
  el.innerHTML = `<div class="mod-cab mb-3 uc-${b.uc}" style="--c:var(--c)"><div class="d-flex flex-wrap gap-3 align-items-center"><div class="k">${b.id.replace("-", ".")}</div>
      <div class="me-auto"><div class="d-flex gap-2 align-items-center flex-wrap">${pill(b.uc)}<span class="eyebrow">Atividade de bancada · Sala E3</span>${sub ? est(sub.estado) : ""}</div><h1 class="mb-0">${b.titulo}</h1></div>
      <a class="btn btn-outline-secondary" href="#bancada">${icon("voltar", 16)} Fichas</a></div><p class="mt-2 mb-0"><b>Objetivo:</b> ${b.objetivo}</p></div>
    ${f ? `<div class="caixa caixa-nota"><div class="caixa-rot">Fechada</div><p>${f} Pode consultar a ficha, mas não submeter.</p></div>` : ""}
    ${!S.user ? `<div class="caixa caixa-comp"><div class="caixa-rot">Sem sessão</div><p class="mb-0">Pode preencher a ficha, mas para a guardar e entregar tem de <a href="#entrar">entrar na sua conta</a>.</p></div>` : ""}
    ${sub?.feedback ? `<div class="caixa caixa-chave"><div class="caixa-rot">Feedback do professor · ${dataPt(sub.validado_em)}${sub.nota != null ? " · nota " + fmt(sub.nota, 1) + "/20" : ""}</div><p class="mb-0">${esc(sub.feedback)}</p></div>` : ""}
    <div class="row g-3"><div class="col-lg-8 d-grid gap-3" id="ficha">
      <section class="painel painel-p"><h2 class="h4">${icon("escudo")} 1. Segurança primeiro</h2><p class="small txt-muted">Confirme cada ponto. O resto da ficha só desbloqueia quando todos estiverem confirmados.</p>
        <div class="check-seg">${SEGURANCA.map((s, i) => `<div class="form-check"><input class="form-check-input" type="checkbox" id="seg${i}" ${d.seg?.[i] ? "checked" : ""}><label class="form-check-label" for="seg${i}">${s}</label></div>`).join("")}</div></section>
      <div id="resto" class="d-grid gap-3">
      <section class="painel painel-p"><h2 class="h4">2. Pré-laboratório</h2>
        ${b.previsoes.length ? `<div class="row g-2">${b.previsoes.map(p => `<div class="col-md-6"><label class="form-label small" for="pv-${p.id}">${p.label}</label><div class="input-group input-group-sm"><input class="form-control mono" id="pv-${p.id}" data-prev="${p.id}" value="${esc(d.prev?.[p.id] ?? "")}" inputmode="decimal"><span class="input-group-text">${p.unid}</span>${p.sol !== undefined ? `<button class="btn btn-outline-secondary" type="button" data-conf="${p.id}">Confirmar</button>` : ""}</div><div class="small" id="cf-${p.id}"></div></div>`).join("")}</div>` : `<p class="small">Prepare a tabela e leia a marcação dos componentes antes de medir.</p>`}
        ${sim ? `<p class="mt-2 mb-0">${icon("sim", 18)} Simule antes de montar: <a href="#sim-${sim.id}">${sim.id} · ${sim.nome}</a> (ou no Tinkercad / Multisim).</p>` : ""}</section>
      <section class="painel painel-p uc-${b.uc}" style="--c:var(--c)"><h2 class="h4">3. Montagem</h2><p><b>Material:</b> ${b.material}</p><ol class="passos-num">${b.passos.map(p => `<li>${p}</li>`).join("")}</ol>
        <label class="form-label fw-bold" for="fotos">${icon("camara", 18)} Fotografia da montagem</label><input class="form-control" type="file" id="fotos" accept="image/*" multiple><div class="form-text">Sem rostos na fotografia. As imagens são reduzidas antes de guardar.</div><div class="fotos mt-2" id="lista-fotos"></div></section>
      <section class="painel painel-p uc-${b.uc}" style="--c:var(--c)"><div class="d-flex flex-wrap justify-content-between gap-2 align-items-center"><h2 class="h4 mb-0">4. Registo de medições</h2>
        <label class="btn btn-sm btn-outline-secondary mb-0">${icon("upload", 16)} Importar CSV (FlukeView Forms)<input type="file" accept=".csv,.txt" id="csv" hidden></label></div>
        <div class="mt-2" id="tabela">${tabelaHTML(b, d.tab)}</div></section>
      <section class="painel painel-p"><h2 class="h4">5. Análise e conclusão</h2>${b.perguntas.map((q, i) => `<label class="form-label mt-2" for="pq${i}">${q}</label><textarea class="form-control" rows="2" id="pq${i}">${esc(d.resp?.[i] ?? "")}</textarea>`).join("")}
        <label class="form-label mt-3 fw-bold" for="concl">Conclusão (diferenças entre previsto, simulado e medido; tolerâncias; efeito de carga; classe do instrumento)</label><textarea class="form-control" rows="4" id="concl">${esc(d.concl ?? "")}</textarea></section>
      </div></div>
    <div class="col-lg-4"><div class="d-grid gap-3" style="position:sticky;top:90px">
      <div class="painel painel-p"><div class="eyebrow mb-2">Equipamentos</div>${b.equip.map(id => { const e = EQUIPAMENTOS.find(x => x.id === id); return `<a class="d-flex gap-2 align-items-center mb-2 text-decoration-none" href="#equipamentos" style="color:var(--ink)"><span class="ico" style="width:36px;height:36px;border-radius:8px;display:grid;place-items:center;background:var(--surface-2);color:var(--accent)">${icon(e.icon, 20)}</span><span class="small">${esc(e.nome)}</span></a>`; }).join("")}</div>
      <div class="painel painel-p d-grid gap-2"><div class="eyebrow">Entrega</div><div id="estado-ficha">${sub ? est(sub.estado) + `<div class="small txt-muted mt-1">Atualizado: ${dataPt(sub.atualizado)}</div>` : `<span class="small txt-muted">Ainda não guardada.</span>`}</div>
        <button class="btn btn-outline-primary" id="btn-guardar" ${so || f ? "disabled" : ""}>Guardar rascunho</button><button class="btn btn-primary" id="btn-submeter" ${so || f ? "disabled" : ""}>Submeter ao professor</button>
        <div class="small txt-muted">Depois de submeter, o professor valida a atividade (pode fazê-lo na bancada).</div></div></div></div></div>`;

  const ficha = $("#ficha", el), resto = $("#resto", el), segs = $$("[id^=seg]", el);
  const desbloq = () => { const ok = segs.every(s => s.checked); resto.classList.toggle("bloqueado", !ok); resto.setAttribute("aria-disabled", String(!ok)); };
  segs.forEach(s => s.addEventListener("change", desbloq)); desbloq();
  if (d.tab) Object.entries(d.tab).forEach(([k, v]) => { const e = el.querySelector(`#tabela [data-k="${k}"]`); if (e) e.value = v; });
  const chart = criarGrafico(b, el);
  const recalc = () => calcular(b, el, chart);
  $("#tabela", el).addEventListener("input", recalc); recalc();
  el.addEventListener("click", (e) => { const c = e.target.closest("[data-conf]"); if (!c) return; const p = b.previsoes.find(x => x.id === c.dataset.conf); const vv = num($("#pv-" + p.id, el).value);
    $("#cf-" + p.id, el).innerHTML = isFinite(vv) ? (perto(vv, p.sol, 0.03) ? `<span style="color:var(--ok)">✔ coerente</span>` : `<span style="color:var(--bad)">✘ reveja o cálculo</span>`) : ""; });
  const pintarFotos = () => { $("#lista-fotos", el).innerHTML = fotos.map((f, i) => f.dataUrl || f.url ? `<div class="position-relative"><img src="${f.dataUrl || f.url}" alt="Fotografia da montagem ${i + 1}"><button class="btn btn-sm btn-light position-absolute top-0 end-0 m-1 p-0 px-1" data-del="${i}" aria-label="Retirar fotografia">×</button></div>` : `<span class="small">${esc(f.nome)}</span>`).join(""); };
  pintarFotos();
  $("#lista-fotos", el).addEventListener("click", (e) => { const b2 = e.target.closest("[data-del]"); if (b2) { fotos.splice(+b2.dataset.del, 1); pintarFotos(); } });
  $("#fotos", el).addEventListener("change", async (e) => { for (const f of e.target.files) { try { if (!S.user) throw new Error("Entre na sua conta para anexar fotografias."); fotos.push(await S.db.ficheiro(f)); } catch (er) { aviso(er.message, "erro"); } } pintarFotos(); e.target.value = ""; });
  $("#csv", el).addEventListener("change", async (e) => { const f = e.target.files[0]; if (!f) return; try { aplicarCSV(b, el, lerCSV(await lerFicheiroTexto(f))); recalc(); aviso("Medições importadas do CSV."); } catch (er) { aviso(er.message, "erro"); } e.target.value = ""; });

  const recolher = () => {
    const tab = {}; $$("#tabela [data-k]", el).forEach(x => { if (x.value !== "") tab[x.dataset.k] = x.value; });
    const prev = {}; $$("[data-prev]", el).forEach(x => { if (x.value) prev[x.dataset.prev] = x.value; });
    return { seg: segs.map(s => s.checked), prev, tab, resp: b.perguntas.map((_, i) => $("#pq" + i, el).value), concl: $("#concl", el).value };
  };
  let atual = sub;
  const guardar = async (estado) => {
    if (!S.user) return aviso("Entre na sua conta para guardar a ficha.", "erro");
    if (S.user.papel !== "aluno") return aviso("Só os alunos submetem fichas.", "info");
    const dados = recolher();
    if (estado === "submetida") {
      if (!dados.seg.every(Boolean)) return aviso("Confirme primeiro a lista de segurança.", "erro");
      if (Object.keys(dados.tab).length < 2) return aviso("Registe as medições antes de submeter.", "erro");
      if (!dados.concl.trim()) return aviso("Escreva a conclusão antes de submeter.", "erro");
    }
    try { atual = await S.db.guardarSubmissao({ ...(atual?.id ? { id: atual.id } : {}), atividade: "lab-" + b.id, tipo: "bancada", uc: b.uc, dados, ficheiros: fotos, estado });
      $("#estado-ficha", el).innerHTML = est(estado) + `<div class="small txt-muted mt-1">Atualizado: ${dataPt(new Date().toISOString())}</div>`;
      aviso(estado === "submetida" ? "Ficha submetida ao professor." : "Rascunho guardado."); } catch (er) { aviso(er.message, "erro"); }
  };
  $("#btn-guardar", el).onclick = () => guardar(atual?.estado === "submetida" ? "submetida" : "rascunho");
  $("#btn-submeter", el).onclick = () => guardar("submetida");
  if (so) $$("input,textarea,select", ficha).forEach(x => x.disabled = true);
}

// ------------------------------------------------------------------ atividade guiada (Tinkercad / Multisim)
const BOAS = ["Massa (referência 0 V) colocada", "Cada componente com designação e valor com unidade", "Instrumentos ligados corretamente (V em paralelo, A em série)", "Símbolos IEC (resistência retangular) quando a ferramenta permite", "Leituras visíveis na captura de ecrã"];
export async function vistaGuiada(el, g, S, fechada) {
  const sub = await submissaoAtual(S, g.id);
  const d = sub?.dados || {}, fich = [...(sub?.ficheiros || [])];
  const so = sub?.estado === "validada", f = fechada(g.id);
  el.innerHTML = `<div class="mod-cab mb-3 uc-${g.uc}" style="--c:var(--c)"><div class="d-flex flex-wrap gap-3 align-items-center"><div class="k">${g.ferramenta === "Tinkercad" ? "TK" : "MS"}</div>
      <div class="me-auto"><div class="d-flex gap-2 align-items-center flex-wrap">${pill(g.uc)}<span class="eyebrow">Simulação guiada · ${g.ferramenta}</span>${sub ? est(sub.estado) : ""}</div><h1 class="mb-0">${g.titulo}</h1></div>
      <a class="btn btn-outline-secondary" href="#simular">${icon("voltar", 16)} Simular</a></div><p class="mt-2 mb-0"><b>Objetivo:</b> ${g.objetivo}</p></div>
    ${f ? `<div class="caixa caixa-nota"><div class="caixa-rot">Fechada</div><p>${f}</p></div>` : ""}
    ${sub?.feedback ? `<div class="caixa caixa-chave"><div class="caixa-rot">Feedback do professor${sub.nota != null ? " · nota " + fmt(sub.nota, 1) + "/20" : ""}</div><p class="mb-0">${esc(sub.feedback)}</p></div>` : ""}
    <div class="row g-3"><div class="col-lg-8 d-grid gap-3" id="ficha">
      <section class="painel painel-p uc-${g.uc}" style="--c:var(--c)"><h2 class="h4">Passos</h2><ol class="passos-num">${g.passos.map(p => `<li>${p}</li>`).join("")}</ol>
        <p class="mb-0">${g.ferramenta === "Tinkercad" ? `Abrir o <a href="https://www.tinkercad.com/circuits" target="_blank" rel="noopener">Tinkercad Circuits ${icon("link", 14)}</a> (conta da escola).` : "Abrir o NI Multisim nos PC da Sala E3 (ou o Multisim Live no navegador)."}</p></section>
      <section class="painel painel-p"><h2 class="h4">Cálculo ↔ simulação</h2><div class="table-responsive"><table class="table table-sm tab-med align-middle"><thead><tr><th>Grandeza</th><th>Calculado</th><th>Simulado</th><th>Desvio</th></tr></thead><tbody>
        ${g.grandezas.map(([n, u], i) => `<tr><td>${n} <span class="txt-muted">(${u})</span></td><td><input class="form-control form-control-sm" data-k="c${i}" value="${esc(d.tab?.["c" + i] ?? "")}" inputmode="decimal" aria-label="Calculado"></td><td><input class="form-control form-control-sm" data-k="s${i}" value="${esc(d.tab?.["s" + i] ?? "")}" inputmode="decimal" aria-label="Simulado"></td><td class="calc" data-c="${i}"></td></tr>`).join("")}</tbody></table></div></section>
      <section class="painel painel-p"><h2 class="h4">Boas práticas</h2><div class="check-seg">${BOAS.map((s, i) => `<div class="form-check"><input class="form-check-input" type="checkbox" id="bp${i}" ${d.boas?.[i] ? "checked" : ""}><label class="form-check-label" for="bp${i}">${s}</label></div>`).join("")}</div></section>
      <section class="painel painel-p"><h2 class="h4">Entregar</h2>
        ${g.ferramenta === "Tinkercad" ? `<label class="form-label" for="lnk">Ligação partilhada do projeto Tinkercad</label><input class="form-control mb-2" id="lnk" type="url" placeholder="https://www.tinkercad.com/things/…" value="${esc(d.link ?? "")}">` : ""}
        <label class="form-label" for="cap">Captura de ecrã com as leituras</label><input class="form-control mb-2" id="cap" type="file" accept="image/*">
        ${g.ferramenta === "Multisim" ? `<label class="form-label" for="ms">Ficheiro do Multisim (.ms14)</label><input class="form-control mb-2" id="ms" type="file" accept=".ms14,.ms13,.ms12,.msm">` : ""}
        <div class="fotos" id="lista-fich"></div>
        <label class="form-label mt-3 fw-bold" for="refl">Reflexão: explique as diferenças entre o cálculo e a simulação</label><textarea class="form-control" rows="3" id="refl">${esc(d.refl ?? "")}</textarea></section></div>
    <div class="col-lg-4"><div class="painel painel-p d-grid gap-2" style="position:sticky;top:90px"><div class="eyebrow">Entrega</div><div id="estado-ficha">${sub ? est(sub.estado) : `<span class="small txt-muted">Ainda não guardada.</span>`}</div>
      <button class="btn btn-outline-primary" id="btn-guardar" ${so || f ? "disabled" : ""}>Guardar rascunho</button><button class="btn btn-primary" id="btn-submeter" ${so || f ? "disabled" : ""}>Submeter ao professor</button>
      ${sub && sub.estado !== "rascunho" ? `<button class="btn btn-outline-secondary" id="btn-ref">Comparar com a referência</button>` : ""}</div></div></div>`;
  const recalc = () => g.grandezas.forEach((_, i) => { const c = num($(`[data-k="c${i}"]`, el).value), s = num($(`[data-k="s${i}"]`, el).value); $(`[data-c="${i}"]`, el).textContent = isFinite(c) && isFinite(s) && c ? fmt((s - c) / Math.abs(c) * 100, 3) + " %" : ""; });
  $("#ficha", el).addEventListener("input", recalc); recalc();
  const pintar = () => { $("#lista-fich", el).innerHTML = fich.map((x, i) => `<div class="small">${x.dataUrl || x.url ? `<img src="${x.dataUrl || x.url}" alt="Captura ${i + 1}">` : "📎 " + esc(x.nome)} <button class="btn btn-sm btn-link p-0" data-del="${i}">retirar</button></div>`).join(""); };
  pintar();
  $("#lista-fich", el).addEventListener("click", (e) => { const b = e.target.closest("[data-del]"); if (b) { fich.splice(+b.dataset.del, 1); pintar(); } });
  const anexar = async (e) => { for (const f2 of e.target.files) { try { if (!S.user) throw new Error("Entre na sua conta para anexar ficheiros."); fich.push(await S.db.ficheiro(f2)); } catch (er) { aviso(er.message, "erro"); } } pintar(); e.target.value = ""; };
  $("#cap", el).addEventListener("change", anexar); $("#ms", el)?.addEventListener("change", anexar);
  $("#btn-ref", el)?.addEventListener("click", () => janela({ titulo: "Valores de referência", corpo: `<table class="table tabela"><thead><tr><th>Grandeza</th><th>Referência</th></tr></thead><tbody>${g.grandezas.map(([n, u, r]) => `<tr><td>${n}</td><td class="mono">${fmt(r, 4)} ${u}</td></tr>`).join("")}</tbody></table>` }));
  let atual = sub;
  const guardar = async (estado) => {
    if (!S.user || S.user.papel !== "aluno") return aviso("Entre com a sua conta de aluno para guardar.", "erro");
    const tab = {}; $$("[data-k]", el).forEach(x => { if (x.value !== "") tab[x.dataset.k] = x.value; });
    const dados = { tab, boas: BOAS.map((_, i) => $("#bp" + i, el).checked), link: $("#lnk", el)?.value || "", refl: $("#refl", el).value };
    if (estado === "submetida" && (!Object.keys(tab).length || !fich.length)) return aviso("Preencha a tabela e anexe pelo menos a captura de ecrã antes de submeter.", "erro");
    try { atual = await S.db.guardarSubmissao({ ...(atual?.id ? { id: atual.id } : {}), atividade: g.id, tipo: "guiada", uc: g.uc, dados, ficheiros: fich, estado });
      $("#estado-ficha", el).innerHTML = est(estado); aviso(estado === "submetida" ? "Atividade submetida." : "Rascunho guardado."); } catch (er) { aviso(er.message, "erro"); }
  };
  $("#btn-guardar", el).onclick = () => guardar(atual?.estado === "submetida" ? "submetida" : "rascunho");
  $("#btn-submeter", el).onclick = () => guardar("submetida");
  if (so) $$("input,textarea,select", $("#ficha", el)).forEach(x => x.disabled = true);
}
