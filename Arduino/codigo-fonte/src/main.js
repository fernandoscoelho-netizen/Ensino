import { EditorView, basicSetup } from 'codemirror'; import { cpp } from '@codemirror/lang-cpp'; import { keymap, Decoration } from '@codemirror/view'; import { StateField, StateEffect, EditorState } from '@codemirror/state'; import { indentWithTab } from '@codemirror/commands'; import { indentUnit, HighlightStyle, syntaxHighlighting } from '@codemirror/language'; import { setDiagnostics } from '@codemirror/lint'; import { tags as T } from '@lezer/highlight';
import { criarCena } from './cena.js'; import { prepararModelos } from './modelos.js'; import { Mundo, BOLHAO } from './mundo.js'; import { RIBEIRA } from './ribeira.js'; import { compile, Placa, ErroC, nomePino } from './vm.js'; import { MISSOES, MISSOES_RIBEIRA, Avaliador } from './missoes.js'; import { criarIO, PINOS, analogico } from './ligacoes.js'; import { GUIA } from './guia.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)]; const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const CH = 'bolhao.v1'; let G = { cod: {}, feitas: {}, atual: 'm0', tent: {}, cen: 'bolhao', atualPor: {} }; try { G = { ...G, ...JSON.parse(localStorage.getItem(CH) || '{}') }; } catch { /* sem armazenamento */ } const gravar = () => { try { localStorage.setItem(CH, JSON.stringify(G)); } catch { /* idem */ } };
// Os dois cenários partilham o compilador, a placa e as missões; mudam a geometria, os pinos extra e o 3D.
const CEN = {
  bolhao: { geo: BOLHAO, missoes: MISSOES, titulo: 'Cruzamento do Bolhão', curto: 'Bolhão', inicial: 'm0', extra: 'chuva', carrega: 'A construir o Bolhão em 3D…', vistas: [['geral', 'Vista geral'], ['cima', 'De cima'], ['passadeira', 'Passadeira'], ['bolhao', 'Mercado'], ['condutor', 'Condutor']], nota: 'SB é a Rua de Sá da Bandeira e FT a Rua de Fernandes Tomás. A0 a A5 também podem ser usados como pinos digitais (14 a 19).' },
  ribeira: { geo: RIBEIRA, missoes: MISSOES_RIBEIRA, titulo: 'Ribeira: Ponte Luís I', curto: 'Ribeira', inicial: 'r1', extra: 'nivel', carrega: 'A construir a Ribeira em 3D…', vistas: [['geral', 'Vista geral'], ['cima', 'De cima'], ['passadeira', 'Passadeira'], ['cais', 'Cais'], ['ponte', 'Ponte'], ['tunel', 'Túnel'], ['condutor', 'Autocarro']], nota: 'Ponte é o tabuleiro inferior da Ponte Luís I. Avenida é a Av. Gustavo Eiffel e a saída do Túnel da Ribeira, que partilham o mesmo semáforo. A0 a A5 também podem ser usados como pinos digitais (14 a 19).' },
};
G.atualPor ??= {}; if (G.atual && !G.atualPor.bolhao) G.atualPor.bolhao = G.atual;
let cen = CEN[G.cen] ? G.cen : 'bolhao', C0 = CEN[cen], MIS = C0.missoes, w = new Mundo(C0.geo);
let mi = MIS.find(m => m.id === G.atualPor[cen]) || MIS[0], placa = null, prog = null, aval = null, estado = 'parado', vel = 1, luz = 1, pot = 512, chuva = 0, nivel = .3, linha = 0, cena = null;
const amb = { get luz() { return luz; }, get pot() { return pot; }, get chuva() { return chuva; }, get nivel() { return nivel; } };
const rotuloMi = m => (m.id === 'm0' ? 'Introdução' : /^s/.test(m.id) ? `Desafio ${m.curto}` : m.curto ? `Missão ${m.curto}` : '');

/* ---------- editor ---------- */
const marcaLinha = StateEffect.define(), campo = StateField.define({ create: () => Decoration.none, update(d, tr) { d = d.map(tr.changes); for (const e of tr.effects) if (e.is(marcaLinha)) { const n = e.value; d = n && n <= tr.state.doc.lines ? Decoration.set([Decoration.line({ class: 'cm-corre' }).range(tr.state.doc.line(n).from)]) : Decoration.none; } return d; }, provide: f => EditorView.decorations.from(f) });
const cores = HighlightStyle.define([{ tag: [T.keyword, T.typeName, T.modifier, T.controlKeyword, T.standard(T.typeName)], color: 'var(--c-kw)', fontWeight: '600' }, { tag: [T.number, T.bool], color: 'var(--c-num)' }, { tag: T.string, color: 'var(--c-str)' }, { tag: T.comment, color: 'var(--c-com)', fontStyle: 'italic' }, { tag: [T.processingInstruction, T.meta], color: 'var(--c-str)' }]);
const ed = new EditorView({ parent: $('#editor'), state: EditorState.create({ doc: G.cod[mi.id] ?? mi.codigo, extensions: [basicSetup, cpp(), syntaxHighlighting(cores), campo, indentUnit.of('  '), keymap.of([{ key: 'Mod-Enter', run: () => (correr(), true) }, indentWithTab]), EditorView.contentAttributes.of({ 'aria-label': 'Código do programa', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' }), EditorView.updateListener.of(u => { if (u.docChanged && !carregando) { G.cod[mi.id] = u.state.doc.toString(); clearTimeout(tg); tg = setTimeout(gravar, 400); if (estado !== 'parado') $('#aviso-alt').hidden = false; } }), EditorView.domEventHandlers({ focus: () => document.body.classList.add('escreve'), blur: () => document.body.classList.remove('escreve') })] }) });
let tg = 0, carregando = false; const codigo = () => ed.state.doc.toString(); const por = t => { carregando = true; ed.dispatch({ changes: { from: 0, to: ed.state.doc.length, insert: t }, effects: marcaLinha.of(0) }); ed.dispatch(setDiagnostics(ed.state, [])); carregando = false; };
const diag = l => ed.dispatch(setDiagnostics(ed.state, l.map(d => { const n = ed.state.doc.line(Math.max(1, Math.min(ed.state.doc.lines, d.line))); const ini = n.from + (n.text.match(/^\s*/)[0].length % Math.max(1, n.length)); return { from: Math.min(ini, n.to), to: n.to, severity: d.s, message: d.m }; })));

/* ---------- consola ---------- */
const reg = (tipo, txt, l) => { const c = $('#reg'), d = document.createElement('div'); d.className = tipo; d.textContent = txt; if (l) { const b = document.createElement('button'); b.className = 'lk'; b.textContent = `linha ${l}`; b.onclick = () => irLinha(l); d.prepend(b, ' '); } c.append(d); while (c.children.length > 120) c.firstChild.remove(); c.scrollTop = c.scrollHeight; if (tipo !== 'ok' && aba !== 'monitor') $('#t-monitor').classList.add('novo'); };
function irLinha(l) { separador('codigo'); const n = ed.state.doc.line(Math.min(l, ed.state.doc.lines)); ed.dispatch({ selection: { anchor: n.to }, effects: EditorView.scrollIntoView(n.from, { y: 'center' }) }); ed.focus(); }
const faixa = (t, txt, l) => { const f = $('#faixa'); f.hidden = !txt; f.className = t; f.textContent = ''; if (txt) { const s = document.createElement('span'); s.textContent = (l ? `Linha ${l}: ` : '') + txt; f.append(s); if (l) { const b = document.createElement('button'); b.textContent = 'Ver linha'; b.onclick = () => irLinha(l); f.append(b); } } };
const pl = (n, a, b) => `${n} ${n === 1 ? a : b}`, largo = matchMedia('(min-width:1000px)'), abreAmb = () => { if (largo.matches) $('#d-amb').open = true; }; abreAmb(); largo.addEventListener('change', abreAmb);
let serie = '', serieSujo = false;

/* ---------- execução ---------- */
function preparar() {
  faixa(); $('#aviso-alt').hidden = true; $('#reg').textContent = ''; serie = ''; serieSujo = true; G.tent[mi.id] = (G.tent[mi.id] || 0) + 1; gravar(); pausaEv = 0;
  try { prog = compile(codigo()); } catch (e) { if (!(e instanceof ErroC)) throw e; parar(); diag([{ line: e.line, m: e.message, s: 'error' }]); faixa('mau', e.message, e.line); reg('mau', e.message, e.line); separador('codigo', true); return false; }
  diag(prog.warnings.map(a => ({ line: a.line, m: a.m, s: 'warning' }))); for (const a of prog.warnings) reg('cuidado', a.m, a.line); if (prog.warnings[0]) faixa('cuidado', prog.warnings[0].m, prog.warnings[0].line);
  placa = new Placa(prog, criarIO(w, amb, { serial: s => { serie = (serie + s).slice(-6000); serieSujo = true; aval?.serial(s); }, warn: (m, l) => { reg('cuidado', m, l); if ($('#faixa').hidden) faixa('cuidado', m, l); }, error: e => { reg('mau', 'O programa parou: ' + e.m, e.line); faixa('mau', 'O programa parou. ' + e.m, e.line); diag([{ line: e.line, m: e.m, s: 'error' }]); } }));
  w.novaMedicao(); aval = new Avaliador(mi, w, placa, prog); reg('ok', 'Compilado sem erros.'); desenhaCrit(); return true;
}
function correr() { som(0, true); if (!preparar()) return; estado = 'corre'; ed.contentDOM.blur(); botoes(); if (innerWidth < 1000) scrollTo({ top: 0, behavior: 'smooth' }); }
function parar() { estado = 'parado'; placa = null; linha = 0; ed.dispatch({ effects: marcaLinha.of(0) }); w.novaMedicao(); som(0); botoes(); }
function pausa() { if (estado === 'corre') estado = 'pausa'; else if (estado === 'pausa' || estado === 'passo') estado = 'corre'; som(0); botoes(); }
function passoAPasso() { if (estado === 'parado') { if (!preparar()) return; separador('codigo', true); } estado = 'passo'; botoes(); }
function botoes() { const p = estado === 'parado'; $('#b-correr').textContent = p ? 'Compilar e executar' : 'Recomeçar'; $('#b-parar').disabled = p; $('#b-pausa').disabled = p; $('#b-pausa').textContent = estado === 'pausa' || estado === 'passo' ? 'Continuar' : 'Pausa'; }
let ac, osc, gan, mudo = false; function som(f, cria) { try { if (cria && !ac && !mudo) { ac = new (window.AudioContext || window.webkitAudioContext)(); osc = ac.createOscillator(); gan = ac.createGain(); osc.type = 'square'; gan.gain.value = 0; osc.connect(gan).connect(ac.destination); osc.start(); } if (ac) { if (f) osc.frequency.setTargetAtTime(f, ac.currentTime, .002); gan.gain.setTargetAtTime(f && !mudo ? .025 : 0, ac.currentTime, .004); } } catch { /* sem áudio */ } }

const DT = 1 / 30; let resto = 0, buz = 0, pausaEv = 0;
function simula(dt) { // avança o relógio; devolve true se um passo terminou
  let fim = false; const p = placa;
  if (p && !p.err) { const ate = p.t + dt * 1e6; if (estado === 'passo') { if (p.run(ate, true)) { fim = true; dt = Math.max(.0005, dt - (ate - p.t) / 1e6); } } else p.run(ate); if (p.t < ate && !fim) p.t = Math.max(p.t, ate - 2e4); }
  const l = q => (p ? p.lamp(q) : 0); w.chuva = cen === 'bolhao' ? chuva : 0; w.nivel = cen === 'ribeira' ? nivel : 0; w.servoAlvo = p ? p.servo(13) ?? (p.mode[13] === null ? 90 : null) : 90; w.sinais([2, 3, 4].map(l), [5, 6, 7].map(l), [8, 9].map(l)); w.passo(dt); buz = p && !p.err ? p.buzz() : 0; aval?.passo && p && aval.passo(dt, luz, buz, amb); return fim;
}
function eventos() { const E = w.eventos; if (pausaEv < E.length && placa) { for (; pausaEv < E.length; pausaEv++) { const t = E[pausaEv].x; const T = E[pausaEv].tipo, l = T === 'conflito' || T === 'colisao' ? placa.ultimoVerde ?? null : T === 'peoes' ? placa.quem[9] : null; reg('mau', t, l); if (T === 'colisao') estrondo(); alerta = { t: performance.now(), tipo: T, x: t, l }; } }
  const a = $('#perigo'), vivo = alerta && placa && (performance.now() - alerta.t < 5000 || w._c || w._p || w.choques.length); a.hidden = !vivo; if (vivo) { const cho = w.m.acidentes, tx = w.choques.length ? `Colisão! ${cho > 1 ? cho + ' acidentes. ' : ''}As duas ruas tiveram passagem ao mesmo tempo.` : w._c ? 'Perigo: verde nas duas ruas ao mesmo tempo. Os carros podem colidir!' : alerta.x, l = alerta.l; if (a._x !== tx + l) { a._x = tx + l; a.textContent = ''; const s = document.createElement('span'); s.textContent = tx; a.append(s); if (l) { const b = document.createElement('button'); b.textContent = 'Ver linha ' + l; b.onclick = () => irLinha(l); a.append(b); } } } else alerta = null; }
let alerta = null; function estrondo() { if (!ac || mudo) return; try { const n = ac.sampleRate * .5, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 9); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = 1400; g.gain.value = .3; s.connect(f).connect(g).connect(ac.destination); s.start(); } catch { /* sem áudio */ } }

/* ---------- interface ---------- */
let aba = 'missao'; function separador(n, suave) { aba = n; $$('[role=tab]').forEach(b => { const s = b.dataset.p === n; b.setAttribute('aria-selected', s); b.tabIndex = s ? 0 : -1; }); $$('[role=tabpanel]').forEach(p => (p.hidden = p.id !== 'p-' + n)); $('#t-' + n).classList.remove('novo'); if (n === 'codigo') ed.requestMeasure(); if (n === 'placa') desenhaPlaca(true); }
function escolher(id) { parar(); mi = MIS.find(m => m.id === id) || MIS[0]; G.atualPor[cen] = mi.id; gravar(); por(G.cod[mi.id] ?? mi.codigo); faixa(); w.trafego = mi.trafego; w.fatorFT = mi.ft ?? 1; w.autoPeoes = !mi.semAuto; w.pPeao = mi.pPeao ?? .6; w.fatorPeoes = mi.peoes ?? 1; $('#r-traf').value = mi.trafego * 100; aval = null; luz = 1; $('#r-luz').value = 100; pag = 0; desenhaMissao(); $('#feito').hidden = true; rotulos(); }
let pag = 0; function desenhaIntro() { // páginas da introdução: o que é um programa e como é um programa Arduino
  const P = mi.paginas, d = $('#intro'); d.hidden = !P; if (!P) return; const [t, x, c] = P[pag];
  d.innerHTML = `<p class="passo">${pag + 1} de ${P.length}</p><h3>${esc(t)}</h3><p>${esc(x)}</p>${c ? `<pre>${esc(c)}</pre>` : ''}<div class="nav"><button id="i-ant"${pag ? '' : ' disabled'}>Anterior</button><button id="i-seg" class="${pag === P.length - 1 ? '' : 'pri'}">${pag === P.length - 1 ? 'Ir para a missão' : 'Seguinte'}</button></div>`;
  $('#i-ant').onclick = () => { pag--; desenhaIntro(); }; $('#i-seg').onclick = () => { if (pag < P.length - 1) { pag++; desenhaIntro(); } else $('#m-txt').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
}
function desenhaMissao() {
  const L = MIS.filter(m => m.criterios.length), n = L.filter(m => G.feitas[m.id]).length; $('#m-sel').innerHTML = MIS.map(m => `<option value="${m.id}"${m === mi ? ' selected' : ''}>${m.curto ? (m.id === 'm0' ? '0' : m.curto) + '. ' : ''}${esc(m.nome)}${G.feitas[m.id] ? ' ✓' : ''}</option>`).join('');
  $('#prog').innerHTML = L.map(m => `<button data-m="${m.id}" class="${G.feitas[m.id] ? 'f' : ''}${m === mi ? ' a' : ''}${/^s/.test(m.id) ? ' d' : ''}" aria-label="${rotuloMi(m)}: ${esc(m.nome)}${G.feitas[m.id] ? ', concluída' : ''}">${m.curto}</button>`).join('') + `<span>${n} de ${L.length}</span>`;
  $('#m-nome').textContent = (rotuloMi(mi) ? rotuloMi(mi) + ': ' : '') + mi.nome; desenhaIntro(); $('#m-conc').textContent = mi.conceito; $('#m-txt').textContent = mi.texto; $('#m-dica').textContent = mi.dica; $('#d-dica').open = false; desenhaCrit();
}
function desenhaCrit() { const st = aval?.st || mi.criterios.map(() => 0); $('#crit').innerHTML = mi.criterios.map((c, i) => `<li class="${st[i] === 1 ? 's' : st[i] === -1 ? 'n' : ''}">${esc(c.t)}<b>${st[i] === 1 ? 'Cumprido' : st[i] === -1 ? 'Falhou' : 'Por verificar'}</b></li>`).join(''); $('#h-crit').hidden = !mi.criterios.length; const f = st.filter(x => x === 1).length; $('#mini').textContent = mi.criterios.length ? `${f}/${st.length} critérios` : ''; }
function valorPino(p) { // o que o pino mostra agora, em linguagem de quem está a ver a placa
  const rib = cen === 'ribeira', o = placa?.mode[p] === 1;
  if (p === 10) return w.botao ? 'LOW' : 'HIGH'; if (p === 12) return w.detetor ? 'HIGH' : 'LOW'; if (p === 11) return buz ? Math.round(buz) + ' Hz' : 'calado';
  if (p === 13 && rib) { const a = placa?.servo(13); return a === null || a === undefined ? '—' : Math.round(a) + '°'; }
  if (p === 14) return String(Math.round(analogico.luz(amb))); if (p === 15) return String(pot);
  if (p === 16) { if (rib) return String(Math.round(analogico.nivel(amb))); const d = w.distUltra(); return d === null ? 'nada até 4 m' : Math.round(d) + ' cm'; }
  if (p === 17) return rib ? (w.pir ? 'HIGH' : 'LOW') : String(Math.round(analogico.chuva(amb)));
  if (p === 18 || p === 19) return placa?.lcd ? 'I2C' : '—';
  return o && placa.lamp(p) > 0 ? 'HIGH' : 'LOW';
}
function desenhaPlaca(tudo) {
  const LIG = PINOS[cen]; if (tudo || !$('#pinos').children.length) $('#pinos').innerHTML = LIG.map(([p, n, c]) => `<tr><td><b>${nomePino(p)}</b></td><td>${n}</td><td id="pm${p}"></td><td id="pv${p}" class="${c}"></td></tr>`).join('');
  for (const [p] of LIG) { const m = placa?.mode[p], e = valorPino(p), sv = cen === 'ribeira' && p === 13 && placa?.servo(13) != null; $('#pm' + p).textContent = sv ? 'Servo' : (p === 18 || p === 19) && placa?.lcd ? 'I2C' : m === 1 ? 'OUTPUT' : m === 2 ? 'INPUT_PULLUP' : m === 0 ? 'INPUT' : p >= 14 ? 'entrada' : '—'; const v = $('#pv' + p); v.textContent = e; v.dataset.on = e === 'HIGH' || (p === 11 && !!buz); }
  const L = placa?.lcd; $('#lcd').hidden = !L; if (L) { $('#lcd').className = L.luz && L.on ? 'aceso' : ''; $('#lcd').textContent = L.on ? L.l.join('\n') : ''; }
  const g = prog && placa ? prog.globals.map((x, i) => [x, placa.g[i]]).filter(([x]) => x.name && !x.hidden) : []; const ENUM = {}; $('#vars').innerHTML = g.length ? g.map(([x, v]) => `<tr><td><code>${esc(x.name)}</code></td><td>${esc(Array.isArray(v) ? '{' + v.join(', ') + '}' : x.t === 'bool' ? (v ? 'true' : 'false') : x.t === 'string' ? '"' + v + '"' : v)}</td></tr>`).join('') : '<tr><td colspan="2">Executa um programa com variáveis globais para as veres mudar aqui.</td></tr>';
}
const rotulos = () => { $('#o-traf').textContent = Math.round(w.trafego * 100) + ' %'; const a = Math.round(30 + 870 * luz); $('#o-luz').textContent = `${luz < .25 ? 'noite' : luz < .55 ? 'anoitecer' : 'dia'} (A0 ≈ ${a})`; $('#o-pot').textContent = `A1 = ${pot}`;
  if (cen === 'bolhao') $('#o-extra').textContent = `${chuva < .05 ? 'seco' : chuva < .5 ? 'chuvisco' : 'chuva forte'} (A3 ≈ ${Math.round(analogico.chuva(amb))})`; else $('#o-extra').textContent = `${nivel < .5 ? 'normal' : nivel < .72 ? 'a subir' : 'cheia'} (A2 ≈ ${Math.round(analogico.nivel(amb))})`; };
function cenarioUI() { // textos, vistas e cursores que mudam com o cenário
  document.title = C0.titulo; $('header h1').textContent = C0.titulo; $('#c-sel').value = cen; $('#nota-placa').textContent = C0.nota; $('#carrega').textContent = C0.carrega;
  $('#vistas').innerHTML = C0.vistas.map(([v, n], i) => `<button data-v="${v}" aria-pressed="${!i}">${n}</button>`).join(''); $$('#vistas button').forEach(b => (b.onclick = () => { cena?.ver(b.dataset.v); $$('#vistas button').forEach(x => x.setAttribute('aria-pressed', x === b)); }));
  $('#t-extra').textContent = C0.extra === 'chuva' ? 'Chuva' : 'Nível do Douro'; $('#r-extra').value = C0.extra === 'chuva' ? chuva * 100 : nivel * 100; desenhaPlaca(true); rotulos();
}
$('#guia').innerHTML = GUIA.map(([n, t, c]) => `<details><summary>${esc(n)}</summary><p>${esc(t)}</p><pre>${esc(c)}</pre></details>`).join('');
$('#m-sel').onchange = e => escolher(e.target.value); $('#prog').onclick = e => { const b = e.target.closest('button'); if (b) escolher(b.dataset.m); }; $('#b-ir').onclick = () => separador('codigo');
$$('[role=tab]').forEach((b, i, l) => { b.onclick = () => separador(b.dataset.p); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = l[(i + d + l.length) % l.length]; n.focus(); separador(n.dataset.p); } }; });
$('#b-correr').onclick = correr; $('#b-parar').onclick = parar; $('#b-pausa').onclick = pausa; $('#b-passo').onclick = passoAPasso; $('#s-vel').onchange = e => (vel = +e.target.value);
$('#r-traf').oninput = e => { w.trafego = e.target.value / 100; rotulos(); }; $('#r-luz').oninput = e => { luz = e.target.value / 100; rotulos(); }; $('#r-pot').oninput = e => { pot = +e.target.value; rotulos(); };
const bp = $('#b-peao'); bp.onpointerdown = e => { try { bp.setPointerCapture(e.pointerId); } catch { /* ponteiro sintético */ } w.premir(.1); w.botaoFixo = true; bp.classList.add('p'); }; const solta = () => { w.botaoFixo = false; bp.classList.remove('p'); }; bp.onpointerup = bp.onpointercancel = bp.onlostpointercapture = solta; bp.oncontextmenu = e => e.preventDefault(); bp.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); w.premir(.1); w.botaoFixo = true; bp.classList.add('p'); } }; bp.onkeyup = bp.onblur = solta;
$('#b-som').onclick = e => { mudo = !mudo; e.currentTarget.textContent = mudo ? 'Som desligado' : 'Som ligado'; e.currentTarget.setAttribute('aria-pressed', !mudo); if (mudo) som(0); };
const copiar = async (b, t) => { const o = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Copiado'; } catch { b.textContent = 'Não foi possível copiar'; } setTimeout(() => (b.textContent = o), 1800); };
$('#b-copiar').onclick = e => copiar(e.currentTarget, codigo()); let conf = 0; $('#b-repor').onclick = e => { const b = e.currentTarget; if (Date.now() - conf < 3000) { delete G.cod[mi.id]; gravar(); por(mi.codigo); b.textContent = 'Repor código inicial'; conf = 0; parar(); } else { conf = Date.now(); b.textContent = 'Toca outra vez para apagar'; setTimeout(() => (b.textContent = 'Repor código inicial'), 3000); } };
$('#b-reg').onclick = e => copiar(e.currentTarget, 'Simulador de semáforos do Porto: registo do aluno\nNome: ' + ($('#i-nome').value || '—') + '\n' + [CEN.bolhao, CEN.ribeira].map(C => `\n${C.titulo}\n` + C.missoes.filter(m => m.criterios.length).map(m => `${rotuloMi(m)}. ${m.nome}: ${G.feitas[m.id] ? 'concluída em ' + G.feitas[m.id] : 'por concluir'} (${G.tent[m.id] || 0} execuções)`).join('\n')).join('\n') + '\n\nCódigo da missão atual (' + C0.curto + ', ' + mi.nome + '):\n\n' + codigo());
$('#i-nome').value = G.nome || ''; $('#i-nome').oninput = e => { G.nome = e.target.value; gravar(); };
$('#f-serie').onsubmit = e => { e.preventDefault(); const t = $('#i-serie').value; if (placa) { placa.inbuf += t + '\n'; aval?.entrada(t); reg('ok', 'Enviado à placa: ' + t); } else reg('cuidado', 'Executa o programa antes de enviar texto à placa.'); $('#i-serie').value = ''; }; $('#b-prox').onclick = () => { const i = MIS.indexOf(mi); escolher(MIS[Math.min(i + 1, MIS.length - 1)].id); separador('missao'); }; $('#b-ficar').onclick = () => ($('#feito').hidden = true);
$('#z-mais').onclick = () => cena?.zoom(.65); $('#z-menos').onclick = () => cena?.zoom(1.55);
$('#r-extra').oninput = e => { if (cen === 'bolhao') chuva = e.target.value / 100; else nivel = e.target.value / 100; rotulos(); };
$('#c-sel').onchange = e => trocar(e.target.value);

/* ---------- arranque ---------- */
let cv = $('#cena'), q = G.q || 'auto'; $('#s-qual').value = q; const qIni = () => (q === 'auto' ? 'normal' : q);
function tam() { const r = cv.parentElement.getBoundingClientRect(); if (r.width && r.height) cena?.tamanho(r.width, r.height); }
function abrir3D() {
  try { cena = criarCena(cv, { qualidade: qIni(), cenario: C0.geo }); } catch (e) { $('#carrega').textContent = 'Este navegador não conseguiu abrir o 3D (WebGL). O editor, as missões e a verificação continuam a funcionar.'; console.error(e); cena = null; return false; }
  w.obst = cena.obst; tam(); cena.ver('geral', true); $('#carrega').hidden = true; return true;
}
function trocar(id) { // muda de cenário sem recarregar a página
  if (!CEN[id] || id === cen) return; parar(); cen = G.cen = id; C0 = CEN[id]; MIS = C0.missoes; w = new Mundo(C0.geo); gravar();
  if (cena) { cena.dispose(); cena = null; } const n = cv.cloneNode(false); cv.replaceWith(n); cv = n; $('#carrega').hidden = false; cenarioUI(); escolher(G.atualPor[cen] || C0.inicial);
  setTimeout(async () => { await modelos; abrir3D(); }, 40);
}
const modelos = prepararModelos().catch(e => console.error(e)); // pessoas e viaturas
cenarioUI(); escolher(mi.id); botoes(); rotulos();
setTimeout(async () => {
  await modelos;
  const ok = abrir3D(); new ResizeObserver(tam).observe(cv.parentElement); if (!ok) { requestAnimationFrame(ciclo); return; } $('#s-qual').onchange = e => { q = G.q = e.target.value; gravar(); cena?.setQualidade(qIni()); medir = { t: 0, n: 0, f: 0 }; }; requestAnimationFrame(ciclo);
}, 60);
let ant = 0, ui = 0, medir = { t: 0, n: 0, f: 0 };
function ciclo(t) {
  requestAnimationFrame(ciclo); const real = Math.min(.1, (t - ant) / 1000 || .016); ant = t; if (document.hidden) return;
  if (estado !== 'pausa') { resto += real * (estado === 'passo' ? 6 : estado === 'parado' ? 1 : vel); let n = 0; while (resto > .004 && n++ < 12) { const d = Math.min(DT, resto); resto -= d; if (simula(d)) { estado = 'pausa'; resto = 0; botoes(); break; } } if (n > 11) resto = 0; }
  som(estado === 'pausa' ? 0 : buz); eventos(); if (placa && placa.line !== linha && (estado === 'pausa' || t - ui > 90)) { linha = placa.line; ed.dispatch({ effects: marcaLinha.of(linha) }); if (estado === 'pausa') ed.dispatch({ effects: EditorView.scrollIntoView(ed.state.doc.line(Math.min(linha, ed.state.doc.lines)).from, { y: 'center' }) }); }
  if (t - ui > 120) {
    ui = t; const m = w.m, s = Math.floor(w.t - m.t0); $('#med').textContent = estado === 'parado' ? 'Semáforos apagados. Executa o programa.' : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}  espera ${m.passaram ? (m.espera / m.passaram).toFixed(1).replace('.', ',') : '0'} s  ${pl(m.passaram, 'carro', 'carros')}  ${pl(m.peoes, 'peão', 'peões')}  ${m.acidentes ? pl(m.acidentes, 'colisão', 'colisões') : pl(m.conflitos + m.peaoPerigo, 'perigo', 'perigos')}`;
    if (aval && estado !== 'parado') { const a = aval.st.join(); const ok = aval.avaliar(); if (ok) { if (!G.feitas[mi.id]) G.feitas[mi.id] = new Date().toLocaleDateString('pt-PT'); gravar(); desenhaMissao(); $('#feito-t').textContent = `Missão concluída: ${mi.nome}`; $('#feito').hidden = false; } else if (a !== aval.st.join()) desenhaCrit(); }
    if (aba === 'placa') desenhaPlaca(); if (serieSujo) { const o = $('#serie'); const fim = o.scrollHeight - o.scrollTop - o.clientHeight < 30; o.textContent = serie || 'O que escreveres com Serial.println() aparece aqui.'; if (fim) o.scrollTop = o.scrollHeight; serieSujo = false; }
  }
  if (cena && !window.__sem3d) {
    cena.luz(luz); cena.chuva(cen === 'bolhao' ? chuva : 0); cena.lcd(placa && !placa.err ? placa.lcd : null); cena.reflexos(real); const k = (s, a) => s.l[a] || 0; cena.luzes({ SBR: k(w.sb, 0), SBY: k(w.sb, 1), SBG: k(w.sb, 2), FTR: k(w.ft, 0), FTY: k(w.ft, 1), FTG: k(w.ft, 2), PR: k(w.pe, 0), PG: k(w.pe, 1) }); cena.sincronizar(w); cena.camara(real, w); cena.desenhar();
    if (q === 'auto' && (medir.t += real) > 3.5) { const fps = medir.n / medir.t; medir = { t: 0, n: 0, f: medir.f + 1 }; if (medir.f > 1 && fps < 20 && cena.qualidade !== 'leve') cena.setQualidade('leve'); } else medir.n++;
  }
}
window.__b = { get w() { return w; }, get cen() { return cen; }, trocar, amb: o => { if ('pot' in o) pot = o.pot; if ('chuva' in o) chuva = o.chuva; if ('nivel' in o) nivel = o.nivel; rotulos(); }, get placa() { return placa; }, por, correr, get cena() { return cena; }, get aval() { return aval; }, get estado() { return estado; }, vel: v => (vel = v), luz: v => { luz = v; rotulos(); }, escolher, separador };
separador('missao');
