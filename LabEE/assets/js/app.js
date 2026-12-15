// Aplicação de página única: navegação por #nome, vistas e ligação à camada de dados.
import CONT from "../../data/conteudos.js";
import BANCO from "../../data/banco.js";
import { EQUIPAMENTOS, BANCADA, GUIADAS, SIMULADORES } from "../../data/lab.js";
import { FORMULARIO, ERRATA, GLOSSARIO } from "../../data/formulario.js";
import { criarDB } from "./db.js";
import { esc, icon, aviso, janela, guardarFicheiro, fmt, nota20, pct, dataPt, $, $$, UCNOME } from "./ui.js";
import { QUIZZES, executarQuiz } from "./quiz.js";
import { montarSimulador } from "./sims.js";
import { vistaLab, vistaGuiada } from "./bancada.js";
import { vistaProfessor } from "./professor.js";

const CFG = window.LAB_CONFIG || {};
const S = { db: null, user: null, cfg: null, limpar: null };
const app = document.getElementById("app");
const MODS = CONT.modulos;
const UCS = [["A", "UC01988", "Medir", "Analisar o funcionamento de circuitos elétricos e eletrónicos"],
             ["B", "UC01992", "Calcular e montar", "Implementar circuitos com componentes eletrónicos passivos"],
             ["C", "UC03116", "Desenhar e simular", "Executar desenho esquemático e simulação de circuitos"]];
export const ctx = S;

// ------------------------------------------------------------------ tema (Bootstrap segue o tema do visualizador)
function aplicarTema(forcar) {
  const root = document.documentElement;
  let t = forcar || root.getAttribute("data-theme");
  if (!t) { try { t = localStorage.getItem("lab-tema"); } catch { } }
  if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  root.setAttribute("data-bs-theme", t);
  if (forcar) { root.setAttribute("data-theme", t); try { localStorage.setItem("lab-tema", t); } catch { } }
  const b = $("#btn-tema"); if (b) b.innerHTML = icon(t === "dark" ? "sol" : "lua", 20);
}
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => aplicarTema());
new MutationObserver(() => { const t = document.documentElement.getAttribute("data-theme"); if (t && t !== document.documentElement.getAttribute("data-bs-theme")) aplicarTema(); })
  .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

// ------------------------------------------------------------------ barra de navegação
function barra() {
  const u = S.user;
  $("#nav-utilizador").innerHTML = u
    ? `<div class="dropdown"><button class="btn btn-outline-secondary dropdown-toggle d-flex align-items-center gap-2" data-bs-toggle="dropdown" aria-expanded="false">${icon(u.papel === "professor" ? "prof" : "user", 18)}<span class="text-truncate" style="max-width:12rem">${esc(u.nome.split(" ")[0])}</span></button>
        <ul class="dropdown-menu dropdown-menu-end">
          ${u.papel === "professor" ? `<li><a class="dropdown-item" href="#professor">Área do professor</a></li>` : `<li><a class="dropdown-item" href="#painel">O meu painel</a></li>`}
          <li><hr class="dropdown-divider"></li><li><button class="dropdown-item" id="btn-sair">Sair</button></li></ul></div>`
    : `<a class="btn btn-primary" href="#entrar">Entrar / Registar</a>`;
  $("#btn-sair")?.addEventListener("click", async () => { await S.db.sair(); S.user = null; S.cfg = null; barra(); location.hash = "#inicio"; aviso("Sessão terminada."); });
}
function marcarNav(rota) {
  const grupo = { mod: "aprender", exercicios: "aprender", quiz: "quizzes", sim: "simular", guiada: "simular", lab: "bancada", equip: "equipamentos" }[rota] || rota;
  $$(".topo .nav-link").forEach(a => a.classList.toggle("ativo", a.getAttribute("href") === "#" + grupo));
}

// ------------------------------------------------------------------ router
const ROTAS = {};
function rota(nome, fn) { ROTAS[nome] = fn; }
async function navegar() {
  if (S.limpar) { try { S.limpar(); } catch { } S.limpar = null; }
  const h = decodeURIComponent(location.hash.slice(1)) || "inicio";
  const [base, ...resto] = h.split("-"); const arg = resto.join("-");
  marcarNav(base);
  const fn = ROTAS[h] || ROTAS[base] || ROTAS.inicio;
  try { await fn(arg); } catch (e) { console.error(e); app.innerHTML = `<div class="wrap py-5"><div class="vazio"><h2>Ocorreu um erro</h2><p>${esc(e.message)}</p><a class="btn btn-primary" href="#inicio">Voltar ao início</a></div></div>`; }
  window.scrollTo({ top: 0 });
  const col = $("#nav-menu"); if (col?.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(col).hide();
}
window.addEventListener("hashchange", navegar);
const pagina = (html) => { app.innerHTML = `<div class="wrap py-4">${html}</div>`; return app.firstElementChild; };
const ucDe = (k) => (MODS.find(m => m.id === k) || {}).uc;
const pill = (uc) => `<span class="uc-pill uc-${uc}">${uc}</span>`;
const chip = (m) => `<span class="chip" style="--c:${m.cor}">${m.id}</span>`;
function fechada(id) {
  const c = S.cfg; if (!c || S.user?.papel !== "aluno") return null;
  if (c.fechadas?.includes(id)) return "Esta atividade está fechada pelo professor.";
  const p = c.prazos?.[id]; if (p && new Date(p) < new Date()) return "O prazo desta atividade terminou em " + dataPt(p) + ".";
  return null;
}
async function carregarCfgTurma() { S.cfg = S.user?.turma_id ? await S.db.cfgTurma(S.user.turma_id).catch(() => null) : null; }

// ------------------------------------------------------------------ INÍCIO
rota("inicio", async () => {
  let continuar = "";
  if (S.user?.papel === "aluno") {
    const pr = await S.db.progresso(); const feitas = new Set(pr.map(p => p.secao));
    const prox = MODS.find(m => !feitas.has(m.id));
    if (prox) continuar = `<a class="btn btn-primary btn-lg" href="#mod-${prox.id}">Continuar: ${prox.id} · ${prox.titulo}</a>`;
  }
  pagina(`
    <section class="hero">
      <div class="eyebrow">${esc(CFG.laboratorio || "Laboratório de Eletrónica")} · ${esc(CFG.escola || "")}</div>
      <h1 class="mt-1">Eletricidade e Eletrónica: aprender, simular e medir</h1>
      <p class="lead mt-2">Os conteúdos das UC01988, UC01992 e UC03116, quizzes e testes online, simuladores, atividades no Tinkercad e no Multisim e as fichas das atividades de bancada da Sala E3. O professor acompanha o trabalho de cada aluno.</p>
      <div class="d-flex gap-2 flex-wrap mt-3">${continuar || (S.user ? `<a class="btn btn-primary btn-lg" href="#aprender">Começar a estudar</a>` : `<a class="btn btn-primary btn-lg" href="#entrar">Registar-me</a><a class="btn btn-outline-secondary btn-lg" href="#aprender">Ver os conteúdos</a>`)}</div>
    </section>
    <section class="mt-3"><div class="percurso">${UCS.map(([p, uc, verbo, nome]) => {
      const n = MODS.filter(m => m.parte === p).length;
      return `<div class="passo uc-${uc}" style="--c:var(--c)"><div class="verbo">${verbo}</div><div>${pill(uc)}</div><div class="fw-bold">${nome}</div>
        <div class="small txt-muted">${n} secções · ${QUIZZES.filter(q => q.uc === uc).length} quizzes/testes · ${SIMULADORES.filter(s => s.uc === uc).length} simuladores · ${BANCADA.filter(b => b.uc === uc).length + GUIADAS.filter(g => g.uc === uc).length} atividades</div>
        <a class="mt-auto" href="#aprender">Abrir as secções ${p} ${icon("seta", 16)}</a></div>`; }).join("")}</div></section>
    <section class="mt-4"><h2 class="h3 mb-3">Atalhos</h2><div class="atalhos">
      <a class="atalho" href="#quizzes">${icon("quiz", 30)}<div><b>Quizzes e testes</b><span>Formativos com correção imediata e testes com tempo.</span></div></a>
      <a class="atalho" href="#simular">${icon("sim", 30)}<div><b>Simular</b><span>9 simuladores e atividades guiadas no Tinkercad e no Multisim.</span></div></a>
      <a class="atalho" href="#bancada">${icon("bancada", 30)}<div><b>Bancada</b><span>Fichas com segurança, previsões, medições e erros.</span></div></a>
      <a class="atalho" href="#equipamentos">${icon("osc", 30)}<div><b>Equipamentos</b><span>Os 7 aparelhos da Sala E3: para que servem e como se usam.</span></div></a>
    </div></section>
    ${S.db.modo === "local" ? `<section class="mt-4"><div class="caixa caixa-comp"><div class="caixa-rot">Modo local</div><p class="mb-0">Os registos ficam guardados neste browser. Para entregar o trabalho ao professor, use «Exportar o meu trabalho» no painel. A escola pode ligar uma base de dados (Supabase) para que tudo fique centralizado — ver o guia de instalação.</p></div></section>` : ""}`);
});

// ------------------------------------------------------------------ ENTRAR / REGISTAR
rota("entrar", async () => {
  const sb = S.db.modo === "supabase";
  pagina(`<div class="row g-4">
    <div class="col-lg-6"><div class="painel painel-p"><h1 class="h2">Registar-me</h1>
      <form id="f-reg" class="d-grid gap-2" novalidate>
        <div><label class="form-label" for="r-nome">Nome</label><input class="form-control" id="r-nome" required autocomplete="name"></div>
        <div class="row g-2"><div class="col-6"><label class="form-label" for="r-num">N.º de aluno</label><input class="form-control" id="r-num" required inputmode="numeric"></div>
          <div class="col-6"><label class="form-label" for="r-cod">Código da turma</label><input class="form-control mono text-uppercase" id="r-cod" required maxlength="6" placeholder="ex.: ${sb ? "AB12CD" : "DEMO01"}"></div></div>
        <div><label class="form-label" for="r-email">Email institucional ${sb ? "" : "<span class='txt-muted'>(opcional)</span>"}</label><input class="form-control" id="r-email" type="email" ${sb ? "required" : ""} autocomplete="email"></div>
        <div><label class="form-label" for="r-pass">Palavra-passe (mín. 8 caracteres)</label><input class="form-control" id="r-pass" type="password" minlength="8" required autocomplete="new-password"></div>
        <div class="form-check"><input class="form-check-input" type="checkbox" id="r-ok" required><label class="form-check-label" for="r-ok">Li a <a href="#privacidade">informação sobre privacidade</a> e aceito que o professor veja as minhas tarefas e classificações.</label></div>
        <button class="btn btn-primary btn-lg mt-1">Criar conta</button><div class="small txt-muted">Não é pedida data de nascimento, morada, telefone nem fotografia.</div>
      </form></div></div>
    <div class="col-lg-6"><div class="painel painel-p mb-3"><h2>Entrar</h2>
      <form id="f-ent" class="d-grid gap-2" novalidate>
        <div><label class="form-label" for="e-id">${sb ? "Email" : "N.º de aluno ou email"}</label><input class="form-control" id="e-id" required autocomplete="username"></div>
        <div><label class="form-label" for="e-pass">Palavra-passe</label><input class="form-control" id="e-pass" type="password" required autocomplete="current-password"></div>
        <button class="btn btn-primary">Entrar</button></form></div>
      <div class="painel painel-p"><h2 class="h4">${icon("prof")} Sou professor(a)</h2>
      <form id="f-prof" class="d-grid gap-2" novalidate>${sb
        ? `<input class="form-control" id="p-email" type="email" placeholder="Email" aria-label="Email" autocomplete="username"><input class="form-control" id="p-pass" type="password" placeholder="Palavra-passe" aria-label="Palavra-passe" autocomplete="current-password">`
        : `<label class="form-label" for="p-pin">Código de acesso do professor</label><input class="form-control mono" id="p-pin" type="password" autocomplete="off"><div class="form-text">Código de acesso fornecido ao professor (modo local).</div>`}
        <button class="btn btn-outline-primary">Entrar como professor</button></form></div></div></div>`);
  const ok = async (u) => { S.user = u; await carregarCfgTurma(); barra(); aviso("Bem-vindo(a), " + esc(u.nome.split(" ")[0]) + "."); location.hash = u.papel === "professor" ? "#professor" : "#painel"; };
  $("#f-reg").addEventListener("submit", async (e) => {
    e.preventDefault(); const v = id => $("#" + id).value.trim();
    if (!v("r-nome") || !v("r-num") || !v("r-cod")) return aviso("Preencha o nome, o número e o código da turma.", "erro");
    if (v("r-pass").length < 8) return aviso("A palavra-passe deve ter pelo menos 8 caracteres.", "erro");
    if (!$("#r-ok").checked) return aviso("Para criar a conta tem de aceitar a informação sobre privacidade.", "erro");
    try { ok(await S.db.registar({ nome: v("r-nome"), numero: v("r-num"), codigo: v("r-cod"), email: v("r-email"), pass: $("#r-pass").value })); } catch (er) { aviso(er.message, "erro"); }
  });
  $("#f-ent").addEventListener("submit", async (e) => { e.preventDefault(); try { ok(await S.db.entrar({ numero: $("#e-id").value, pass: $("#e-pass").value })); } catch (er) { aviso(er.message, "erro"); } });
  $("#f-prof").addEventListener("submit", async (e) => {
    e.preventDefault();
    try { ok(sb ? await S.db.entrarProfessor({ email: $("#p-email").value, pass: $("#p-pass").value }) : await S.db.entrarProfessor({ pin: $("#p-pin").value })); } catch (er) { aviso(er.message, "erro"); }
  });
});

// ------------------------------------------------------------------ PAINEL DO ALUNO
rota("painel", async () => {
  if (!S.user) { location.hash = "#entrar"; return; }
  if (S.user.papel === "professor") { location.hash = "#professor"; return; }
  const [pr, tent, subs, notas] = await Promise.all([S.db.progresso(), S.db.tentativas({ alunoId: S.user.id }), S.db.submissoes({ alunoId: S.user.id }), S.db.notas().catch(() => [])]);
  const feitas = new Set(pr.map(p => p.secao));
  const turma = (await S.db.turmas().catch(() => [])).find(t => t.id === S.user.turma_id);
  const blocoUC = UCS.map(([p, uc, verbo]) => {
    const ms = MODS.filter(m => m.parte === p), n = ms.filter(m => feitas.has(m.id)).length;
    const tq = tent.filter(t => t.uc === uc), tqq = tq.filter(t => t.tipo !== "simulacao"), media = tqq.length ? tqq.reduce((a, t) => a + nota20(t.pontuacao, t.maximo), 0) / tqq.length : null;
    const sb = subs.filter(s => s.uc === uc), val = sb.filter(s => s.estado === "validada").length;
    const sims = new Set(tq.filter(t => t.tipo === "simulacao").map(t => t.atividade)).size;
    return `<div class="col-md-4"><div class="painel painel-p h-100 uc-${uc}" style="border-top:5px solid var(--c)">
      <div class="d-flex justify-content-between align-items-center">${pill(uc)}<span class="disp fs-4" style="color:var(--c)">${verbo}</span></div>
      <div class="mt-2 small">Secções estudadas: <b>${n}/${ms.length}</b></div><div class="barra mt-1" style="--c:var(--c)"><span style="width:${pct(n, ms.length)}%"></span></div>
      <div class="mt-2 small">Média de quizzes e testes: <b>${media === null ? "—" : fmt(media, 1) + " /20"}</b> (${tq.filter(t => t.tipo !== "simulacao").length} tentativas)</div>
      <div class="small">Simuladores concluídos: <b>${sims}</b> · Atividades validadas: <b>${val}/${sb.length}</b></div></div></div>`;
  }).join("");
  const est = s => `<span class="estado estado-${s}">${{ rascunho: "rascunho", submetida: "submetida", validada: "validada", a_corrigir: "a corrigir" }[s] || s}</span>`;
  const nomeAtiv = (a) => { const id = a.replace(/^lab-|^quiz-|^sim-/, ""); return (BANCADA.find(b => "lab-" + b.id === a)?.titulo) || (GUIADAS.find(g => g.id === a)?.titulo) || (QUIZZES.find(q => q.id === id)?.titulo) || (SIMULADORES.find(s => s.id === id)?.nome) || a; };
  pagina(`<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
      <div><div class="eyebrow">O meu painel</div><h1 class="mb-0">${esc(S.user.nome)}</h1><div class="txt-muted">N.º ${esc(S.user.numero || "—")} · ${esc(turma?.nome || "turma")}</div></div>
      <div class="d-flex gap-2 flex-wrap">${S.db.modo === "local" ? `<button class="btn btn-outline-primary" id="btn-exp">${icon("download", 18)} Exportar o meu trabalho</button>` : ""}</div></div>
    <div class="row g-3">${blocoUC}</div>
    <div class="row g-3 mt-1">
      <div class="col-lg-6"><div class="painel painel-p h-100"><h2 class="h4">Atividades (bancada e simulação guiada)</h2>
        ${subs.length ? `<div class="table-responsive"><table class="table table-sm align-middle tabela"><thead><tr><th>Atividade</th><th>Estado</th><th>Nota</th><th></th></tr></thead><tbody>
        ${subs.map(s => `<tr><td>${esc(nomeAtiv(s.atividade))}</td><td>${est(s.estado)}</td><td class="mono">${s.nota != null ? fmt(s.nota, 1) : "—"}</td><td>${s.feedback ? `<button class="btn btn-sm btn-outline-secondary" data-fb="${s.id}">Feedback</button>` : ""} <a class="btn btn-sm btn-outline-primary" href="#${s.atividade.startsWith("g-") ? "guiada-" + s.atividade : s.atividade}">Abrir</a></td></tr>`).join("")}</tbody></table></div>`
        : `<div class="vazio">Ainda não tem atividades. Comece por uma <a href="#bancada">ficha de bancada</a> ou uma <a href="#simular">atividade guiada</a>.</div>`}</div></div>
      <div class="col-lg-6"><div class="painel painel-p h-100"><h2 class="h4">Últimos quizzes, testes e simuladores</h2>
        ${tent.length ? `<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Atividade</th><th>Data</th><th>Nota</th></tr></thead><tbody>
        ${[...tent].sort((a, b) => (b.fim || "").localeCompare(a.fim || "")).slice(0, 12).map(t => `<tr><td>${esc(nomeAtiv(t.atividade))}</td><td class="small">${dataPt(t.fim)}</td><td class="mono">${fmt(nota20(t.pontuacao, t.maximo), 1)}${t.respostas?.some?.(r => r.pendente) ? " *" : ""}</td></tr>`).join("")}</tbody></table></div><div class="small txt-muted">* inclui resposta aberta por corrigir.</div>`
        : `<div class="vazio">Ainda sem resultados. Experimente o <a href="#quiz-QA">mini-quiz da Parte A</a>.</div>`}</div></div></div>
    ${notas.filter(n => n.aluno_id === S.user.id && n.obs).map(n => `<div class="caixa caixa-chave mt-3"><div class="caixa-rot">Observação do professor · ${n.uc}</div><p>${esc(n.obs)}</p></div>`).join("")}`);
  $("#btn-exp")?.addEventListener("click", async () => { const p = await S.db.pacoteAluno(); guardarFicheiro(`trabalho_${(S.user.numero || "aluno")}_${S.user.nome.split(" ")[0]}.json`, JSON.stringify(p), "application/json"); });
  $$("[data-fb]").forEach(b => b.onclick = () => { const s = subs.find(x => x.id === b.dataset.fb); janela({ titulo: "Feedback do professor", corpo: `<p>${esc(s.feedback)}</p><p class="small txt-muted">Validado por ${esc(s.validado_por || "—")} em ${dataPt(s.validado_em)}</p>` }); });
});

// ------------------------------------------------------------------ APRENDER
rota("aprender", async () => {
  const feitas = S.user?.papel === "aluno" ? new Set((await S.db.progresso()).map(p => p.secao)) : new Set();
  pagina(`<div class="eyebrow">Aprender</div><h1>Conteúdos por unidade de competência</h1>
    <p class="txt-muted" style="max-width:70ch">Cada secção tem objetivos, uma pergunta de arranque, a teoria com figuras, exemplos e exercícios com a resolução escondida, e um modo de projeção para a aula.</p>
    ${UCS.map(([p, uc, , nome]) => `<section class="mt-4"><div class="d-flex align-items-center gap-2 flex-wrap mb-2">${pill(uc)}<h2 class="h3 mb-0">${nome}</h2>
      <a class="ms-auto small" href="#exercicios-${uc}">Banco de exercícios ${uc} ${icon("seta", 14)}</a></div>
      <div class="mods">${MODS.filter(m => m.parte === p).map(m => `<a class="mod-card" style="--c:${m.cor}" href="#mod-${m.id}">${chip(m)}<div><div class="tit">${m.titulo}</div><div class="sub">${m.blocos.length} diapositivos · ${m.blocos.filter(b => b.tipo === "ex").length} exercícios</div></div>${feitas.has(m.id) ? `<span class="feito" title="Estudada">${icon("ok", 20)}</span>` : ""}</a>`).join("")}</div></section>`).join("")}`);
});

function htmlBloco(b, i, m) {
  const figs = (b.tipo === "ex" ? [b.fig_q].filter(Boolean) : b.figs || []);
  const fig = figs.map(f => `<div class="fig-wrap mb-2"><img class="fig" loading="lazy" src="img/fig/${f}.webp" alt="Figura: ${esc(b.titulo.replace(/<[^>]+>/g, ""))}"><span class="lupa">Clique para ampliar</span></div>`).join("");
  const badge = b.tipo === "ex" ? `<span class="badge-tipo b-exercicio">Exercício</span>` : b.badge ? `<span class="badge-tipo b-${b.badge}">${{ exemplo: "Exemplo", solucao: "Resolução", exercicio: "Exercício", comp: "Complemento UC", sim: "Multisim" }[b.badge] || b.badge}</span>` : "";
  if (b.tipo === "ex") {
    return `<article class="bloco" id="b${i}" data-bloco="${i}"><div class="d-flex gap-2 align-items-center mb-2">${badge}<h3 class="mb-0">${b.titulo}</h3></div>
      <div class="bloco-corpo ${fig ? "" : "sem-fig"}"><div class="texto">${b.enun}</div>${fig ? `<div>${fig}</div>` : ""}</div>
      <div class="mt-2"><label class="form-label small" for="t${i}">O meu raciocínio (opcional)</label><textarea class="form-control" id="t${i}" rows="2" placeholder="Escreva aqui a sua resolução antes de ver a do professor."></textarea>
      <button class="btn btn-outline-primary btn-sm mt-2" data-resol="${i}">Já tentei — mostrar a resolução</button></div>
      <div class="resol mt-3" id="r${i}" hidden><div class="d-flex gap-2 align-items-center mb-2"><span class="badge-tipo b-solucao">Resolução</span></div>
        <div class="bloco-corpo ${b.fig ? "" : "sem-fig"}"><div class="texto">${b.resol}</div>${b.fig ? `<div><img class="fig" loading="lazy" src="img/fig/${b.fig}.webp" alt="Esquema com os resultados"></div>` : ""}</div></div>
      ${b.orig ? `<div class="orig">Origem: ${b.orig}</div>` : ""}</article>`;
  }
  if (b.tipo === "cartao") return `<article class="bloco arranque" id="b${i}" data-bloco="${i}" style="${b.subtipo === "chave" ? "background:var(--surface-2);border-color:var(--accent)" : ""}"><div class="eyebrow">${b.subtipo === "perg" ? "Pergunta à turma" : "Ideia-chave"}</div><h3>${b.titulo}</h3><div class="texto">${b.html}</div></article>`;
  return `<article class="bloco" id="b${i}" data-bloco="${i}"><div class="d-flex gap-2 align-items-center mb-2 flex-wrap">${badge}<h3 class="mb-0">${b.titulo}</h3></div>
    <div class="bloco-corpo ${fig ? "" : "sem-fig"}"><div class="texto">${b.html}</div>${fig ? `<div>${fig}</div>` : ""}</div>${b.orig ? `<div class="orig">Origem: ${b.orig}</div>` : ""}</article>`;
}

rota("mod", async (k) => {
  const m = MODS.find(x => x.id === k); if (!m) { location.hash = "#aprender"; return; }
  const i0 = MODS.indexOf(m), ant = MODS[i0 - 1], seg = MODS[i0 + 1];
  const sims = SIMULADORES.filter(s => s.secao === m.id), labs = BANCADA.filter(b => b.secao === m.id), gds = GUIADAS.filter(g => g.secao === m.id);
  const qz = QUIZZES.filter(q => q.uc === m.uc && q.modo === "formativo").slice(0, 3);
  const el = pagina(`<div class="mod-cab mb-3" style="--c:${m.cor}">
      <div class="d-flex flex-wrap gap-3 align-items-center"><div class="k">${m.id}</div>
        <div class="me-auto"><div class="d-flex gap-2 align-items-center">${pill(m.uc)}<span class="small txt-muted">Origem: ${m.orig || ""}</span></div><h1 class="mb-0">${m.titulo}</h1></div>
        <button class="btn btn-outline-secondary" id="btn-proj">${icon("projetar", 18)} Modo projeção</button></div>
      ${m.realiz ? `<div class="small mt-2"><b>Na UC, serve a realização:</b> ${m.realiz}</div>` : ""}</div>
    <div class="layout-mod"><nav class="toc painel p-2" aria-label="Nesta secção"><div class="eyebrow px-2 pt-1">Nesta secção</div>
        <a href="#mod-${m.id}" data-ir="obj">Objetivos e arranque</a>${m.blocos.map((b, i) => `<a href="#mod-${m.id}" data-ir="b${i}">${b.tipo === "ex" ? "✎ " : ""}${b.titulo.replace(/<[^>]+>/g, "")}</a>`).join("")}
        <a href="#mod-${m.id}" data-ir="praticar">Praticar</a></nav>
      <div class="d-grid gap-3">
        <div class="row g-3" id="obj"><div class="col-md-6"><div class="caixa caixa-obj h-100 m-0"><div class="caixa-rot">Objetivos — no fim, sabes…</div><ul class="mb-0">${m.obj.map(o => `<li>${o}</li>`).join("")}</ul></div></div>
          <div class="col-md-6"><div class="arranque h-100"><div class="eyebrow">Pergunta de arranque</div><div class="q">${(m.arranque || "").replace(/<p><span class="txt-muted">.*$/s, "").replace(/<\/?p>/g, "")}</div>
          <button class="btn btn-sm btn-outline-secondary mt-2" id="btn-pista">Ver pista</button><div id="pista" class="mt-2" hidden>${(m.arranque || "").match(/<span class="txt-muted">(.*?)<\/span>/s)?.[1] || ""}</div></div></div></div>
        ${m.blocos.map((b, i) => htmlBloco(b, i, m)).join("")}
        <section class="bloco" id="praticar"><h3>Praticar e aplicar</h3><div class="row g-3">
          <div class="col-md-4"><div class="eyebrow mb-1">Quizzes</div>${qz.map(q => `<a class="d-block" href="#quiz-${q.id}">${q.titulo}</a>`).join("")}</div>
          <div class="col-md-4"><div class="eyebrow mb-1">Simular</div>${sims.map(s => `<a class="d-block" href="#sim-${s.id}">${s.id} · ${s.nome}</a>`).join("") || ""}${gds.map(g => `<a class="d-block" href="#guiada-${g.id}">${g.ferramenta}: ${g.titulo}</a>`).join("") || (sims.length ? "" : `<span class="txt-muted">—</span>`)}</div>
          <div class="col-md-4"><div class="eyebrow mb-1">Bancada (Sala E3)</div>${labs.map(l => `<a class="d-block" href="#lab-${l.id}">Atividade ${l.id.replace("-", ".")} · ${l.titulo}</a>`).join("") || `<span class="txt-muted">—</span>`}</div></div>
          ${S.user?.papel === "aluno" ? `<button class="btn btn-primary mt-3" id="btn-estudada">${icon("ok", 18)} Marcar a secção como estudada</button>` : ""}</section>
        <div class="d-flex justify-content-between gap-2 flex-wrap">${ant ? `<a class="btn btn-outline-secondary" href="#mod-${ant.id}">${icon("voltar", 16)} ${ant.id} · ${ant.titulo}</a>` : "<span></span>"}${seg ? `<a class="btn btn-outline-secondary" href="#mod-${seg.id}">${seg.id} · ${seg.titulo} ${icon("seta", 16)}</a>` : ""}</div>
      </div></div>`);
  el.addEventListener("click", (e) => {
    const a = e.target.closest("[data-ir]"); if (a) { e.preventDefault(); document.getElementById(a.dataset.ir)?.scrollIntoView({ behavior: "smooth" }); return; }
    const r = e.target.closest("[data-resol]"); if (r) { const box = $("#r" + r.dataset.resol); box.hidden = !box.hidden; r.textContent = box.hidden ? "Já tentei — mostrar a resolução" : "Esconder a resolução"; }
  });
  $("#btn-pista").onclick = () => { $("#pista").hidden = false; };
  $("#btn-estudada")?.addEventListener("click", async () => { await S.db.marcarProgresso(m.id); aviso(`Secção ${m.id} marcada como estudada.`); });
  $("#btn-proj").onclick = () => projecao(m);
});

function projecao(m) {
  const slides = [`<div class="text-center py-4"><div class="eyebrow">${m.uc}</div><div class="disp" style="font-size:5em;color:${m.cor};line-height:1">${m.id}</div><h2 style="font-size:2em">${m.titulo}</h2>
      <div class="caixa caixa-obj text-start mx-auto mt-4" style="max-width:900px"><div class="caixa-rot">Objetivos — no fim, sabes…</div><ul>${m.obj.map(o => `<li>${o}</li>`).join("")}</ul></div></div>`,
    `<div class="arranque mx-auto" style="max-width:1000px;margin-top:8vh"><div class="eyebrow">Pergunta de arranque</div><div class="q" style="font-size:1.6em">${m.arranque || ""}</div></div>`];
  m.blocos.forEach((b, i) => {
    if (b.tipo === "ex") {
      slides.push(htmlBloco({ ...b, resol: "" }, "p" + i, m).replace(/<div class="mt-2"><label[\s\S]*?<\/button><\/div>/, "").replace(/<div class="resol[\s\S]*?<\/div><\/div><\/div>/, ""));
      slides.push(`<article class="bloco"><div class="d-flex gap-2 align-items-center mb-2"><span class="badge-tipo b-solucao">Resolução</span><h3 class="mb-0">${b.titulo}</h3></div><div class="bloco-corpo ${b.fig ? "" : "sem-fig"}"><div class="texto">${b.resol}</div>${b.fig ? `<div><img class="fig" src="img/fig/${b.fig}.webp" alt=""></div>` : ""}</div></article>`);
    } else slides.push(htmlBloco(b, "p" + i, m));
  });
  let i = 0;
  const ov = document.createElement("div"); ov.className = "projecao"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Modo projeção");
  ov.innerHTML = `<div class="proj-corpo" style="--c:${m.cor}"></div><div class="proj-barra"><span class="small txt-muted">${m.id} · ${m.titulo} — setas ← → para navegar, Esc para sair</span>
    <div class="d-flex gap-2 align-items-center"><button class="btn btn-outline-secondary" data-p="-1" aria-label="Anterior">${icon("voltar", 18)}</button><span class="mono" id="proj-n"></span><button class="btn btn-outline-secondary" data-p="1" aria-label="Seguinte">${icon("seta", 18)}</button><button class="btn btn-primary" data-p="x">Sair</button></div></div>`;
  document.body.appendChild(ov);
  const mostrar = () => { ov.querySelector(".proj-corpo").innerHTML = slides[i]; ov.querySelector("#proj-n").textContent = `${i + 1}/${slides.length}`; };
  const tecla = (e) => { if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { i = Math.min(slides.length - 1, i + 1); mostrar(); e.preventDefault(); } if (e.key === "ArrowLeft" || e.key === "PageUp") { i = Math.max(0, i - 1); mostrar(); } if (e.key === "Escape") sair(); };
  const sair = () => { document.removeEventListener("keydown", tecla); ov.remove(); try { document.fullscreenElement && document.exitFullscreen(); } catch { } };
  ov.addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (!b) return; if (b.dataset.p === "x") return sair(); i = Math.max(0, Math.min(slides.length - 1, i + +b.dataset.p)); mostrar(); });
  document.addEventListener("keydown", tecla); mostrar();
  ov.requestFullscreen?.().catch(() => { });
}

rota("exercicios", async (uc) => {
  const lista = BANCO.exercicios[uc]; if (!lista) { location.hash = "#aprender"; return; }
  const el = pagina(`<div class="eyebrow">${pill(uc)} Banco de exercícios do manual</div><h1>${UCNOME[uc]}</h1>
    <p class="txt-muted">Nível: ● iniciação · ●● intermédio · ●●● avançado. Tente primeiro; depois veja a solução.</p>
    <div class="d-grid gap-2">${lista.map((x, i) => `<div class="painel painel-p"><div class="d-flex gap-2 align-items-center flex-wrap"><span class="chip" style="--c:var(--accent)">${x.id}</span><span class="small" title="Nível">${"●".repeat(x.nivel)}</span><span class="small txt-muted ms-auto">Fonte: ${esc(x.fonte)}</span></div>
      <p class="mt-2 mb-2">${x.enun}</p><button class="btn btn-sm btn-outline-primary" data-s="${i}">Ver solução</button><div class="caixa caixa-res mt-2" id="s${i}" hidden><div class="caixa-rot">Solução</div><p>${x.sol}</p></div></div>`).join("")}</div>`);
  el.addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (b) { const s = $("#s" + b.dataset.s); s.hidden = !s.hidden; } });
});

// ------------------------------------------------------------------ QUIZZES
rota("quizzes", async () => {
  const tent = S.user?.papel === "aluno" ? await S.db.tentativas({ alunoId: S.user.id }) : [];
  const melhor = (id) => { const t = tent.filter(x => x.atividade === "quiz-" + id); return t.length ? Math.max(...t.map(x => nota20(x.pontuacao, x.maximo))) : null; };
  pagina(`<div class="eyebrow">Quizzes e testes</div><h1>Verificar o que sabe</h1>
    <p class="txt-muted" style="max-width:70ch">Os quizzes formativos podem repetir-se e mostram logo a explicação. Os testes têm tempo limite e uma só tentativa. As perguntas de cálculo usam valores diferentes em cada tentativa; escreva os números com vírgula decimal.</p>
    ${UCS.map(([, uc, , nome]) => `<section class="mt-4"><div class="d-flex gap-2 align-items-center mb-2">${pill(uc)}<h2 class="h4 mb-0">${nome}</h2></div><div class="row g-2">
      ${QUIZZES.filter(q => q.uc === uc).map(q => { const b = melhor(q.id), f = fechada("quiz-" + q.id);
        return `<div class="col-md-6 col-lg-4"><div class="painel painel-p h-100 d-flex flex-column gap-1">
        <div class="d-flex justify-content-between gap-2"><span class="badge-tipo ${q.modo === "teste" ? "b-exercicio" : "b-exemplo"}">${q.modo === "teste" ? "Teste · " + q.tempo + " min" : "Formativo"}</span>${b !== null ? `<span class="mono small">melhor: ${fmt(b, 1)}/20</span>` : ""}</div>
        <div class="fw-bold mt-1">${q.titulo}</div><div class="small txt-muted">${q.desc}</div>
        <div class="mt-auto pt-2">${f ? `<span class="small" style="color:var(--bad)">${f}</span>` : `<a class="btn btn-sm btn-primary" href="#quiz-${q.id}">${q.modo === "teste" ? "Iniciar teste" : "Começar"}</a>`}</div></div></div>`; }).join("")}</div></section>`).join("")}`);
});
rota("quiz", async (id) => {
  const q = QUIZZES.find(x => x.id === id); if (!q) { location.hash = "#quizzes"; return; }
  const f = fechada("quiz-" + id); if (f) { pagina(`<div class="vazio"><h2>${q.titulo}</h2><p>${f}</p><a href="#quizzes">Voltar</a></div>`); return; }
  if (q.modo === "teste") {
    if (!S.user) { pagina(`<div class="vazio"><h2>${q.titulo}</h2><p>Para fazer um teste tem de entrar na sua conta.</p><a class="btn btn-primary" href="#entrar">Entrar</a></div>`); return; }
    if (S.user.papel === "aluno" && (await S.db.tentativas({ alunoId: S.user.id, atividade: "quiz-" + id })).length) {
      pagina(`<div class="vazio"><h2>${q.titulo}</h2><p>Já entregou este teste. O resultado está no seu <a href="#painel">painel</a>.</p></div>`); return; }
    const box = pagina(`<div class="painel painel-p mx-auto" style="max-width:640px"><div class="eyebrow">${q.uc}</div><h1>${q.titulo}</h1><p>${q.desc}</p>
      <ul><li>O relógio começa quando carregar em «Começar».</li><li>Só pode entregar uma vez.</li><li>Tenha papel, calculadora e o formulário.</li></ul>
      <button class="btn btn-primary btn-lg" id="btn-ini">Começar o teste</button></div>`);
    $("#btn-ini").onclick = async () => { const extra = (await S.db.perguntasExtra().catch(() => [])).filter(p => p.uc === q.uc).map((p, i) => ({ ...p, id: "PX-" + (p.id || i) })); S.limpar = await executarQuiz(box, q, { db: S.db, user: S.user, cfg: S.cfg, extra }); };
    return;
  }
  const box = pagina("");
  S.limpar = await executarQuiz(box, q, { db: S.db, user: S.user, cfg: S.cfg });
});

// ------------------------------------------------------------------ SIMULAR
rota("simular", async () => {
  const tent = S.user?.papel === "aluno" ? await S.db.tentativas({ alunoId: S.user.id }) : [];
  const subs = S.user?.papel === "aluno" ? await S.db.submissoes({ alunoId: S.user.id }) : [];
  pagina(`<div class="eyebrow">Simular</div><h1>Simulação virtual</h1>
    <p class="txt-muted" style="max-width:70ch">Simule antes de montar. Os simuladores deste site funcionam no browser; as atividades guiadas usam o Tinkercad Circuits (navegador) e o NI Multisim instalado nos PC da Sala E3.</p>
    <h2 class="h4 mt-4">Simuladores do site</h2><div class="row g-2">${SIMULADORES.map(s => { const n = tent.filter(t => t.atividade === "sim-" + s.id); const b = n.length ? Math.max(...n.map(t => nota20(t.pontuacao, t.maximo))) : null;
      return `<div class="col-md-6 col-lg-4"><a class="mod-card h-100 uc-${s.uc}" style="--c:var(--c)" href="#sim-${s.id}"><span class="chip" style="--c:var(--c)">${s.id}</span><div><div class="tit">${s.nome}</div><div class="sub">${s.resumo}</div>${b !== null ? `<div class="small mono mt-1">melhor: ${fmt(b, 1)}/20</div>` : ""}</div></a></div>`; }).join("")}</div>
    <h2 class="h4 mt-4">Atividades guiadas — Tinkercad e Multisim</h2><div class="row g-2">${GUIADAS.map(g => { const s = subs.find(x => x.atividade === g.id);
      return `<div class="col-md-6"><a class="mod-card h-100 uc-${g.uc}" style="--c:var(--c)" href="#guiada-${g.id}"><span class="chip" style="--c:var(--c)">${g.ferramenta === "Tinkercad" ? "TK" : "MS"}</span><div><div class="tit">${g.ferramenta}: ${g.titulo}</div><div class="sub">${g.objetivo}</div>${s ? `<span class="estado estado-${s.estado} mt-1">${s.estado.replace("_", " ")}</span>` : ""}</div></a></div>`; }).join("")}</div>`);
});
rota("sim", async (id) => {
  const s = SIMULADORES.find(x => x.id === id); if (!s) { location.hash = "#simular"; return; }
  const m = MODS.find(x => x.id === s.secao);
  const el = pagina(`<div class="d-flex flex-wrap gap-2 align-items-end justify-content-between mb-3"><div><div class="eyebrow">${pill(s.uc)} Simulador ${s.id} · secção <a href="#mod-${s.secao}">${s.secao} ${m ? "— " + m.titulo : ""}</a></div><h1 class="mb-0">${s.nome}</h1></div><a class="btn btn-outline-secondary" href="#simular">${icon("voltar", 16)} Simuladores</a></div><div id="sim-box"></div>`);
  S.limpar = montarSimulador(s.id, $("#sim-box", el), {
    registar: async (r) => {
      if (!S.user) { aviso("Entre na sua conta para guardar o resultado.", "info"); return false; }
      if (S.user.papel !== "aluno") { aviso("Resultado não guardado (sessão de professor).", "info"); return false; }
      try { await S.db.registarTentativa({ atividade: "sim-" + s.id, tipo: "simulacao", uc: s.uc, secao: s.secao, ...r }); aviso("Resultado guardado no seu painel."); return true; } catch (e) { aviso(e.message, "erro"); return false; }
    }
  });
});
rota("guiada", async (id) => { const g = GUIADAS.find(x => x.id === id); if (!g) { location.hash = "#simular"; return; } const el = pagina(""); await vistaGuiada(el, g, S, fechada); });

// ------------------------------------------------------------------ BANCADA
rota("bancada", async () => {
  const subs = S.user?.papel === "aluno" ? await S.db.submissoes({ alunoId: S.user.id }) : [];
  pagina(`<div class="eyebrow">${esc(CFG.laboratorio || "Sala E3")}</div><h1>Atividades de bancada</h1>
    <p class="txt-muted" style="max-width:70ch">Cada ficha começa pela lista de segurança. Depois: previsões e simulação, montagem, registo das medições (com cálculo automático dos erros), análise e entrega ao professor, que valida a atividade na bancada.</p>
    ${UCS.slice(0, 2).map(([, uc, , nome]) => `<section class="mt-4"><div class="d-flex gap-2 align-items-center mb-2">${pill(uc)}<h2 class="h4 mb-0">${nome}</h2></div><div class="row g-2">
      ${BANCADA.filter(b => b.uc === uc).map(b => { const s = subs.find(x => x.atividade === "lab-" + b.id); return `<div class="col-md-6"><a class="mod-card h-100 uc-${uc}" style="--c:var(--c)" href="#lab-${b.id}"><span class="chip" style="--c:var(--c)">${b.id.replace("-", ".")}</span><div><div class="tit">${b.titulo}</div><div class="sub">${b.objetivo}</div>
        <div class="small mt-1">${b.equip.map(e => esc(EQUIPAMENTOS.find(x => x.id === e)?.nome.split(" ").slice(-1)[0] || e)).join(" · ")}</div>${s ? `<span class="estado estado-${s.estado} mt-1">${s.estado.replace("_", " ")}</span>` : ""}</div></a></div>`; }).join("")}</div></section>`).join("")}`);
});
rota("lab", async (id) => { const b = BANCADA.find(x => x.id === id); if (!b) { location.hash = "#bancada"; return; } const el = pagina(""); await vistaLab(el, b, S, fechada); });

// ------------------------------------------------------------------ EQUIPAMENTOS
rota("equipamentos", async () => {
  pagina(`<div class="eyebrow">${esc(CFG.laboratorio || "Sala E3")}</div><h1>Equipamentos</h1>
    <p class="txt-muted" style="max-width:72ch">Características confirmadas em fichas do fabricante e de fornecedores (ligação «Fonte» em cada cartão). Antes de usar um aparelho, leia o seu manual.</p>
    <div class="equip-grid mt-3">${EQUIPAMENTOS.map(e => `<article class="painel painel-p equip" id="eq-${e.id}">
      <div class="d-flex gap-3 align-items-center"><div class="ico">${icon(e.icon, 32)}</div><div><div class="eyebrow">${e.tipo}</div><h2 class="h5 mb-0">${e.nome}</h2></div></div>
      <ul class="small mb-0">${e.carac.map(c => `<li>${c}</li>`).join("")}</ul>
      <div><b>Para que serve:</b> ${e.uso}</div>
      <details><summary class="fw-bold">Como usar</summary><ol class="small mt-2">${e.passos.map(p => `<li>${p}</li>`).join("")}</ol></details>
      <div class="caixa caixa-seg my-0"><div class="caixa-rot">Cuidados</div><ul class="mb-0 small">${e.cuidados.map(c => `<li>${c}</li>`).join("")}</ul></div>
      <div class="small">Usado nas atividades: ${e.ativ.map(a => `<a href="#lab-${a}">${a.replace("-", ".")}</a>`).join(", ")}</div>
      <a class="small mt-auto" href="${e.fonte}" target="_blank" rel="noopener">Fonte das características ${icon("link", 14)}</a></article>`).join("")}</div>`);
});

// ------------------------------------------------------------------ FORMULÁRIO · ERRATA · GLOSSÁRIO
rota("formulario", async () => {
  const tab = (rows, cab) => `<div class="table-responsive"><table class="table tabela align-middle"><thead><tr>${cab.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td class="${i === 1 && cab.length === 2 ? "mono" : ""}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const el = pagina(`<div class="eyebrow">Consulta</div><h1>Formulário, errata e glossário</h1>
    <ul class="nav nav-tabs mt-3" role="tablist"><li class="nav-item"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#t-form" type="button">Formulário</button></li>
      <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#t-err" type="button">Errata</button></li><li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#t-glo" type="button">Glossário</button></li></ul>
    <div class="tab-content painel painel-p" style="border-top:0;border-radius:0 0 10px 10px">
      <div class="tab-pane fade show active" id="t-form"><div class="row g-3"><div class="col-lg-6 uc-UC01988" style="--c:var(--c)"><h2 class="h4">${pill("UC01988")}</h2>${tab(FORMULARIO.UC01988, ["Tema", "Expressões"])}</div><div class="col-lg-6 uc-UC01992" style="--c:var(--c)"><h2 class="h4">${pill("UC01992")}</h2>${tab(FORMULARIO.UC01992, ["Tema", "Expressões"])}</div></div></div>
      <div class="tab-pane fade" id="t-err"><p class="txt-muted">Correções feitas aos diapositivos originais das UFCD 6007 e 6008 — os conteúdos deste site já as incluem.</p>${tab(ERRATA, ["UFCD · diap.", "Original", "Correção"])}</div>
      <div class="tab-pane fade" id="t-glo"><input class="form-control mb-3" id="g-pesq" placeholder="Pesquisar no glossário…" aria-label="Pesquisar no glossário"><dl id="g-lista" class="row mb-0"></dl></div></div>`);
  const lista = (f = "") => { const n = f.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
    $("#g-lista").innerHTML = GLOSSARIO.filter(([t, d]) => (t + d).toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").includes(n)).map(([t, d]) => `<dt class="col-sm-4">${t}</dt><dd class="col-sm-8">${d}</dd>`).join("") || `<div class="vazio">Nenhum termo encontrado.</div>`; };
  lista(); $("#g-pesq").oninput = (e) => lista(e.target.value);
});

rota("privacidade", async () => {
  pagina(`<div class="painel painel-p" style="max-width:820px"><div class="eyebrow">RGPD</div><h1>Privacidade e créditos</h1>
    <h2 class="h4 mt-3">Que dados guardamos</h2><p>Nome, número de aluno, turma e, se indicado, o email institucional; as respostas aos quizzes e testes, os resultados dos simuladores, as fichas de bancada (incluindo fotografias das montagens) e as classificações e observações do professor.</p>
    <h2 class="h4">Para quê</h2><p>Apenas para apoio à aprendizagem e avaliação nas UC01988, UC01992 e UC03116. O responsável pelo tratamento é o ${esc(CFG.escola || "Agrupamento")}.</p>
    <h2 class="h4">Quem vê</h2><p>O aluno vê apenas os seus registos; o professor vê os registos das suas turmas. Nenhum aluno vê classificações de outros.</p>
    <h2 class="h4">Durante quanto tempo</h2><p>Até ao fim do ano letivo seguinte; depois são apagados. Pode pedir ao professor o acesso, a correção ou o apagamento dos seus dados.</p>
    <h2 class="h4">Fotografias</h2><p>As fotografias de montagens não devem mostrar rostos.</p>
    <p class="small txt-muted">Modo atual: <b>${S.db.modo === "local" ? "local — os dados ficam só neste browser" : "base de dados da escola (Supabase, região UE)"}</b>.</p>
    <h2 class="h4 mt-4">Créditos</h2><p>Conteúdos: apresentações das UFCD 6007 e 6008 e Manual de Exploração e Aplicação — autoria dos originais: Fernando Coelho. Licença <a href="https://creativecommons.org/licenses/by-nc/4.0/deed.pt" target="_blank" rel="noopener">CC BY-NC 4.0</a>.</p>
    <p class="small">Bibliotecas: Bootstrap 5.3.3, p5.js 1.9.4, Chart.js 4.4.1, supabase-js 2.45.4. Tipos de letra: Source Sans 3, Barlow Semi Condensed, JetBrains Mono (Google Fonts).</p></div>`);
});

rota("professor", async (arg) => {
  if (S.user?.papel !== "professor") { pagina(`<div class="vazio"><h2>Área do professor</h2><p>Entre com a conta de professor.</p><a class="btn btn-primary" href="#entrar">Entrar</a></div>`); return; }
  const el = pagina(""); S.limpar = await vistaProfessor(el, S, arg);
});

// ------------------------------------------------------------------ DOCUMENTOS
const DOCS = [
  ["documentos/Eletricidade_Eletronica_Teoria_por_UC.pdf", "Manual-apresentação: teoria por UC", "216 diapositivos para projetar, organizados por UC01988, UC01992 e UC03116, com exercícios resolvidos, mini-quizzes, formulário e errata.", "PDF"],
  ["documentos/Manual_Circuitos_UC01988_UC01992_UC03116.pdf", "Manual de exploração e aplicação (professor)", "Enquadramento das UC, atividades práticas, guias de Tinkercad e Multisim, banco de exercícios, quizzes e provas-modelo.", "PDF"],
  ["documentos/Prompt_manual_apresentacao.md", "Prompt do manual-apresentação", "Instruções usadas para criar o manual-apresentação.", "Texto"],
  ["documentos/Prompt_revisao_manual.md", "Prompt de revisão do manual", "Instruções para rever e aprofundar o manual do professor.", "Texto"],
  ["documentos/Prompt_website_laboratorio_virtual.md", "Prompt deste website", "Especificação usada para criar o Laboratório Virtual E3.", "Texto"]];
rota("documentos", async () => {
  pagina(`<div class="eyebrow">Recursos</div><h1>Documentos</h1><p class="txt-muted" style="max-width:70ch">Abrem num separador novo. Os PDF podem ser projetados ou descarregados.</p>
    <div class="d-grid gap-2 mt-3">${DOCS.map(([h, t, dsc, tp]) => `<a class="atalho" href="${h}" target="_blank" rel="noopener">${icon(tp === "PDF" ? "livro" : "formula", 30)}<div><b>${t}</b><span>${dsc}</span></div><span class="ms-auto badge-tipo b-exemplo">${tp}</span></a>`).join("")}</div>`);
});

// ------------------------------------------------------------------ figuras ampliáveis
document.addEventListener("click", (e) => {
  const im = e.target.closest("img.fig"); if (!im || e.target.closest(".lightbox")) return;
  const lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Figura ampliada");
  lb.innerHTML = `<div class="lb-barra"><span class="small">${esc(im.alt || "")} — clique na imagem para aproximar; Esc para fechar</span><button class="btn btn-light" type="button">Fechar</button></div><div class="lb-img"><img src="${im.src}" alt="${esc(im.alt || "")}"></div>`;
  const fechar = () => { document.removeEventListener("keydown", tecla); lb.remove(); };
  const tecla = (k) => { if (k.key === "Escape") fechar(); };
  lb.querySelector("button").onclick = fechar;
  lb.querySelector(".lb-img").onclick = (k) => { if (k.target.tagName === "IMG") k.target.classList.toggle("zoom"); else fechar(); };
  document.addEventListener("keydown", tecla); document.body.appendChild(lb); lb.querySelector("button").focus();
});

// ------------------------------------------------------------------ arranque
(async function () {
  aplicarTema();
  $("#btn-tema").onclick = () => aplicarTema(document.documentElement.getAttribute("data-bs-theme") === "dark" ? "light" : "dark");
  try { S.db = await criarDB(); S.user = S.db.user; await carregarCfgTurma(); }
  catch (e) { console.error(e); }
  $("#modo-dados").textContent = S.db.modo === "local" ? "Modo local (dados neste browser)" : "Base de dados da escola";
  barra(); navegar();
})();
