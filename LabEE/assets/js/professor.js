// Área do professor: turmas, atividades, painel da turma, correção por rubrica, avaliação por UC, importação e perguntas.
import CONT from "../../data/conteudos.js";
import { BANCADA, GUIADAS, SIMULADORES, RUBRICA, NIVEIS, EQUIPAMENTOS } from "../../data/lab.js";
import { QUIZZES } from "./quiz.js";
import { tabelaHTML, calcular } from "./bancada.js";
import { esc, icon, fmt, nota20, pct, aviso, janela, guardarFicheiro, csv, lerFicheiroTexto, dataPt, cssVar, $, $$ } from "./ui.js";

const UCS = ["UC01988", "UC01992", "UC03116"];
const ATIV = [
  ...QUIZZES.map(q => ({ id: "quiz-" + q.id, nome: q.titulo, uc: q.uc, tipo: q.modo === "teste" ? "teste" : "quiz" })),
  ...SIMULADORES.map(s => ({ id: "sim-" + s.id, nome: `${s.id} · ${s.nome}`, uc: s.uc, tipo: "simulacao" })),
  ...GUIADAS.map(g => ({ id: g.id, nome: `${g.ferramenta}: ${g.titulo}`, uc: g.uc, tipo: "guiada" })),
  ...BANCADA.map(b => ({ id: "lab-" + b.id, nome: `Bancada ${b.id.replace("-", ".")} · ${b.titulo}`, uc: b.uc, tipo: "bancada" }))];
const nomeAtiv = id => ATIV.find(a => a.id === id)?.nome || id;
const celula = (n) => n === null || n === undefined ? `<span class="cel cel-0">—</span>` : `<span class="cel ${n < 9.5 ? "cel-b" : n < 14 ? "cel-m" : "cel-a"}">${fmt(n, 1)}</span>`;
const est = s => `<span class="estado estado-${s}">${(s || "").replace("_", " ")}</span>`;

export async function vistaProfessor(el, S, arg) {
  const db = S.db;
  let turmas = await db.turmas();
  let turmaId = sessionStorageGet("prof-turma") || turmas[0]?.id || "";
  let aba = arg || sessionStorageGet("prof-aba") || "painel";

  async function render() {
    turmas = await db.turmas();
    if (!turmas.some(t => t.id === turmaId)) turmaId = turmas[0]?.id || "";
    el.innerHTML = `<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
        <div><div class="eyebrow">Área do professor · ${db.modo === "local" ? "modo local" : "base de dados da escola"}</div><h1 class="mb-0">Acompanhamento e avaliação</h1></div>
        <div style="min-width:240px"><label class="form-label small mb-1" for="sel-turma">Turma</label><select class="form-select" id="sel-turma">${turmas.map(t => `<option value="${t.id}" ${t.id === turmaId ? "selected" : ""}>${esc(t.nome)} · ${esc(t.ano_letivo || "")} · código ${esc(t.codigo)}</option>`).join("")}</select></div></div>
      <ul class="nav nav-tabs flex-wrap">${[["painel", "Painel da turma"], ["correcao", "Correção"], ["avaliacao", "Avaliação por UC"], ["atividades", "Atividades e prazos"], ["turmas", "Turmas e alunos"], ["perguntas", "Perguntas"], ["dados", db.modo === "local" ? "Importar / cópia" : "Cópia de segurança"]]
        .map(([k, t]) => `<li class="nav-item"><button class="nav-link ${aba === k ? "active" : ""}" data-aba="${k}">${t}</button></li>`).join("")}</ul>
      <div class="painel painel-p" style="border-top:0;border-radius:0 0 10px 10px" id="aba"></div>`;
    $("#sel-turma", el).onchange = (e) => { turmaId = e.target.value; sessionStorageSet("prof-turma", turmaId); render(); };
    $$("[data-aba]", el).forEach(b => b.onclick = () => { aba = b.dataset.aba; sessionStorageSet("prof-aba", aba); render(); });
    const box = $("#aba", el);
    try { await ABAS[aba](box); } catch (e) { console.error(e); box.innerHTML = `<div class="vazio">Erro: ${esc(e.message)}</div>`; }
  }

  async function dadosTurma() {
    const alunos = turmaId ? await db.alunos(turmaId) : [];
    const ids = new Set(alunos.map(a => a.id));
    const [tent, subs, notas] = await Promise.all([db.tentativas(), db.submissoes(), db.notas()]);
    return { alunos, tent: tent.filter(t => ids.has(t.aluno_id)), subs: subs.filter(s => ids.has(s.aluno_id)), notas: notas.filter(n => ids.has(n.aluno_id)) };
  }
  const melhor = (tent, aluno, ativ) => { const l = tent.filter(t => t.aluno_id === aluno && t.atividade === ativ); return l.length ? Math.max(...l.map(t => nota20(t.pontuacao, t.maximo))) : null; };

  async function classificacao(D, pesos) {
    return D.alunos.map(a => {
      const linha = { aluno: a };
      UCS.forEach(uc => {
        const testes = ATIV.filter(x => x.uc === uc && x.tipo === "teste").map(x => melhor(D.tent, a.id, x.id)).filter(x => x !== null);
        const quizzes = ATIV.filter(x => x.uc === uc && x.tipo === "quiz").map(x => melhor(D.tent, a.id, x.id)).filter(x => x !== null);
        const conh = testes.length ? testes.reduce((s, x) => s + x, 0) / testes.length : quizzes.length ? quizzes.reduce((s, x) => s + x, 0) / quizzes.length : null;
        const subsV = D.subs.filter(s => s.aluno_id === a.id && s.uc === uc && s.estado === "validada" && s.nota != null).map(s => +s.nota);
        const sims = ATIV.filter(x => x.uc === uc && x.tipo === "simulacao").map(x => melhor(D.tent, a.id, x.id)).filter(x => x !== null);
        const capL = [...subsV, ...(sims.length ? [sims.reduce((s, x) => s + x, 0) / sims.length] : [])];
        const cap = capL.length ? capL.reduce((s, x) => s + x, 0) / capL.length : null;
        const n = D.notas.find(n => n.aluno_id === a.id && n.uc === uc); const ati = n?.atitudes != null && n.atitudes !== "" ? +n.atitudes : null;
        const partes = [[conh, pesos.conhecimentos], [cap, pesos.capacidades], [ati, pesos.atitudes]].filter(([v]) => v !== null);
        const pt = partes.reduce((s, [, w]) => s + w, 0);
        linha[uc] = { conh, cap, ati, obs: n?.obs || "", final: pt ? partes.reduce((s, [v, w]) => s + v * w, 0) / pt : null, completo: partes.length === 3 };
      });
      return linha;
    });
  }

  const ABAS = {
    // ---------------------------------------------------------- PAINEL
    async painel(box) {
      if (!turmaId) { box.innerHTML = `<div class="vazio">Crie primeiro uma turma no separador «Turmas e alunos».</div>`; return; }
      const D = await dadosTurma();
      if (!D.alunos.length) { box.innerHTML = `<div class="vazio">Ainda não há alunos nesta turma. Dê-lhes o código <b class="mono">${esc(turmas.find(t => t.id === turmaId)?.codigo)}</b> para se registarem${db.modo === "local" ? ", ou importe os pacotes de trabalho no separador «Importar»" : ""}.</div>`; return; }
      const prog = await Promise.all(D.alunos.map(a => db.progresso(a.id).catch(() => [])));
      const cols = [...ATIV.filter(a => a.tipo === "teste"), ...ATIV.filter(a => a.tipo === "quiz"), ...ATIV.filter(a => a.tipo === "simulacao"), ...ATIV.filter(a => ["bancada", "guiada"].includes(a.tipo))];
      const cab = cols.map(c => `<th title="${esc(c.nome)}"><span class="chip" style="--c:var(--${c.uc === "UC01988" ? "uc1" : c.uc === "UC01992" ? "uc2" : "uc3"})">${esc(c.id.replace(/^quiz-|^sim-|^lab-|^g-/, ""))}</span></th>`).join("");
      const linhas = D.alunos.map((a, k) => `<tr><td><b>${esc(a.nome)}</b><div class="small txt-muted">n.º ${esc(a.numero || "—")} · ${prog[k].length}/${CONT.modulos.length} secções</div></td>${cols.map(c => {
        if (["bancada", "guiada"].includes(c.tipo)) { const s = D.subs.filter(x => x.aluno_id === a.id && x.atividade === c.id).sort((x, y) => (y.atualizado || "").localeCompare(x.atualizado || ""))[0];
          return `<td>${s ? (s.estado === "validada" && s.nota != null ? celula(+s.nota) : `<span class="cel ${s.estado === "submetida" ? "cel-m" : "cel-0"}" title="${s.estado}">${{ rascunho: "R", submetida: "S", a_corrigir: "C", validada: "V" }[s.estado]}</span>`) : celula(null)}</td>`; }
        return `<td>${celula(melhor(D.tent, a.id, c.id))}</td>`; }).join("")}</tr>`).join("");
      // mapa de calor dos erros por pergunta
      const stats = {}; D.tent.forEach(t => (t.respostas || []).forEach?.(r => { if (!r.id || r.pendente) return; const s = stats[r.id] || (stats[r.id] = { n: 0, e: 0, ativ: t.atividade }); s.n++; if (!r.certo) s.e++; }));
      const piores = Object.entries(stats).filter(([, s]) => s.n >= 1).sort((a, b) => b[1].e / b[1].n - a[1].e / a[1].n).slice(0, 24);
      box.innerHTML = `<div class="d-flex flex-wrap gap-3 mb-2 small"><span>${celula(8)} &lt; 9,5</span><span>${celula(12)} 9,5–13,9</span><span>${celula(17)} ≥ 14</span><span><span class="cel cel-m">S</span> submetida · <span class="cel cel-0">R</span> rascunho · <span class="cel cel-0">C</span> a corrigir</span></div>
        <div class="table-responsive" style="max-height:60vh"><table class="table table-sm matriz align-middle"><thead><tr><th>Aluno</th>${cab}</tr></thead><tbody>${linhas}</tbody></table></div>
        <h2 class="h4 mt-4">Perguntas com mais erros</h2><p class="small txt-muted">Percentagem de respostas erradas por pergunta (todas as tentativas da turma). Ajuda a identificar conceções erradas.</p>
        ${piores.length ? `<div class="d-flex flex-wrap gap-2">${piores.map(([id, s]) => { const p = s.e / s.n; return `<div class="painel p-2 text-center" style="min-width:110px"><div class="calor" style="background:color-mix(in srgb, var(--bad) ${Math.round(p * 100)}%, var(--ok))">${Math.round(p * 100)}%</div><div class="small mono mt-1">${esc(id)}</div><div class="small txt-muted">${s.e}/${s.n} · ${esc(s.ativ.replace("quiz-", ""))}</div></div>`; }).join("")}</div>` : `<div class="vazio">Ainda sem respostas.</div>`}`;
    },
    // ---------------------------------------------------------- CORREÇÃO
    async correcao(box) {
      const D = await dadosTurma();
      const fila = D.subs.filter(s => s.estado === "submetida").sort((a, b) => (a.atualizado || "").localeCompare(b.atualizado || ""));
      const abertas = D.tent.filter(t => (t.respostas || []).some?.(r => r.pendente));
      const nomeA = id => D.alunos.find(a => a.id === id)?.nome || "—";
      box.innerHTML = `<h2 class="h4">Fichas submetidas (${fila.length})</h2>
        ${fila.length ? `<div class="table-responsive"><table class="table table-sm align-middle tabela"><thead><tr><th>Aluno</th><th>Atividade</th><th>Submetida</th><th></th></tr></thead><tbody>${fila.map(s => `<tr><td>${esc(nomeA(s.aluno_id))}</td><td>${esc(nomeAtiv(s.atividade))}</td><td class="small">${dataPt(s.atualizado)}</td><td><button class="btn btn-sm btn-primary" data-sub="${s.id}">Avaliar</button></td></tr>`).join("")}</tbody></table></div>` : `<div class="vazio">Não há fichas à espera de avaliação.</div>`}
        <h2 class="h4 mt-4">Respostas abertas por corrigir (${abertas.length})</h2>
        ${abertas.length ? abertas.map(t => `<div class="painel painel-p mb-2"><div class="d-flex justify-content-between flex-wrap gap-2"><b>${esc(nomeA(t.aluno_id))}</b><span class="small txt-muted">${esc(nomeAtiv(t.atividade))} · ${dataPt(t.fim)}</span></div>
          ${t.respostas.map((r, i) => r.pendente ? `<div class="mt-2"><div class="small">${r.enunciado || "Resposta aberta"}</div><blockquote class="border-start ps-3 my-2">${esc(r.resposta || "(sem resposta)")}</blockquote>
          <div class="input-group input-group-sm" style="max-width:260px"><span class="input-group-text">Pontos</span><input class="form-control" type="number" min="0" max="${r.max}" step="0.5" id="ab-${t.id}-${i}" aria-label="Pontos"><span class="input-group-text">/ ${r.max}</span><button class="btn btn-primary" data-ab="${t.id}" data-i="${i}">Guardar</button></div></div>` : "").join("")}</div>`).join("") : `<div class="vazio">Sem respostas abertas pendentes.</div>`}`;
      $$("[data-sub]", box).forEach(b => b.onclick = () => avaliar(D.subs.find(s => s.id === b.dataset.sub), nomeA));
      $$("[data-ab]", box).forEach(b => b.onclick = async () => {
        const t = abertas.find(x => x.id === b.dataset.ab), i = +b.dataset.i, v = +$(`#ab-${t.id}-${i}`, box).value;
        if (!(v >= 0 && v <= t.respostas[i].max)) return aviso("Indique os pontos entre 0 e " + t.respostas[i].max + ".", "erro");
        const resp = t.respostas.map((r, k) => k === i ? { ...r, pontos: v, pendente: false, certo: v >= r.max / 2 } : r);
        await db.atualizarTentativa(t.id, { respostas: resp, pontuacao: resp.reduce((a, r) => a + r.pontos, 0) }); aviso("Correção guardada."); render();
      });
    },
    // ---------------------------------------------------------- AVALIAÇÃO
    async avaliacao(box) {
      const D = await dadosTurma(), pesos = await db.pesos();
      const uc = sessionStorageGet("prof-uc") || "UC01988";
      const cl = await classificacao(D, pesos);
      box.innerHTML = `<div class="d-flex flex-wrap gap-3 align-items-end mb-3">
          <div><label class="form-label small mb-1" for="sel-uc">Unidade de competência</label><select class="form-select" id="sel-uc">${UCS.map(u => `<option ${u === uc ? "selected" : ""}>${u}</option>`).join("")}</select></div>
          <div class="d-flex gap-2 align-items-end">${[["conhecimentos", "Conhecimentos"], ["capacidades", "Capacidades"], ["atitudes", "Atitudes"]].map(([k, t]) => `<div><label class="form-label small mb-1" for="w-${k}">${t} (%)</label><input class="form-control form-control-sm" style="width:6rem" type="number" min="0" max="100" id="w-${k}" value="${pesos[k]}"></div>`).join("")}<button class="btn btn-sm btn-outline-primary" id="btn-pesos">Guardar pesos</button></div>
          <button class="btn btn-sm btn-outline-secondary ms-auto" id="btn-csv">${icon("download", 16)} Exportar CSV</button></div>
        <p class="small txt-muted">Conhecimentos = média dos testes da UC (ou dos quizzes, se não houver teste). Capacidades = média das fichas validadas e dos simuladores. Atitudes = registo do professor (0–20). Notas na escala 0–20.</p>
        ${D.alunos.length ? `<div class="table-responsive"><table class="table table-sm align-middle tabela"><thead><tr><th>Aluno</th><th>N.º</th><th>Conhec.</th><th>Capac.</th><th>Atitudes</th><th>Final</th><th>Observações</th></tr></thead><tbody>
        ${cl.map(l => { const x = l[uc]; return `<tr><td>${esc(l.aluno.nome)}</td><td class="mono">${esc(l.aluno.numero || "")}</td><td>${celula(x.conh)}</td><td>${celula(x.cap)}</td>
          <td><input class="form-control form-control-sm" style="width:5.5rem" type="number" min="0" max="20" step="0.5" data-ati="${l.aluno.id}" value="${x.ati ?? ""}" aria-label="Atitudes"></td>
          <td><b class="mono">${x.final === null ? "—" : fmt(x.final, 1)}</b>${x.completo ? "" : ` <span class="small txt-muted" title="Faltam componentes">(parcial)</span>`}</td>
          <td><input class="form-control form-control-sm" data-obs="${l.aluno.id}" value="${esc(x.obs)}" aria-label="Observações" placeholder="visível para o aluno"></td></tr>`; }).join("")}</tbody></table></div>
          <button class="btn btn-primary" id="btn-ati">Guardar atitudes e observações</button>` : `<div class="vazio">Sem alunos nesta turma.</div>`}
        <div class="painel p-2 mt-3" style="height:260px"><canvas id="graf-uc" aria-label="Distribuição das classificações"></canvas></div>`;
      $("#sel-uc", box).onchange = (e) => { sessionStorageSet("prof-uc", e.target.value); ABAS.avaliacao(box); };
      $("#btn-pesos", box).onclick = async () => { const p = { conhecimentos: +$("#w-conhecimentos", box).value, capacidades: +$("#w-capacidades", box).value, atitudes: +$("#w-atitudes", box).value };
        if (p.conhecimentos + p.capacidades + p.atitudes !== 100) return aviso("Os pesos devem somar 100 %.", "erro"); await db.guardarPesos(p); aviso("Pesos guardados."); ABAS.avaliacao(box); };
      $("#btn-ati", box)?.addEventListener("click", async () => { for (const a of D.alunos) { const v = $(`[data-ati="${a.id}"]`, box).value; await db.guardarNota(a.id, uc, { atitudes: v === "" ? null : +v, obs: $(`[data-obs="${a.id}"]`, box).value }); } aviso("Guardado."); ABAS.avaliacao(box); });
      $("#btn-csv", box).onclick = () => { const t = turmas.find(x => x.id === turmaId);
        guardarFicheiro(`classificacoes_${uc}_${(t?.nome || "turma").replace(/\W+/g, "_")}.csv`, csv([["Turma", t?.nome || ""], ["UC", uc], ["Pesos", `C ${pesos.conhecimentos}% · Cap ${pesos.capacidades}% · At ${pesos.atitudes}%`], [],
          ["N.º", "Nome", "Conhecimentos", "Capacidades", "Atitudes", "Final (0-20)", "Observações"], ...cl.map(l => { const x = l[uc]; const f = v => v === null ? "" : String(Math.round(v * 10) / 10).replace(".", ","); return [l.aluno.numero, l.aluno.nome, f(x.conh), f(x.cap), f(x.ati), f(x.final), x.obs]; })]), "text/csv"); };
      if (typeof Chart !== "undefined" && D.alunos.length) {
        const bins = [0, 0, 0, 0, 0]; cl.forEach(l => { const f = l[uc].final; if (f !== null) bins[Math.min(4, Math.floor(f / 4))]++; });
        new Chart($("#graf-uc", box), { type: "bar", data: { labels: ["0–3,9", "4–7,9", "8–11,9", "12–15,9", "16–20"], datasets: [{ label: "Alunos", data: bins, backgroundColor: cssVar("--accent") }] },
          options: { maintainAspectRatio: false, animation: false, plugins: { legend: { display: false }, title: { display: true, text: `Distribuição das classificações finais · ${uc}`, color: cssVar("--ink") } },
            scales: { x: { ticks: { color: cssVar("--ink") }, grid: { color: cssVar("--line") } }, y: { beginAtZero: true, ticks: { precision: 0, color: cssVar("--ink") }, grid: { color: cssVar("--line") } } } } });
      }
    },
    // ---------------------------------------------------------- ATIVIDADES
    async atividades(box) {
      if (!turmaId) { box.innerHTML = `<div class="vazio">Crie primeiro uma turma.</div>`; return; }
      const cfg = await db.cfgTurma(turmaId);
      box.innerHTML = `<div class="form-check form-switch mb-3"><input class="form-check-input" type="checkbox" id="sol" ${cfg.solucoes !== false ? "checked" : ""}><label class="form-check-label" for="sol">Mostrar as soluções dos testes logo após a entrega</label></div>
        <div class="table-responsive"><table class="table table-sm align-middle tabela"><thead><tr><th>Atividade</th><th>UC</th><th>Tipo</th><th>Aberta</th><th>Prazo</th></tr></thead><tbody>
        ${ATIV.map(a => `<tr><td>${esc(a.nome)}</td><td class="small">${a.uc}</td><td class="small">${a.tipo}</td><td><div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" data-ab="${a.id}" ${cfg.fechadas?.includes(a.id) ? "" : "checked"} aria-label="Aberta"></div></td>
          <td><input class="form-control form-control-sm" type="datetime-local" data-pz="${a.id}" value="${cfg.prazos?.[a.id] ? cfg.prazos[a.id].slice(0, 16) : ""}" aria-label="Prazo"></td></tr>`).join("")}</tbody></table></div>
        <button class="btn btn-primary" id="btn-cfg">Guardar</button>`;
      $("#btn-cfg", box).onclick = async () => {
        const c = { solucoes: $("#sol", box).checked, fechadas: $$("[data-ab]", box).filter(x => !x.checked).map(x => x.dataset.ab), prazos: {} };
        $$("[data-pz]", box).forEach(x => { if (x.value) c.prazos[x.dataset.pz] = new Date(x.value).toISOString(); });
        await db.guardarCfgTurma(turmaId, c); aviso("Configuração da turma guardada.");
      };
    },
    // ---------------------------------------------------------- TURMAS
    async turmas(box) {
      const al = await db.alunos();
      box.innerHTML = `<form class="row g-2 align-items-end mb-3" id="f-turma"><div class="col-sm-5"><label class="form-label small" for="t-nome">Nova turma</label><input class="form-control" id="t-nome" placeholder="ex.: 10.º TEAC" required></div>
          <div class="col-sm-3"><label class="form-label small" for="t-ano">Ano letivo</label><input class="form-control" id="t-ano" value="${esc((window.LAB_CONFIG || {}).anoLetivo || "")}"></div><div class="col-sm-4"><button class="btn btn-primary w-100">Criar turma</button></div></form>
        <div class="table-responsive"><table class="table align-middle tabela"><thead><tr><th>Turma</th><th>Ano</th><th>Código de registo</th><th>Alunos</th></tr></thead><tbody>
        ${turmas.map(t => `<tr><td>${esc(t.nome)}</td><td>${esc(t.ano_letivo || "")}</td><td><span class="mono fs-5">${esc(t.codigo)}</span> <button class="btn btn-sm btn-link" data-cp="${esc(t.codigo)}">copiar</button></td><td>${al.filter(a => a.turma_id === t.id).length}</td></tr>`).join("")}</tbody></table></div>
        <h2 class="h5 mt-3">Alunos da turma selecionada</h2>${(() => { const l = al.filter(a => a.turma_id === turmaId); return l.length ? `<ul>${l.map(a => `<li>${esc(a.nome)} <span class="txt-muted">· n.º ${esc(a.numero || "—")}${a.email ? " · " + esc(a.email) : ""}</span></li>`).join("")}</ul>` : `<div class="vazio">Sem alunos.</div>`; })()}
        <p class="small txt-muted">Os alunos registam-se com o código da turma. ${db.modo === "supabase" ? "Para promover um professor: <code>update perfis set papel = 'professor' where email = '…';</code> no SQL Editor." : ""}</p>`;
      $("#f-turma", box).onsubmit = async (e) => { e.preventDefault(); const t = await db.criarTurma($("#t-nome", box).value.trim(), $("#t-ano", box).value.trim()); turmaId = t.id; sessionStorageSet("prof-turma", t.id); aviso(`Turma criada. Código: ${t.codigo}`); render(); };
      $$("[data-cp]", box).forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.cp); aviso("Código copiado."); } catch { aviso("Código: " + b.dataset.cp, "info"); } });
    },
    // ---------------------------------------------------------- PERGUNTAS
    async perguntas(box) {
      const lista = await db.perguntasExtra();
      box.innerHTML = `<p class="small txt-muted">As perguntas criadas aqui são acrescentadas aos testes da UC respetiva.</p>
        <form class="row g-2" id="f-perg"><div class="col-sm-3"><label class="form-label small" for="pg-uc">UC</label><select class="form-select" id="pg-uc">${UCS.map(u => `<option>${u}</option>`).join("")}</select></div>
          <div class="col-sm-3"><label class="form-label small" for="pg-tipo">Tipo</label><select class="form-select" id="pg-tipo"><option value="mc">Escolha múltipla</option><option value="num">Numérica</option><option value="vf">Verdadeiro / falso</option></select></div>
          <div class="col-12"><label class="form-label small" for="pg-enun">Enunciado</label><textarea class="form-control" id="pg-enun" rows="2" required></textarea></div>
          <div class="col-12" id="pg-mc"><label class="form-label small">Opções (marque a certa)</label>${[0, 1, 2, 3].map(i => `<div class="input-group input-group-sm mb-1"><span class="input-group-text"><input class="form-check-input mt-0" type="radio" name="pg-ok" value="${i}" ${i === 0 ? "checked" : ""} aria-label="Opção certa ${i + 1}"></span><input class="form-control" id="pg-o${i}" placeholder="Opção ${"ABCD"[i]}"></div>`).join("")}</div>
          <div class="col-12 row g-2" id="pg-num" hidden><div class="col-sm-4"><label class="form-label small" for="pg-resp">Resposta</label><input class="form-control" id="pg-resp" inputmode="decimal"></div><div class="col-sm-4"><label class="form-label small" for="pg-unid">Unidade</label><input class="form-control" id="pg-unid"></div><div class="col-sm-4"><label class="form-label small" for="pg-tol">Tolerância (%)</label><input class="form-control" id="pg-tol" value="2"></div></div>
          <div class="col-12" id="pg-vf" hidden><select class="form-select" id="pg-vfv" aria-label="Resposta"><option value="true">Verdadeiro</option><option value="false">Falso</option></select></div>
          <div class="col-12"><label class="form-label small" for="pg-exp">Explicação (mostrada depois de responder)</label><input class="form-control" id="pg-exp"></div>
          <div class="col-12"><button class="btn btn-primary">Guardar pergunta</button></div></form>
        <h2 class="h5 mt-4">Perguntas criadas (${lista.length})</h2>${lista.map(p => `<div class="painel p-2 mb-2 d-flex gap-2 align-items-start"><span class="uc-pill uc-${p.uc}">${p.uc}</span><div class="me-auto small">${esc(p.enunciado)}</div><button class="btn btn-sm btn-outline-secondary" data-del="${p.id}" aria-label="Apagar">${icon("lixo", 16)}</button></div>`).join("") || `<div class="vazio">Ainda não criou perguntas.</div>`}`;
      const tipo = () => { const t = $("#pg-tipo", box).value; $("#pg-mc", box).hidden = t !== "mc"; $("#pg-num", box).hidden = t !== "num"; $("#pg-vf", box).hidden = t !== "vf"; };
      $("#pg-tipo", box).onchange = tipo;
      $("#f-perg", box).onsubmit = async (e) => { e.preventDefault(); const t = $("#pg-tipo", box).value;
        const p = { uc: $("#pg-uc", box).value, tipo: t, enunciado: esc($("#pg-enun", box).value.trim()), exp: esc($("#pg-exp", box).value.trim()) };
        if (t === "mc") { p.ops = [0, 1, 2, 3].map(i => esc($("#pg-o" + i, box).value.trim())).filter(Boolean); p.ok = +box.querySelector("[name=pg-ok]:checked").value; if (p.ops.length < 2 || p.ok >= p.ops.length) return aviso("Escreva pelo menos duas opções e marque a certa.", "erro"); }
        if (t === "num") { p.resp = parseFloat($("#pg-resp", box).value.replace(",", ".")); p.unid = esc($("#pg-unid", box).value); p.tol = (parseFloat($("#pg-tol", box).value.replace(",", ".")) || 2) / 100; if (!isFinite(p.resp)) return aviso("Indique a resposta numérica.", "erro"); }
        if (t === "vf") p.ok = $("#pg-vfv", box).value === "true";
        await db.guardarPergunta(p); aviso("Pergunta guardada."); ABAS.perguntas(box); };
      $$("[data-del]", box).forEach(b => b.onclick = async () => { await db.apagarPergunta(b.dataset.del); ABAS.perguntas(box); });
    },
    // ---------------------------------------------------------- DADOS
    async dados(box) {
      box.innerHTML = `${db.modo === "local" ? `<h2 class="h5">Importar trabalhos dos alunos</h2><p class="small txt-muted">Os alunos exportam o seu trabalho no painel («Exportar o meu trabalho») e entregam o ficheiro .json (por exemplo, no Teams). Selecione aqui um ou vários ficheiros.</p>
        <input class="form-control mb-3" type="file" id="imp" accept=".json,application/json" multiple><div id="imp-res"></div>` : `<p>No modo de base de dados os trabalhos ficam guardados automaticamente.</p>`}
        <h2 class="h5 mt-3">Cópia de segurança</h2><p class="small txt-muted">Exporta todos os dados (turmas, alunos, tentativas, fichas e notas) em JSON.</p><button class="btn btn-outline-primary" id="bk">${icon("download", 16)} Exportar cópia</button>`;
      $("#imp", box)?.addEventListener("change", async (e) => { const out = [];
        for (const f of e.target.files) { try { out.push("✔ " + esc(await db.importarPacote(JSON.parse(await lerFicheiroTexto(f))))); } catch (er) { out.push("✘ " + esc(f.name) + ": " + esc(er.message)); } }
        $("#imp-res", box).innerHTML = `<div class="painel p-2">${out.join("<br>")}</div>`; aviso("Importação concluída."); });
      $("#bk", box).onclick = async () => guardarFicheiro(`lab-e3-copia-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(await db.backup()), "application/json");
    }
  };

  // janela de avaliação de uma ficha (rubrica)
  function avaliar(s, nomeA) {
    const b = BANCADA.find(x => "lab-" + x.id === s.atividade), g = GUIADAS.find(x => x.id === s.atividade), d = s.dados || {};
    const tab = Object.entries(d.tab || {}).map(([k, v]) => `<span class="badge text-bg-light border me-1 mb-1 mono">${esc(k)}: ${esc(v)}</span>`).join("");
    const fich = (s.ficheiros || []).map(f => f.dataUrl || f.url ? `<a href="${f.dataUrl || f.url}" target="_blank" rel="noopener"><img src="${f.dataUrl || f.url}" alt="Anexo" style="width:180px;border-radius:6px;border:1px solid var(--line)"></a>` : `<span class="small">📎 ${esc(f.nome)}${f.caminho ? "" : " (só o nome — modo local)"}</span>`).join(" ");
    const rub = s.rubrica || {};
    const { el: m } = janela({ titulo: `${esc(nomeA(s.aluno_id))} · ${esc(nomeAtiv(s.atividade))}`, grande: true, corpo: `
      ${d.seg ? `<p class="small">Segurança: ${d.seg.filter(Boolean).length}/${d.seg.length} pontos confirmados.</p>` : ""}
      ${d.prev && Object.keys(d.prev).length ? `<p><b>Previsões:</b> ${Object.entries(d.prev).map(([k, v]) => `${esc(k)} = ${esc(v)}`).join(" · ")}</p>` : ""}
      <div><b>Registo de medições</b>${b ? `<div id="rb-tab" class="mt-2">${tabelaHTML(b, d.tab)}</div>` : g ? `<table class="table table-sm mt-2"><thead><tr><th>Grandeza</th><th>Calculado</th><th>Simulado</th><th>Referência</th></tr></thead><tbody>${g.grandezas.map(([n, u, r], i) => `<tr><td>${n} (${u})</td><td class="mono">${esc(d.tab?.["c" + i] ?? "—")}</td><td class="mono">${esc(d.tab?.["s" + i] ?? "—")}</td><td class="mono">${fmt(r, 4)}</td></tr>`).join("")}</tbody></table>` : `<p>${tab || "—"}</p>`}</div>
      ${d.link ? `<p><b>Tinkercad:</b> <a href="${esc(d.link)}" target="_blank" rel="noopener">${esc(d.link)}</a></p>` : ""}
      ${(d.resp || []).map((r, i) => `<p><b>${b?.perguntas?.[i] || "Pergunta " + (i + 1)}</b><br>${esc(r) || "—"}</p>`).join("")}
      ${d.concl || d.refl ? `<p><b>${d.concl ? "Conclusão" : "Reflexão"}:</b><br>${esc(d.concl || d.refl)}</p>` : ""}
      <div class="d-flex flex-wrap gap-2 mb-3">${fich || "<span class='small txt-muted'>Sem anexos.</span>"}</div>
      <h3 class="h5">Rubrica</h3><div class="table-responsive"><table class="table table-sm align-middle"><thead><tr><th>Critério</th>${NIVEIS.map((n, i) => `<th class="text-center">${n}<div class="small txt-muted">${i}</div></th>`).join("")}</tr></thead><tbody>
      ${RUBRICA.map(c => `<tr><td>${c.nome}</td>${NIVEIS.map((_, i) => `<td class="text-center"><input class="form-check-input" type="radio" name="rb-${c.id}" value="${i}" ${(rub[c.id] ?? -1) == i ? "checked" : ""} aria-label="${c.nome}: ${NIVEIS[i]}"></td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <div class="d-flex gap-3 align-items-center mb-2"><span>Nota (0–20):</span><input class="form-control mono" style="width:6rem" id="rb-nota" value="${s.nota ?? ""}" inputmode="decimal" aria-label="Nota"><span class="small txt-muted">calculada pela rubrica; pode ajustar</span></div>
      <label class="form-label" for="rb-fb">Feedback para o aluno</label><textarea class="form-control" rows="3" id="rb-fb">${esc(s.feedback || "")}</textarea>`,
      botoes: [{ texto: "Pedir correção", classe: "btn-outline-secondary", acao: (m, md) => guardar(m, md, "a_corrigir") }, { texto: icon("ok", 16) + " Validar", classe: "btn-primary", acao: (m, md) => guardar(m, md, "validada") }] });
    const rt = m.querySelector("#rb-tab");
    if (rt) { Object.entries(d.tab || {}).forEach(([k, v]) => { const e = rt.querySelector(`[data-k="${k}"]`); if (e) e.value = v; }); rt.querySelectorAll("input,select").forEach(x => x.disabled = true); rt.querySelector("canvas")?.closest(".painel")?.remove(); calcular(b, m, null); }
    m.addEventListener("change", (e) => { if (!e.target.name?.startsWith("rb-")) return; const v = RUBRICA.map(c => m.querySelector(`[name=rb-${c.id}]:checked`)?.value).filter(x => x !== undefined).map(Number);
      if (v.length === RUBRICA.length) m.querySelector("#rb-nota").value = String(Math.round(v.reduce((a, x) => a + x, 0) / (RUBRICA.length * 3) * 200) / 10).replace(".", ","); });
    async function guardar(m, md, estado) {
      const rubrica = {}; RUBRICA.forEach(c => { const x = m.querySelector(`[name=rb-${c.id}]:checked`); if (x) rubrica[c.id] = +x.value; });
      const nota = parseFloat(m.querySelector("#rb-nota").value.replace(",", "."));
      if (estado === "validada" && !(nota >= 0 && nota <= 20)) return aviso("Indique uma nota entre 0 e 20 (ou preencha a rubrica).", "erro");
      await db.avaliarSubmissao(s.id, { estado, rubrica, nota: estado === "validada" && isFinite(nota) ? nota : null, feedback: m.querySelector("#rb-fb").value });
      md.hide(); aviso(estado === "validada" ? "Ficha validada." : "Pedido de correção enviado."); render();
    }
  }

  await render();
  return () => {};
}
function sessionStorageGet(k) { try { return sessionStorage.getItem(k); } catch { return null; } }
function sessionStorageSet(k, v) { try { sessionStorage.setItem(k, v); } catch { } }
