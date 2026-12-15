// Camada de dados: modo local (localStorage) e modo Supabase (PostgreSQL + RLS).
// Ambas as implementações expõem a mesma interface assíncrona, usada pelo resto do site.

const CFG = window.LAB_CONFIG || { modo: "local" };
const CHAVE = "lab-ee-e3-v1";
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(16).slice(2));
const agora = () => new Date().toISOString();

async function hash(txt) {
  try {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("lab-e3:" + txt));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  } catch { return "h:" + btoa(unescape(encodeURIComponent(txt))); }
}
function codigoTurma() {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let s = "";
  for (let i = 0; i < 6; i++) s += a[Math.floor(Math.random() * a.length)];
  return s;
}

// ------------------------------------------------------------------ modo local
class LocalDB {
  constructor() { this.modo = "local"; this.mem = null; this.user = null; }
  _vazio() {
    return { users: [], turmas: [], tentativas: [], submissoes: [], progresso: [], cfg: {}, notas: [],
             perguntas: [], pesos: { ...(CFG.pesos || { conhecimentos: 40, capacidades: 40, atitudes: 20 }) }, sessao: null };
  }
  _ler() {
    if (this.mem) return this.mem;
    try { this.mem = JSON.parse(localStorage.getItem(CHAVE)) || this._vazio(); } catch { this.mem = this._vazio(); }
    for (const [k, v] of Object.entries(this._vazio())) if (!(k in this.mem)) this.mem[k] = v;
    return this.mem;
  }
  _gravar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(this.mem)); return true; }
    catch (e) { console.warn("Armazenamento local indisponível ou cheio", e); return false; }
  }
  async init() {
    const d = this._ler();
    if (!d.turmas.length) d.turmas.push({ id: uid(), nome: "Turma de demonstração", ano_letivo: CFG.anoLetivo, codigo: "DEMO01" });
    if (d.sessao === "prof-local") this.user = { id: "prof-local", nome: "Professor(a)", papel: "professor" };
    else if (d.sessao) this.user = d.users.find(u => u.id === d.sessao) || null;
    this._gravar();
    return this.user;
  }
  async registar({ nome, numero, codigo, email, pass }) {
    const d = this._ler();
    const t = d.turmas.find(t => t.codigo.toUpperCase() === String(codigo || "").trim().toUpperCase());
    if (!t) throw new Error("Código de turma desconhecido. Peça o código ao professor.");
    if (d.users.some(u => String(u.numero) === String(numero) && u.turma_id === t.id))
      throw new Error("Já existe um registo com esse número nesta turma. Use «Entrar».");
    const u = { id: uid(), nome: nome.trim(), numero: String(numero).trim(), email: (email || "").trim(), turma_id: t.id,
                papel: "aluno", pass: await hash(pass), criado: agora() };
    d.users.push(u); d.sessao = u.id; this.user = u; this._gravar();
    return u;
  }
  async entrar({ numero, pass }) {
    const d = this._ler(); const h = await hash(pass);
    const u = d.users.find(u => (String(u.numero) === String(numero).trim() || (u.email && u.email === String(numero).trim())) && u.pass === h);
    if (!u) throw new Error("Número (ou email) ou palavra-passe incorretos.");
    d.sessao = u.id; this.user = u; this._gravar(); return u;
  }
  async entrarProfessor({ pin }) {
    const ok = CFG.pinProfessorHash ? (await hash(pin || "")) === CFG.pinProfessorHash : (CFG.pinProfessor && pin === CFG.pinProfessor);
    if (!ok) throw new Error("Código de professor incorreto.");
    const d = this._ler(); d.sessao = "prof-local"; this._gravar();
    this.user = { id: "prof-local", nome: "Professor(a)", papel: "professor" }; return this.user;
  }
  async sair() { const d = this._ler(); d.sessao = null; this.user = null; this._gravar(); }
  async turmas() { return this._ler().turmas; }
  async criarTurma(nome, ano) {
    const d = this._ler(); const t = { id: uid(), nome, ano_letivo: ano || CFG.anoLetivo, codigo: codigoTurma() };
    d.turmas.push(t); this._gravar(); return t;
  }
  async alunos(turmaId) { return this._ler().users.filter(u => u.papel === "aluno" && (!turmaId || u.turma_id === turmaId)); }
  async progresso(alunoId) { return this._ler().progresso.filter(p => p.aluno_id === (alunoId || this.user?.id)); }
  async marcarProgresso(secao, estado = "estudada") {
    if (!this.user || this.user.papel !== "aluno") return;
    const d = this._ler(); const p = d.progresso.find(p => p.aluno_id === this.user.id && p.secao === secao);
    if (p) { p.estado = estado; p.atualizado = agora(); } else d.progresso.push({ aluno_id: this.user.id, secao, estado, atualizado: agora() });
    this._gravar();
  }
  async registarTentativa(t) {
    if (!this.user) throw new Error("Entre na sua conta para guardar o resultado.");
    const d = this._ler(); const o = { id: uid(), aluno_id: this.user.id, fim: agora(), ...t }; d.tentativas.push(o); this._gravar(); return o;
  }
  async atualizarTentativa(id, patch) { const d = this._ler(); const t = d.tentativas.find(x => x.id === id); if (t) { Object.assign(t, patch); this._gravar(); } return t; }
  async tentativas(f = {}) {
    let r = this._ler().tentativas;
    if (f.alunoId) r = r.filter(t => t.aluno_id === f.alunoId);
    if (f.atividade) r = r.filter(t => t.atividade === f.atividade);
    return r;
  }
  async guardarSubmissao(s) {
    if (!this.user) throw new Error("Entre na sua conta para guardar.");
    const d = this._ler();
    const ex = s.id && d.submissoes.find(x => x.id === s.id);
    if (ex) Object.assign(ex, s, { atualizado: agora() });
    else { s = { id: uid(), aluno_id: this.user.id, estado: "rascunho", ...s, atualizado: agora() }; d.submissoes.push(s); }
    if (!this._gravar()) throw new Error("Não foi possível guardar: o armazenamento do browser está cheio. Retire fotografias ou exporte o trabalho.");
    return ex || s;
  }
  async submissoes(f = {}) {
    let r = this._ler().submissoes;
    if (f.alunoId) r = r.filter(s => s.aluno_id === f.alunoId);
    if (f.atividade) r = r.filter(s => s.atividade === f.atividade);
    if (f.estado) r = r.filter(s => s.estado === f.estado);
    return r;
  }
  async avaliarSubmissao(id, patch) {
    const d = this._ler(); const s = d.submissoes.find(x => x.id === id); if (!s) return;
    Object.assign(s, patch, { validado_por: this.user?.nome, validado_em: agora() }); this._gravar(); return s;
  }
  async cfgTurma(turmaId) { return this._ler().cfg[turmaId] || { fechadas: [], prazos: {}, solucoes: true }; }
  async guardarCfgTurma(turmaId, c) { const d = this._ler(); d.cfg[turmaId] = c; this._gravar(); }
  async notas() { return this._ler().notas; }
  async guardarNota(alunoId, uc, patch) {
    const d = this._ler(); let n = d.notas.find(n => n.aluno_id === alunoId && n.uc === uc);
    if (!n) { n = { aluno_id: alunoId, uc }; d.notas.push(n); }
    Object.assign(n, patch); this._gravar();
  }
  async pesos() { return this._ler().pesos; }
  async guardarPesos(p) { this._ler().pesos = p; this._gravar(); }
  async perguntasExtra() { return this._ler().perguntas; }
  async guardarPergunta(p) { const d = this._ler(); p.id = p.id || uid(); d.perguntas = d.perguntas.filter(x => x.id !== p.id); d.perguntas.push(p); this._gravar(); return p; }
  async apagarPergunta(id) { const d = this._ler(); d.perguntas = d.perguntas.filter(x => x.id !== id); this._gravar(); }
  async ficheiro(file, { maxLado = 1000 } = {}) {
    if (file.type.startsWith("image/")) {
      const url = await reduzirImagem(file, maxLado, 0.7);
      return { nome: file.name, tipo: "image/jpeg", tamanho: Math.round(url.length * 0.75), dataUrl: url };
    }
    return { nome: file.name, tipo: file.type || "application/octet-stream", tamanho: file.size, nota: "No modo local só se guarda o nome do ficheiro; entregue-o também no Teams." };
  }
  // pacote do aluno: tudo o que é seu, para entregar ao professor
  async pacoteAluno() {
    const d = this._ler(); const u = this.user;
    return { formato: "lab-e3-pacote", versao: 1, exportado: agora(), aluno: { ...u, pass: undefined },
             turma: d.turmas.find(t => t.id === u.turma_id),
             tentativas: d.tentativas.filter(t => t.aluno_id === u.id), submissoes: d.submissoes.filter(s => s.aluno_id === u.id),
             progresso: d.progresso.filter(p => p.aluno_id === u.id) };
  }
  async importarPacote(p) {
    if (!p || p.formato !== "lab-e3-pacote") throw new Error("Ficheiro inválido: não é um pacote de trabalho do site.");
    const d = this._ler();
    if (p.turma && !d.turmas.some(t => t.id === p.turma.id)) d.turmas.push(p.turma);
    const ex = d.users.find(u => u.id === p.aluno.id);
    if (!ex) d.users.push({ ...p.aluno, importado: agora() });
    const junta = (lista, novos, chave = "id") => { for (const n of novos || []) { const i = lista.findIndex(x => x[chave] === n[chave]); if (i >= 0) lista[i] = { ...lista[i], ...n, estado: lista[i].validado_em ? lista[i].estado : n.estado }; else lista.push(n); } };
    junta(d.tentativas, p.tentativas); junta(d.submissoes, p.submissoes);
    for (const pr of p.progresso || []) if (!d.progresso.some(x => x.aluno_id === pr.aluno_id && x.secao === pr.secao)) d.progresso.push(pr);
    if (!this._gravar()) throw new Error("O armazenamento do browser está cheio.");
    return p.aluno.nome;
  }
  async backup() { const d = { ...this._ler() }; delete d.sessao; return d; }
}

// ------------------------------------------------------------------ modo Supabase
class SupabaseDB {
  constructor() { this.modo = "supabase"; this.user = null; }
  async init() {
    if (!window.supabase) throw new Error("Biblioteca Supabase não carregada.");
    this.sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey);
    const { data } = await this.sb.auth.getSession();
    if (data.session) await this._carregarPerfil(data.session.user.id);
    return this.user;
  }
  async _carregarPerfil(id) {
    const { data, error } = await this.sb.from("perfis").select("*").eq("id", id).single();
    if (error) throw error; this.user = data; return data;
  }
  _ok({ data, error }) { if (error) throw new Error(error.message); return data; }
  async registar({ nome, numero, codigo, email, pass }) {
    if (!email) throw new Error("Indique o email (institucional) para criar a conta.");
    const r = await this.sb.auth.signUp({ email, password: pass, options: { data: { nome, numero: String(numero), turma_codigo: String(codigo).toUpperCase() } } });
    if (r.error) throw new Error(r.error.message);
    if (!r.data.session) throw new Error("Conta criada. Confirme o email e depois use «Entrar».");
    return this._carregarPerfil(r.data.user.id);
  }
  async entrar({ numero, pass }) {
    const r = await this.sb.auth.signInWithPassword({ email: String(numero).trim(), password: pass });
    if (r.error) throw new Error("Email ou palavra-passe incorretos.");
    return this._carregarPerfil(r.data.user.id);
  }
  async entrarProfessor({ email, pass }) {
    const u = await this.entrar({ numero: email, pass });
    if (u.papel !== "professor") { await this.sair(); throw new Error("Esta conta não tem perfil de professor."); }
    return u;
  }
  async sair() { await this.sb.auth.signOut(); this.user = null; }
  async turmas() { return this._ok(await this.sb.from("turmas").select("*").order("nome")); }
  async criarTurma(nome, ano) {
    return this._ok(await this.sb.from("turmas").insert({ nome, ano_letivo: ano || CFG.anoLetivo, codigo: codigoTurma(), professor_id: this.user.id }).select().single());
  }
  async alunos(turmaId) {
    let q = this.sb.from("perfis").select("*").eq("papel", "aluno"); if (turmaId) q = q.eq("turma_id", turmaId);
    return this._ok(await q.order("nome"));
  }
  async progresso(alunoId) { return this._ok(await this.sb.from("progresso").select("*").eq("aluno_id", alunoId || this.user.id)); }
  async marcarProgresso(secao, estado = "estudada") {
    if (!this.user || this.user.papel !== "aluno") return;
    await this.sb.from("progresso").upsert({ aluno_id: this.user.id, secao, estado, atualizado: agora() });
  }
  async registarTentativa(t) { return this._ok(await this.sb.from("tentativas").insert({ ...t, aluno_id: this.user.id }).select().single()); }
  async atualizarTentativa(id, patch) { return this._ok(await this.sb.from("tentativas").update(patch).eq("id", id).select().single()); }
  async tentativas(f = {}) {
    let q = this.sb.from("tentativas").select("*");
    if (f.alunoId) q = q.eq("aluno_id", f.alunoId); if (f.atividade) q = q.eq("atividade", f.atividade);
    return this._ok(await q.order("fim", { ascending: false }));
  }
  async guardarSubmissao(s) {
    const row = { ...s, aluno_id: s.aluno_id || this.user.id, atualizado: agora() };
    if (!row.id) delete row.id;
    return this._ok(await this.sb.from("submissoes").upsert(row).select().single());
  }
  async submissoes(f = {}) {
    let q = this.sb.from("submissoes").select("*");
    if (f.alunoId) q = q.eq("aluno_id", f.alunoId); if (f.atividade) q = q.eq("atividade", f.atividade); if (f.estado) q = q.eq("estado", f.estado);
    return this._ok(await q.order("atualizado", { ascending: false }));
  }
  async avaliarSubmissao(id, patch) {
    return this._ok(await this.sb.from("submissoes").update({ ...patch, validado_por: this.user.nome, validado_em: agora() }).eq("id", id).select().single());
  }
  async cfgTurma(turmaId) {
    const r = this._ok(await this.sb.from("config_turma").select("config").eq("turma_id", turmaId).maybeSingle());
    return r?.config || { fechadas: [], prazos: {}, solucoes: true };
  }
  async guardarCfgTurma(turmaId, config) { this._ok(await this.sb.from("config_turma").upsert({ turma_id: turmaId, config })); }
  async notas() { return this._ok(await this.sb.from("notas").select("*")); }
  async guardarNota(alunoId, uc, patch) { this._ok(await this.sb.from("notas").upsert({ aluno_id: alunoId, uc, ...patch })); }
  async pesos() {
    const r = this._ok(await this.sb.from("config_turma").select("config").eq("turma_id", "00000000-0000-0000-0000-000000000000").maybeSingle());
    return r?.config?.pesos || CFG.pesos;
  }
  async guardarPesos(p) { this._ok(await this.sb.from("config_turma").upsert({ turma_id: "00000000-0000-0000-0000-000000000000", config: { pesos: p } })); }
  async perguntasExtra() { return (this._ok(await this.sb.from("perguntas_extra").select("*")) || []).map(r => ({ ...r.dados, id: r.id })); }
  async guardarPergunta(p) {
    const { id, ...dados } = p;
    const row = { uc: p.uc, dados, autor: this.user.id }; if (id) row.id = id;
    return this._ok(await this.sb.from("perguntas_extra").upsert(row).select().single());
  }
  async apagarPergunta(id) { this._ok(await this.sb.from("perguntas_extra").delete().eq("id", id)); }
  async ficheiro(file) {
    let corpo = file, tipo = file.type;
    if (file.type.startsWith("image/")) { const url = await reduzirImagem(file, 1400, 0.8); corpo = await (await fetch(url)).blob(); tipo = "image/jpeg"; }
    const caminho = `${this.user.id}/${uid()}-${file.name.replace(/[^\w.-]/g, "_")}`;
    const r = await this.sb.storage.from("submissoes").upload(caminho, corpo, { contentType: tipo });
    if (r.error) throw new Error(r.error.message);
    const s = await this.sb.storage.from("submissoes").createSignedUrl(caminho, 60 * 60 * 24 * 7);
    return { nome: file.name, tipo, tamanho: file.size, caminho, url: s.data?.signedUrl };
  }
  async urlFicheiro(caminho) { const s = await this.sb.storage.from("submissoes").createSignedUrl(caminho, 3600); return s.data?.signedUrl; }
  async pacoteAluno() {
    return { formato: "lab-e3-pacote", versao: 1, exportado: agora(), aluno: this.user,
             tentativas: await this.tentativas({ alunoId: this.user.id }), submissoes: await this.submissoes({ alunoId: this.user.id }),
             progresso: await this.progresso() };
  }
  async importarPacote() { throw new Error("No modo Supabase os trabalhos já estão na base de dados: não é preciso importar."); }
  async backup() {
    return { turmas: await this.turmas(), alunos: await this.alunos(), tentativas: await this.tentativas(), submissoes: await this.submissoes(), notas: await this.notas() };
  }
}

export function reduzirImagem(file, maxLado, q) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, maxLado / Math.max(im.width, im.height));
        const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", q));
      };
      im.onerror = () => rej(new Error("Imagem inválida.")); im.src = fr.result;
    };
    fr.onerror = () => rej(new Error("Não foi possível ler o ficheiro.")); fr.readAsDataURL(file);
  });
}

export async function criarDB() {
  if (CFG.modo === "supabase" && CFG.supabaseUrl && CFG.supabaseAnonKey) {
    try { const db = new SupabaseDB(); await db.init(); return db; }
    catch (e) { console.error("Supabase indisponível — a usar o modo local.", e); }
  }
  const db = new LocalDB(); await db.init(); return db;
}
