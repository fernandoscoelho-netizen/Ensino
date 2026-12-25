// Compilador e máquina virtual para um subconjunto de C++/Arduino (Uno: int de 16 bits).
// Código -> tokens -> árvore -> instruções -> execução com relógio simulado em microssegundos.

export class ErroC extends Error {
  constructor(msg, line) { super(msg); this.line = line || 1; }
}

/* ---------- Tipos ---------- */
const CONV = {
  void: v => v,
  bool: v => (v ? 1 : 0),
  byte: v => Math.trunc(v) & 255,
  char: v => (Math.trunc(v) << 24) >> 24,
  int: v => (Math.trunc(v) << 16) >> 16,
  uint: v => Math.trunc(v) & 65535,
  long: v => toInt32(v),
  ulong: v => toInt32(v) >>> 0,
  float: v => Math.fround(v),
  string: v => String(v),
};
function toInt32(v) { v = Math.trunc(v); return (v % 4294967296) | 0; }
const RANK = { bool: 0, char: 0, byte: 0, int: 1, uint: 2, long: 3, ulong: 4, float: 5 };
const NUM = t => t in RANK;
const NOME = { bool: 'bool', byte: 'byte', char: 'char', int: 'int', uint: 'unsigned int', long: 'long', ulong: 'unsigned long', float: 'float', string: 'String', void: 'void' };
function promote(a, b) {
  const r = Math.max(RANK[a], RANK[b], 1);
  return ['int', 'int', 'uint', 'long', 'ulong', 'float'][r];
}

/* ---------- Análise lexical ---------- */
const KW = new Set('if else for while do switch case default break continue return const static volatile unsigned signed int long short char byte bool boolean float double void String enum struct class true false word sizeof goto'.split(' '));
const OPS = ['<<=', '>>=', '==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<', '>>', '->', '::', '+', '-', '*', '/', '%', '=', '<', '>', '!', '&', '|', '^', '~', '?', ':', ';', ',', '.', '(', ')', '{', '}', '[', ']'];
const ESC = { n: '\n', t: '\t', r: '\r', 0: '\0', '\\': '\\', '"': '"', "'": "'" };

function lex(src) {
  const raw = []; const defs = {}; const incs = new Set();
  let i = 0, line = 1, bol = true;
  const n = src.length;
  const err = m => { throw new ErroC(m, line); };
  const read = out => {
    while (i < n) {
      const c = src[i];
      if (c === '\n') { line++; i++; bol = true; if (out !== raw) return; continue; }
      if (/\s/.test(c)) { i++; continue; }
      if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
      if (c === '/' && src[i + 1] === '*') {
        const l0 = line; i += 2;
        while (i < n && !(src[i] === '*' && src[i + 1] === '/')) { if (src[i] === '\n') line++; i++; }
        if (i >= n) throw new ErroC('O comentário /* aberto aqui nunca é fechado com */.', l0);
        i += 2; continue;
      }
      if (c === '#') {
        if (!bol) err('O símbolo # só pode aparecer no início de uma linha.');
        const m = /^#\s*(\w+)[ \t]*/.exec(src.slice(i));
        if (!m) err('Diretiva # incompleta.');
        i += m[0].length;
        if (m[1] === 'define') {
          const d = /^([A-Za-z_]\w*)(\()?/.exec(src.slice(i));
          if (!d) err('Falta o nome a seguir a #define.');
          if (d[2]) err('Macros #define com parâmetros não são suportadas. Escreve uma função.');
          i += d[1].length; const toks = []; const l = line;
          const before = line; read(toks); if (line === before) line = l;
          if (toks.length && toks[toks.length - 1].v === ';') throw new ErroC(`#define ${d[1]} não leva ponto e vírgula no fim.`, l);
          defs[d[1]] = toks; bol = true; continue;
        }
        if (m[1] === 'include') { const q = /^[<"]\s*([\w./]+)\s*[>"]/.exec(src.slice(i)); if (!q) err('Escreve o #include assim: #include <Servo.h>'); incs.add(q[1]); while (i < n && src[i] !== '\n') i++; continue; }
        err(`A diretiva #${m[1]} não é suportada neste simulador.`);
      }
      bol = false;
      let m;
      if ((m = /^[A-Za-z_À-ÿ][\wÀ-ÿ]*/.exec(src.slice(i, i + 80)))) {
        if (/[À-ÿ]/.test(m[0])) err(`O nome "${m[0]}" tem acentos ou cedilhas. Em C, os nomes só usam letras sem acento, números e _.`);
        out.push({ k: KW.has(m[0]) ? 'kw' : 'id', v: m[0], line }); i += m[0].length; continue;
      }
      if ((m = /^(0[xX][0-9a-fA-F]+|0[bB][01]+|(\d+\.\d*|\.\d+|\d+)([eE][+-]?\d+)?)([uUlLfF]*)/.exec(src.slice(i, i + 40)))) {
        i += m[0].length;
        if (/[A-Za-z_]/.test(src[i] || '')) err(`"${m[0]}${src[i]}…" não é um número válido. Um nome não pode começar por um algarismo.`);
        const s = m[1], suf = m[4].toLowerCase(); let t, v;
        if (/^0[xb]/i.test(s)) v = Number(s); else v = s.length > 1 && /^0\d+$/.test(s) ? parseInt(s, 8) : Number(s);
        if (/[.eE]/.test(s) && !/^0x/i.test(s)) t = 'float';
        else if (suf.includes('u')) t = suf.includes('l') || v > 65535 ? 'ulong' : 'uint';
        else if (suf.includes('l') || v > 32767) t = v > 2147483647 ? 'ulong' : 'long';
        else t = 'int';
        if (suf.includes('f')) t = 'float';
        out.push({ k: 'num', v, t, line }); continue;
      }
      if (c === '"') {
        let s = ''; i++;
        while (i < n && src[i] !== '"') {
          if (src[i] === '\n') err('Falta fechar as aspas do texto nesta linha.');
          if (src[i] === '\\') { i++; s += ESC[src[i]] ?? src[i]; } else s += src[i]; i++;
        }
        if (i >= n) err('Falta fechar as aspas do texto.');
        i++; out.push({ k: 'str', v: s, line }); continue;
      }
      if (c === "'") {
        let v; i++;
        if (src[i] === '\\') { i++; v = ESC[src[i]] ?? src[i]; } else v = src[i];
        i++; if (src[i] !== "'") err("As plicas '…' guardam um só carácter. Para texto usa aspas \"…\".");
        i++; out.push({ k: 'num', v: v.charCodeAt(0), t: 'char', line }); continue;
      }
      const op = OPS.find(o => src.startsWith(o, i));
      if (!op) err(/[“”„]/.test(c) ? 'Usa aspas direitas " em vez de aspas tipográficas.' : `Símbolo inesperado: ${c}`);
      out.push({ k: 'op', v: op, line }); i += op.length;
    }
  };
  read(raw);
  const out = [];
  const expand = (t, seen, ln) => {
    if (t.k === 'id' && defs[t.v] && !seen.includes(t.v)) for (const d of defs[t.v]) expand(d, [...seen, t.v], ln);
    else out.push({ ...t, line: ln });
  };
  for (const t of raw) expand(t, [], t.line);
  out.push({ k: 'eof', v: 'fim do programa', line });
  out.defs = Object.keys(defs); out.incs = incs;
  return out;
}

/* ---------- Bibliotecas Arduino ---------- */
const PIN = { A0: 14, A1: 15, A2: 16, A3: 17, A4: 18, A5: 19 };
const CONSTS = { HIGH: 1, LOW: 0, INPUT: 0, OUTPUT: 1, INPUT_PULLUP: 2, LED_BUILTIN: 13, HEX: 16, BIN: 2, DEC: 10, ...PIN };
// nome: [mín. args, máx. args, tipo devolvido, custo em µs]
const BUILTIN = {
  pinMode: [2, 2, 'void', 5], digitalWrite: [2, 2, 'void', 4], digitalRead: [1, 1, 'int', 4],
  analogRead: [1, 1, 'int', 110], analogWrite: [2, 2, 'void', 8], delay: [1, 1, 'void', 0], delayMicroseconds: [1, 1, 'void', 0],
  millis: [0, 0, 'ulong', 2], micros: [0, 0, 'ulong', 3], tone: [2, 3, 'void', 12], noTone: [1, 1, 'void', 6],
  random: [1, 2, 'long', 40], randomSeed: [1, 1, 'void', 5], map: [5, 5, 'long', 30], constrain: [3, 3, '=', 3],
  min: [2, 2, '=', 2], max: [2, 2, '=', 2], abs: [1, 1, '=', 2], sq: [1, 1, '=', 2], pow: [2, 2, 'float', 80], sqrt: [1, 1, 'float', 40],
  round: [1, 1, 'long', 10], bitRead: [2, 2, 'int', 2], pulseIn: [2, 3, 'ulong', 6],
};
const SERIAL = { begin: [1, 1, 'void'], print: [1, 2, 'void'], println: [0, 2, 'void'], available: [0, 0, 'int'], read: [0, 0, 'int'], parseInt: [0, 0, 'long'], flush: [0, 0, 'void'] };
const STRM = { length: 'int', toInt: 'long' };
// classes de bibliotecas: tipo interno, cabeçalho necessário e métodos [mín., máx., devolve]
const CLASSES = { Servo: 'servo', LiquidCrystal_I2C: 'lcd' };
const LIBS = {
  servo: { inc: 'Servo.h', nome: 'Servo', m: { attach: [1, 3, 'void'], write: [1, 1, 'void'], writeMicroseconds: [1, 1, 'void'], read: [0, 0, 'int'], attached: [0, 0, 'bool'], detach: [0, 0, 'void'] } },
  lcd: { inc: 'LiquidCrystal_I2C.h', nome: 'LiquidCrystal_I2C', m: { init: [0, 0, 'void'], begin: [0, 2, 'void'], backlight: [0, 0, 'void'], noBacklight: [0, 0, 'void'], clear: [0, 0, 'void'], home: [0, 0, 'void'], setCursor: [2, 2, 'void'], print: [1, 2, 'void'], display: [0, 0, 'void'], noDisplay: [0, 0, 'void'] } },
};
const isS = t => typeof t === 'string' && t.startsWith('S:'); // struct
const isO = t => t === 'servo' || t === 'lcd'; // objeto de biblioteca
const nomeT = t => (isS(t) ? 'struct ' + t.slice(2) : isO(t) ? LIBS[t].nome : NOME[t] || t);
const NAO = { attachInterrupt: 'As interrupções só existem nos pinos 2 e 3 do Uno, aqui ocupados pelos LEDs. Usa millis() e lê o botão em cada volta do loop().' };

/* ---------- Análise sintática e geração de código ---------- */
let OP = 0; const O = {};
for (const k of 'K LG SG LL SL DUP POP ALOAD ASTORE BIN NEG NOT BNOT CONV JMP JZ JNZ CALL RET BI SER LINE NEWARR INCP SWAP STRM HALT DUP2 ROT3 NEWS NEWOBJ OBJ'.split(' ')) O[k] = OP++;

export function compile(src) {
  const T = lex(src); let p = 0;
  const code = []; const funcs = {}; const globals = []; const gscope = new Map(); const consts = []; const warnings = [];
  const facts = { own: [], calls: {}, builtins: {}, arrays: 0, fors: 0, whiles: 0, switches: 0, enums: 0, dwInFor: 0, pinModes: [], ifs: 0, defs: T.defs.length, structs: 0, structArr: 0, objetos: {}, divInt: 0, whilesPuros: 0, dos: 0, statics: 0, strings: 0 };
  let scopes = null, fn = null, loops = [], line = 1, forDepth = 0;
  const peek = (o = 0) => T[Math.min(p + o, T.length - 1)];
  const is = v => { const t = peek(); return t.v === v && (t.k === 'op' || t.k === 'kw'); };
  const next = () => T[p++];
  const prevLine = () => (p > 0 ? T[p - 1].line : 1);
  const fail = (m, l) => { throw new ErroC(m, l ?? peek().line); };
  const acc = v => (is(v) ? next() : null);
  const warn = (m, l) => { if (!warnings.some(w => w.m === m && w.line === l)) warnings.push({ m, line: l }); };
  const show = t => (t.k === 'eof' ? 'o fim do programa' : `"${t.v}"`);
  function exp(v) {
    if (is(v)) return next();
    if (v === ';') fail('Falta um ponto e vírgula ( ; ) no fim desta instrução.', prevLine());
    if (v === ')') fail(`Falta fechar o parêntesis ) antes de ${show(peek())}.`, prevLine());
    if (v === ']') fail('Falta fechar o parêntesis reto ].', prevLine());
    if (v === '}') fail('Falta uma chaveta } para fechar um bloco.', prevLine());
    fail(`Esperava "${v}" e encontrei ${show(peek())}.`);
  }
  const emit = (op, a, b) => { code.push({ op, a, b, line }); return code.length - 1; };

  /* tipos */
  const isType = (o = 0) => {
    const t = peek(o); if (t.k === 'id') return /^u?int(8|16|32)_t$|^size_t$/.test(t.v) || (enums.has(t.v) || structs.has(t.v) || !!CLASSES[t.v]) && peek(o + 1).k === 'id';
    if (t.k === 'kw' && t.v === 'struct') return peek(o + 1).k === 'id' && peek(o + 2).k === 'id';
    return t.k === 'kw' && /^(const|static|volatile|unsigned|signed|int|long|short|char|byte|bool|boolean|float|double|void|String|word)$/.test(t.v);
  };
  const enums = new Set(), structs = new Map(); let scanning = false;
  function type() {
    let cst = false, stat = false, uns = null, base = null, l = peek().line;
    for (;;) {
      const t = peek();
      if (acc('const')) cst = true; else if (acc('static')) stat = true; else if (acc('volatile')); else if (acc('unsigned')) uns = true; else if (acc('signed')) uns = false;
      else if (t.k === 'kw' && /^(int|long|short|char|byte|bool|boolean|float|double|void|String|word)$/.test(t.v) && (base === null || (base === 'long' && /int|long/.test(t.v)) || (base === 'short' && t.v === 'int'))) { next(); base = base && t.v === 'int' ? base : t.v; }
      else if (base === null && uns === null && ((t.k === 'kw' && t.v === 'struct') || (t.k === 'id' && (structs.has(t.v) || CLASSES[t.v])))) {
        if (t.v === 'struct') next(); const id = next(); if (CLASSES[id.v]) { base = CLASSES[id.v]; continue; }
        const S = structs.get(id.v); if (!S) fail(`Não conheço a struct "${id.v}".`, id.line); if (!S.campos && !scanning) fail(`A struct ${id.v} tem de ser declarada antes de ser usada.`, id.line); base = 'S:' + id.v;
      }
      else if (t.k === 'id' && base === null && uns === null && (/^u?int(8|16|32)_t$|^size_t$/.test(t.v) || enums.has(t.v))) { next(); base = enums.has(t.v) ? 'int' : { uint8_t: 'byte', int8_t: 'char', uint16_t: 'word', int16_t: 'int', uint32_t: 'U32', int32_t: 'long', size_t: 'word' }[t.v]; }
      else break;
    }
    if (base === null) { if (uns === null) fail('Falta o tipo da variável (por exemplo, int).', l); base = 'int'; }
    let t = isS(base) || isO(base) ? base : { int: 'int', short: 'int', long: 'long', char: 'char', byte: 'byte', bool: 'bool', boolean: 'bool', float: 'float', double: 'float', void: 'void', String: 'string', word: 'uint', U32: 'ulong' }[base];
    if (uns) t = { int: 'uint', long: 'ulong', char: 'byte' }[t] || t;
    if (is('*')) {
      if (t === 'char') { next(); return { t: 'string', cst, stat }; }
      fail('Os ponteiros ( * ) não são suportados neste simulador. Usa um array.');
    }
    if (is('&')) fail('As referências ( & ) não são suportadas. Usa uma variável global ou devolve o valor com return.');
    return { t, cst, stat };
  }

  /* variáveis */
  function lookup(name) {
    if (scopes) for (let i = scopes.length - 1; i >= 0; i--) if (scopes[i].has(name)) return scopes[i].get(name);
    return gscope.get(name);
  }
  function known() {
    const s = new Set([...gscope.keys(), ...Object.keys(funcs), ...Object.keys(BUILTIN), ...Object.keys(CONSTS), 'Serial', 'setup', 'loop']);
    if (scopes) for (const c of scopes) for (const k of c.keys()) s.add(k);
    return s;
  }
  function similar(name) {
    const low = name.toLowerCase(); let best = null, bd = 3;
    for (const k of known()) {
      if (k.toLowerCase() === low) return k;
      const d = dist(k.toLowerCase(), low); if (d < bd && d < Math.max(2, name.length / 2.5)) { bd = d; best = k; }
    }
    return best;
  }
  const hint = n => { const s = similar(n); return s ? ` Querias escrever ${s}? (o C distingue maiúsculas de minúsculas)` : ''; };
  function declare(name, info, l) {
    const s = scopes && !info.stat ? scopes[scopes.length - 1] : scopes ? scopes[scopes.length - 1] : gscope;
    if (s.has(name)) fail(`A variável "${name}" já foi declarada neste bloco.`, l);
    if (!scopes && (BUILTIN[name] || CONSTS[name] !== undefined)) fail(`"${name}" é um nome reservado do Arduino. Escolhe outro.`, l);
    if (scopes && !info.stat) { info.local = true; info.slot = fn.nloc++; } else { info.slot = globals.length; globals.push({ name: info.stat && scopes ? `${name} (${fn.name})` : name, ...info }); }
    s.set(name, info); return info;
  }
  const load = v => emit(v.local ? O.LL : O.LG, v.slot);
  const store = v => emit(v.local ? O.SL : O.SG, v.slot);
  function cv(from, to, l) {
    if (isS(to) || isS(from)) { if (from !== to) fail(from === 'void' ? 'Esta função não devolve nenhum valor (é void).' : `Não dá para guardar ${nomeT(from)} numa variável do tipo ${nomeT(to)}.`, l); emit(O.CONV, 'copy'); return; }
    if (isO(to) || isO(from)) fail(`Um objeto ${nomeT(isO(to) ? to : from)} não pode ser copiado nem guardado noutra variável.`, l);
    if (from === to) return;
    if (from === 'void') fail('Esta função não devolve nenhum valor (é void), por isso não pode ser usada aqui.', l);
    if (to === 'string') { emit(O.CONV, from === 'char' ? 'chr' : 'str'); return; }
    if (from === 'string') fail(`Não dá para guardar texto numa variável do tipo ${NOME[to]}.`, l);
    emit(O.CONV, to);
  }

  /* expressões: devolvem {t, lv?} ; lv = {v, arr} */
  function expr() { const r = assign(); while (is(',')) { next(); emit(O.POP); Object.assign(r, assign()); } return r; }
  function rv(r) { // materializa o valor
    if (r.arr) return r;
    if (r.lv) { if (r.lv.arr) emit(O.ALOAD, r.lv.v.name); else load(r.lv.v); r.lv = null; }
    return r;
  }
  const AOP = { '+=': '+', '-=': '-', '*=': '*', '/=': '/', '%=': '%', '&=': '&', '|=': '|', '^=': '^', '<<=': '<<', '>>=': '>>' };
  function assign() {
    const l = peek().line; const a = tern(); const t = peek();
    if (t.k === 'op' && (t.v === '=' || AOP[t.v])) {
      next();
      if (!a.lv) { if (a.arr) fail(`"${a.arr.name}" é um array. Indica a posição, por exemplo ${a.arr.name}[0].`, l); fail('O lado esquerdo do = tem de ser uma variável.', l); }
      const lv = a.lv, v = lv.v; if (v.cst) fail(`"${v.name}" é const: o seu valor não pode ser alterado.`, l);
      if (t.v === '=') {
        const r = rv(assign()); if (r.arr) fail('Não podes copiar um array inteiro com =. Copia posição a posição, com um for.', l);
        if (r.millis && /^(int|uint|byte|char)$/.test(v.t)) warn(`"${v.name}" guarda millis() num ${NOME[v.t]} e vai transbordar. Usa unsigned long.`, l);
        if (r.divInt && v.t === 'float') { facts.divInt++; warn('A divisão entre dois inteiros deita fora as casas decimais (7 / 2 dá 3). Para ter decimais escreve 7.0 / 2 ou (float)a / b.', l); }
        cv(r.t, v.t, l);
      } else {
        if (lv.arr) { emit(O.DUP2); emit(O.ALOAD, v.name); } else load(v);
        const r = rv(assign()); const rt = bin(AOP[t.v], v.t, r.t, l); cv(rt, v.t, l);
      }
      if (lv.arr) emit(O.ASTORE, v.name); else { emit(O.DUP); store(v); }
      return { t: v.t, asg: t.v === '=' };
    }
    return a;
  }
  function tern() {
    const l = peek().line; const c = binary(0);
    if (!is('?')) return c;
    rv(c); next(); num(c.t, l); const j = emit(O.JZ); const a = rv(assign()); const ca = emit(O.CONV, a.t); exp(':');
    const e = emit(O.JMP); code[j].a = code.length; const b = rv(assign());
    const t = a.t === 'string' || b.t === 'string' ? 'string' : a.t === 'void' ? 'void' : promote(a.t, b.t);
    code[ca].a = t === 'string' ? 'str' : t; emit(O.CONV, t === 'string' ? 'str' : t); code[e].a = code.length; return { t };
  }
  function num(t, l) { if (isS(t)) fail('Isto é uma struct inteira. Escolhe um dos campos, por exemplo fase.duracao.', l); if (isO(t)) fail(`${nomeT(t)} é um objeto: usa um dos seus métodos, por exemplo .write(…).`, l); if (t === 'string') fail('Esperava um número ou uma condição, mas isto é texto.', l); if (t === 'void') fail('Esta função não devolve nenhum valor.', l); }
  function bin(op, a, b, l) {
    if (a === 'void' || b === 'void') fail('Esta função não devolve nenhum valor (é void), por isso não pode entrar numa conta.', l);
    if (isS(a) || isS(b) || isO(a) || isO(b)) fail('Não dá para fazer contas nem comparações com structs ou objetos inteiros. Usa os campos, por exemplo a.duracao == b.duracao.', l);
    if (a === 'string' || b === 'string') {
      if (op === '+') { emit(O.BIN, '+', 'string'); return 'string'; }
      if (op === '==' || op === '!=') { emit(O.BIN, op, 'string'); return 'bool'; }
      fail(`O operador ${op} não funciona com texto.`, l);
    }
    const t = op === '<<' || op === '>>' ? promote(a, 'int') : promote(a, b);
    if (t === 'float' && /^(%|&|\||\^|<<|>>)$/.test(op)) fail(`O operador ${op} só funciona com números inteiros.`, l);
    emit(O.BIN, op, t); return /^(==|!=|<|>|<=|>=)$/.test(op) ? 'bool' : t;
  }
  const PREC = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '>', '<=', '>='], ['<<', '>>'], ['+', '-'], ['*', '/', '%']];
  function binary(i) {
    if (i === PREC.length) return unary();
    const l = peek().line; let a = binary(i + 1);
    while (peek().k === 'op' && PREC[i].includes(peek().v)) {
      const op = next().v; rv(a); if (a.arr) fail(`"${a.arr.name}" é um array. Indica a posição, por exemplo ${a.arr.name}[0].`, l);
      if (i < 2) {
        num(a.t, l); emit(O.CONV, 'bool'); emit(O.DUP); const j = emit(i === 0 ? O.JNZ : O.JZ); emit(O.POP);
        const b = rv(binary(i + 1)); num(b.t, l); emit(O.CONV, 'bool'); code[j].a = code.length; a = { t: 'bool' };
      } else {
        const b = rv(binary(i + 1)); if (b.arr) fail(`"${b.arr.name}" é um array. Indica a posição entre [ ].`, l); const m = a.millis || b.millis, t = bin(op, a.t, b.t, l), n = { t, millis: op === '-' ? false : m };
        if (op === '/' && /^(int|uint|long|ulong)$/.test(t)) n.divInt = true;
        if (typeof a.k === 'number' && typeof b.k === 'number' && /^(int|uint|long|ulong)$/.test(t) && !(op === '/' && b.k === 0) && !(op === '%' && b.k === 0)) {
          const pt = t === 'int' || t === 'uint' ? promote(a.t, b.t) : t, tv = BINF(op, pt)(a.k, b.k), ex = { '+': a.k + b.k, '-': a.k - b.k, '*': a.k * b.k, '<<': a.k * 2 ** b.k }[op];
          if (ex !== undefined && ex !== tv) warn(`${a.k} ${op} ${b.k} devia dar ${ex}, mas a conta é feita em ${NOME[pt]} e transborda: fica ${tv}. Escreve por exemplo ${b.k}UL para a conta ser feita em unsigned long.`, l);
          if (!/^(==|!=|<|>|<=|>=)$/.test(op)) n.k = tv;
        }
        a = n;
      }
    }
    return a;
  }
  function unary() {
    const t = peek(), l = t.line;
    if (t.k === 'op') {
      if (t.v === '!') { next(); const r = rv(unary()); num(r.t, l); emit(O.NOT); return { t: 'bool' }; }
      if (t.v === '-') { next(); const r = rv(unary()); num(r.t, l); const p2 = promote(r.t, 'int'); emit(O.NEG, p2); return { t: p2 }; }
      if (t.v === '+') { next(); return rv(unary()); }
      if (t.v === '~') { next(); const r = rv(unary()); num(r.t, l); const p2 = promote(r.t, 'int'); emit(O.BNOT, p2); return { t: p2 }; }
      if (t.v === '++' || t.v === '--') { next(); const r = unary(); return inc(r, t.v, true, l); }
      if (t.v === '&' || t.v === '*') fail('Os ponteiros ( & e * ) não são suportados neste simulador.');
      if (t.v === '(' && isType(1)) { next(); const ty = type(); exp(')'); const r = rv(unary()); cv(r.t, ty.t, l); return { t: ty.t }; }
    }
    return postfix();
  }
  function inc(r, op, pre, l) {
    if (!r.lv) fail(`${op} só pode ser usado com uma variável.`, l);
    const v = r.lv.v; if (v.cst) fail(`"${v.name}" é const: o seu valor não pode ser alterado.`, l); num(v.t, l);
    emit(O.INCP, { d: op === '++' ? 1 : -1, pre, t: v.t, arr: r.lv.arr, local: v.local, name: v.name }, v.slot); return { t: v.t };
  }
  function postfix() {
    const l = peek().line; let r = primary();
    for (;;) {
      if (is('[')) {
        if (!r.arr) fail('Só os arrays podem ter [ ] a seguir ao nome.', l);
        const v = r.arr, d = r.dim || 0; next();
        const i = rv(expr()); num(i.t, l); if (i.t === 'float') fail('O índice de um array tem de ser um número inteiro.', l); exp(']');
        emit(O.K, v.dims[d]); emit(O.BIN, 'idx', v.name);
        if (d) emit(O.BIN, '+', 'raw');
        if (d < v.dims.length - 1) { emit(O.K, v.dims.slice(d + 1).reduce((a, b) => a * b, 1)); emit(O.BIN, '*', 'raw'); r = { arr: v, dim: d + 1, t: 'array' }; } else r = { t: v.t, lv: { v, arr: true } };
      } else if (is('++') || is('--')) { r = inc(r, next().v, false, l); }
      else if (is('.')) {
        next(); const m = next();
        if (m.k !== 'id') fail('Falta o nome do campo ou do método a seguir ao ponto.', l);
        if (isS(r.t)) {
          const S = structs.get(r.t.slice(2)), k = S.idx[m.v]; if (k === undefined) fail(`A struct ${S.name} não tem nenhum campo chamado "${m.v}". Os campos são: ${S.campos.map(c => c.name).join(', ')}.`, l);
          const cst = !!r.lv?.v?.cst; rv(r); emit(O.K, k); r = { t: S.campos[k].t, lv: { v: { name: S.name + '.' + m.v, t: S.campos[k].t, cst }, arr: true } }; continue;
        }
        if (isO(r.t)) { r = metodo(r, m, l); continue; }
        if (r.arr) fail(`"${r.arr.name}" é um array: não tem campos nem métodos.`, l);
        rv(r); if (r.t !== 'string' || !STRM[m.v]) fail(`".${m.v}" não existe aqui.`, l); exp('('); exp(')'); emit(O.STRM, m.v); r = { t: STRM[m.v] };
      } else if (is('(')) fail('Chamada de função inválida.', l);
      else return r;
    }
  }
  const texto = v => v.t === 'char' && v.dims && v.dims.length === 1;
  function metodo(r, m, l) {
    const v = r.lv?.v, L = LIBS[r.t], d = L.m[m.v]; if (!v) fail('Método inválido.', l);
    if (!d) fail(`${L.nome} não tem o método ${m.v}(). Os métodos são: ${Object.keys(L.m).join(', ')}.`, l);
    if (!is('(')) fail(`Para chamar ${v.name}.${m.v} faltam os parêntesis ( ).`, l);
    rv(r);
    const a = callArgs((x, i, al) => {
      if (x.arr) { if (texto(x.arr) && m.v === 'print' && i === 0) { load(x.arr); emit(O.CONV, 'cstr'); return; } fail(`"${x.arr.name}" é um array. Indica a posição, por exemplo ${x.arr.name}[0].`, al); }
      if (m.v === 'print' && i === 0) { if (isS(x.t) || isO(x.t)) fail('Só se pode escrever texto ou números no LCD.', al); if (x.t === 'char') emit(O.CONV, 'chr'); else if (x.t === 'float') emit(O.CONV, 'f2'); return; }
      num(x.t, al);
    });
    nArgs(`${v.name}.${m.v}`, a, d[0], d[1], l); const k = L.nome + '.' + m.v; facts.objetos[k] = (facts.objetos[k] || 0) + 1;
    emit(O.OBJ, m.v, a.length); return { t: d[2] };
  }
  function args() { const a = []; exp('('); if (!is(')')) do a.push(null); while (argParse(a) && acc(',')); exp(')'); return a; }
  let argHook = null;
  function argParse(a) { const l = peek().line; const r = rv(assign()); a[a.length - 1] = r; if (argHook) argHook(r, a.length - 1, l); return true; }
  function callArgs(hook) { const o = argHook; argHook = hook; const a = args(); argHook = o; return a; }
  const nArgs = (name, a, lo, hi, l) => {
    if (a.length < lo || a.length > hi) fail(`${name}() recebe ${lo === hi ? lo : `${lo} a ${hi}`} ${hi === 1 ? 'valor' : 'valores'} e aqui tem ${a.length}.`, l);
  };
  function primary() {
    const t = next(), l = t.line; line = Math.max(line, 1);
    if (t.k === 'num') { emit(O.K, t.v); return { t: t.t, k: t.v }; }
    if (t.k === 'str') { let s = t.v; while (peek().k === 'str') s += next().v; emit(O.K, s); return { t: 'string' }; }
    if (t.v === 'true' || t.v === 'false') { emit(O.K, t.v === 'true' ? 1 : 0); return { t: 'bool' }; }
    if (t.v === 'sizeof') {
      const par = acc('('); const id = next(); let sub = false; while (acc('[')) { sub = true; constExpr(); exp(']'); } if (par) exp(')'); const v = lookup(id.v); let n;
      const SZ = { bool: 1, byte: 1, char: 1, int: 2, uint: 2, long: 4, ulong: 4, float: 4, string: 6 }, sz = q => (isS(q) ? (structs.get(q.slice(2)).campos || []).reduce((s, c) => s + sz(c.t), 0) : SZ[q]);
      if (v) n = sz(v.t) * (v.dims ? v.dims.reduce((a, b) => a * b, 1) : 1); else n = structs.has(id.v) ? sz('S:' + id.v) : SZ[{ int: 'int', long: 'long', float: 'float', byte: 'byte', bool: 'bool', char: 'char' }[id.v]];
      if (sub) n = sz(v.t);
      if (!n) fail(`sizeof: não conheço "${id.v}".`, l); emit(O.K, n); return { t: 'uint' };
    }
    if (t.v === '(') { const r = expr(); exp(')'); return r; }
    if (t.k === 'kw' && isTypeWord(t.v) && is('(')) { p--; const ty = type(); exp('('); const r = rv(expr()); exp(')'); cv(r.t, ty.t, l); return { t: ty.t }; }
    if (t.k === 'id') {
      if (t.v === 'Serial') {
        if (!acc('.')) fail('A seguir a Serial falta um ponto, por exemplo Serial.println(…).', l);
        const m = next(); const d = SERIAL[m.v]; if (!d) fail(`Serial.${m.v} não existe ou não é suportado. Usa begin, print, println, available, read ou parseInt.`, l);
        const a = callArgs((r, i, al) => { if (r.arr) { if (texto(r.arr) && m.v.startsWith('print') && i === 0) { load(r.arr); emit(O.CONV, 'cstr'); return; } fail('Não é possível imprimir um array inteiro. Imprime cada posição.', al); } if (isS(r.t)) fail('Não é possível imprimir uma struct inteira. Imprime um campo de cada vez.', al); if (isO(r.t)) fail('Não é possível imprimir um objeto.', al); if (i === 0 && m.v.startsWith('print') && r.t === 'char') emit(O.CONV, 'chr'); else if (i === 0 && r.t === 'float' && m.v.startsWith('print')) emit(O.CONV, 'f2'); });
        nArgs('Serial.' + m.v, a, d[0], d[1], l); facts.builtins['Serial.' + m.v] = (facts.builtins['Serial.' + m.v] || 0) + 1;
        emit(O.SER, m.v, a.length); return { t: d[2] };
      }
      if (t.v === 'F' && is('(')) { next(); const r = primary(); exp(')'); return r; }
      if (t.v === 'strlen' && is('(') && !funcs.strlen) {
        exp('('); const r = rv(assign()); if (r.arr) { if (!texto(r.arr)) fail('strlen() só funciona com texto guardado num array de char.', l); load(r.arr); emit(O.CONV, 'cstr'); } else if (r.t !== 'string') fail('strlen() só funciona com texto.', l);
        exp(')'); emit(O.STRM, 'length'); facts.builtins.strlen = (facts.builtins.strlen || 0) + 1; return { t: 'int' };
      }
      if (is('(')) {
        if (NAO[t.v]) fail(NAO[t.v], l);
        const b = BUILTIN[t.v];
        if (b && !funcs[t.v]) {
          const litPin = peek(1);
          const a = callArgs((r, i, al) => { if (r.arr) fail(`"${r.arr.name}" é um array. Indica a posição, por exemplo ${r.arr.name}[0].`, al); num(r.t, al); if (t.v === 'map' || t.v === 'random') cv(r.t, 'long', al); });
          nArgs(t.v, a, b[0], b[1], l);
          facts.builtins[t.v] = (facts.builtins[t.v] || 0) + 1;
          if (t.v === 'digitalWrite' && forDepth) facts.dwInFor++;
          if (t.v === 'pinMode') facts.pinModes.push(litPin.v);
          let rt = b[2]; if (rt === '=') rt = a.reduce((x, r) => (x ? promote(x, r.t) : promote(r.t, 'int')), null);
          emit(O.BI, t.v, a.length); if (b[2] === '=') emit(O.CONV, rt);
          return { t: rt, millis: t.v === 'millis' || t.v === 'micros' };
        }
        const f = funcs[t.v] || protos.get(t.v);
        if (!f) { const v = lookup(t.v); if (v) fail(`"${t.v}" é uma variável, não uma função.`, l); fail(`A função "${t.v}" não existe.${hint(t.v)}`, l); }
        const a = callArgs((r, i, al) => {
          const q = f.params[i]; if (!q) return;
          if (q.dims) { if (!r.arr) fail(`${t.v}(): o ${i + 1}.º valor tem de ser um array.`, al); if (r.arr.t !== q.t) fail(`${t.v}(): o array "${r.arr.name}" é de ${NOME[r.arr.t]} e a função espera ${NOME[q.t]}.`, al); load(r.arr); } else { if (r.arr) fail(`"${r.arr.name}" é um array. Indica a posição entre [ ].`, al); cv(r.t, q.t, al); }
        });
        if (a.length !== f.params.length) fail(`${t.v}() recebe ${f.params.length} ${f.params.length === 1 ? 'valor' : 'valores'} e aqui tem ${a.length}.`, l);
        facts.calls[t.v] = (facts.calls[t.v] || 0) + 1;
        emit(O.CALL, t.v, a.length); return { t: f.t };
      }
      const v = lookup(t.v);
      if (v) {
        if (v.k !== undefined) { emit(O.K, v.k); return { t: 'int' }; }
        if (v.dims) { if (is('[')) load(v); return { arr: v, t: 'array' }; }
        return { t: v.t, lv: { v } };
      }
      if (CONSTS[t.v] !== undefined) { emit(O.K, CONSTS[t.v]); return { t: 'int' }; }
      if (funcs[t.v] || BUILTIN[t.v]) fail(`Para chamar a função ${t.v} faltam os parêntesis ( ).`, l);
      fail(`"${t.v}" não foi declarado.${hint(t.v)}`, l);
    }
    if (t.v === ';' || t.v === ')') fail('Falta um valor nesta expressão.', l);
    if (t.v === '}' || t.k === 'eof') fail('A instrução está incompleta.', T[Math.max(0, p - 2)].line);
    if (t.v === 'else') fail('Este else não tem nenhum if antes. Vê se há um ; a mais a seguir ao if, ou chavetas trocadas.', l);
    fail(`Não esperava ${show(t)} aqui.`, l);
  }
  const isTypeWord = v => /^(int|long|float|double|byte|char|bool|boolean|String|word)$/.test(v);

  /* declarações */
  function constExpr() { // avalia uma expressão constante durante a compilação
    const l = peek().line, c0 = code.length; const r = rv(tern()); num(r.t, l);
    const part = code.splice(c0); let st = [];
    for (const c of part) {
      if (c.op === O.K) st.push(c.a); else if (c.op === O.BIN) { const b = st.pop(), a = st.pop(); st.push(BINF(c.a, c.b)(a, b)); } else if (c.op === O.CONV) st.push(CONV[c.a](st.pop())); else if (c.op === O.NEG) st.push(-st.pop());
      else if (c.op === O.LG && globals[c.a].cval !== undefined) st.push(globals[c.a].cval); else fail('Aqui é preciso um valor constante (um número ou uma const).', l);
    }
    return st[0];
  }
  function declVars(ty, name, l) {
    for (;;) {
      if (ty.t === 'void') fail('Uma variável não pode ser do tipo void.', l);
      const info = { name, t: ty.t, cst: ty.cst, stat: ty.stat }; line = l; if (ty.stat && scopes) facts.statics++;
      if (isO(ty.t)) {
        const L = LIBS[ty.t]; if (!T.incs.has(L.inc)) fail(`Para usar ${L.nome} falta escrever #include <${L.inc}> no início do programa.`, l);
        if (scopes) fail(`Declara o objeto ${name} fora das funções, no início do programa, para que exista sempre.`, l);
        const args = []; if (acc('(')) { if (!is(')')) do args.push(constExpr()); while (acc(',')); exp(')'); }
        if (ty.t === 'lcd' && args.length !== 3) fail(`O LCD declara-se com o endereço, as colunas e as linhas: LiquidCrystal_I2C ${name}(0x27, 16, 2);`, l);
        if (ty.t === 'servo' && args.length) fail(`O servo declara-se sem parênteses: Servo ${name};`, l);
        if (is('[')) fail('Neste simulador não há arrays de objetos. Declara um objeto de cada vez.', l);
        if (is('=')) fail(`Um objeto ${L.nome} não recebe valores com =.`, l);
        const v = declare(name, info, l); emit(O.NEWOBJ, { k: ty.t, args }); store(v); facts.objetos[L.nome] = (facts.objetos[L.nome] || 0) + 1;
      } else if (is('[')) {
        info.dims = []; facts.arrays++; if (isS(ty.t)) facts.structArr++; const S = isS(ty.t) ? structs.get(ty.t.slice(2)) : null;
        while (acc('[')) { if (is(']')) { if (info.dims.length) fail('Falta o tamanho do array.'); info.dims.push(0); } else { const n = constExpr(); if (!(n > 0)) fail('O tamanho de um array tem de ser maior do que zero.', l); info.dims.push(n); } exp(']'); }
        let nv = null, ga = null;
        if (ty.stat && scopes) { const g = globals.length; globals.push({ hidden: true }); emit(O.LG, g); ga = emit(O.JNZ); emit(O.K, 1); emit(O.SG, g); }
        const ig = !!acc('=');
        if (ig && peek().k === 'str' && ty.t === 'char' && info.dims.length === 1) { // char nome[] = "texto";
          let s = ''; while (peek().k === 'str') s += next().v; const cs = [...s].map(ch => ch.charCodeAt(0) & 255); cs.push(0); facts.strings++;
          if (!info.dims[0]) info.dims[0] = cs.length; else if (cs.length > info.dims[0]) fail(`"${s}" tem ${cs.length - 1} caracteres e precisa de ${cs.length} posições (mais uma para o \\0 que marca o fim). O array só tem ${info.dims[0]}.`, l);
          if (/[^\x20-\x7e]/.test(s)) warn('O LCD e muitos programas não mostram bem acentos nem cedilhas. Escreve sem acentos, por exemplo "ATENCAO".', l);
          for (const c of cs) emit(O.K, c); nv = cs.length;
        } else if (ig) {
          if (!is('{')) fail(ty.t === 'char' ? 'Um array de char recebe texto entre aspas ("…") ou valores entre chavetas.' : 'Os valores de um array escrevem-se entre chavetas: = {1, 2, 3}.');
          const inner = info.dims.slice(1).reduce((a, b) => a * b, 1); let count = 0;
          const rd = depth => { exp('{'); while (!is('}')) { if (is('{') && S && depth === info.dims.length - 1) { structInit(S, l); count++; } else if (is('{')) { const c0 = count; rd(depth + 1); const pad = info.dims.slice(depth + 1).reduce((a, b) => a * b, 1); while (count < c0 + pad) { emit(O.K, 0); count++; } } else { const r = rv(assign()); cv(r.t, info.t, l); count++; } if (!acc(',')) break; } exp('}'); };
          rd(0); nv = count; if (!info.dims[0]) info.dims[0] = Math.ceil(count / inner);
          const total = info.dims.reduce((a, b) => a * b, 1); if (count > total) fail(`O array "${name}" tem ${total} posições, mas recebeu ${count} valores.`, l);
        } else if (!info.dims[0]) fail(`Falta o tamanho do array "${name}", por exemplo ${name}[3].`, l);
        const v = declare(name, info, l); emit(O.NEWARR, { n: info.dims.reduce((a, b) => a * b, 1), nv: nv || 0, d: info.t === 'string' ? '' : 0, mk: S ? mkS(S) : null }); store(v); if (ga !== null) code[ga].a = code.length;
      } else {
        let guard = null;
        if (acc('=')) {
          if (is('{') && !isS(ty.t)) fail('As chavetas { } só servem para arrays e structs. Falta [ ] a seguir ao nome?');
          if (ty.stat && scopes) { const g = globals.length; globals.push({ hidden: true }); emit(O.LG, g); guard = emit(O.JNZ); emit(O.K, 1); emit(O.SG, g); }
          const c0 = code.length; const r = is('{') ? (structInit(structs.get(ty.t.slice(2)), l), { t: ty.t, novo: true }) : rv(assign()); if (r.arr) fail(`"${r.arr.name}" é um array. Indica a posição, por exemplo ${r.arr.name}[0].`, l);
          if (r.divInt && ty.t === 'float') { facts.divInt++; warn('A divisão entre dois inteiros deita fora as casas decimais (7 / 2 dá 3). Para ter decimais escreve 7.0 / 2 ou (float)a / b.', l); }
          if (r.millis && /^(int|uint|byte|char)$/.test(ty.t)) warn(`"${name}" guarda millis() num ${NOME[ty.t]} e vai transbordar. Usa unsigned long.`, l);
          if (r.k !== undefined && NUM(ty.t) && ty.t !== 'float' && CONV[ty.t](r.k) !== r.k && code.length === c0 + 1) warn(`${r.k} não cabe num ${NOME[ty.t]}: vai ficar ${CONV[ty.t](r.k)}.`, l);
          if (ty.cst && !scopes && code.length === c0 + 1 && code[c0].op === O.K && typeof code[c0].a === 'number') info.cval = CONV[ty.t](code[c0].a);
          if (r.novo) { /* struct acabada de criar: não precisa de cópia */ } else cv(r.t, ty.t, l);
        } else { if (ty.cst) fail(`A constante "${name}" precisa de um valor: const ${NOME[ty.t]} ${name} = …;`, l); if (!(ty.stat && scopes)) { if (isS(ty.t)) emit(O.NEWS, { mk: mkS(structs.get(ty.t.slice(2))), nv: 0 }); else emit(O.K, ty.t === 'string' ? '' : 0); } else { declare(name, info, l); globals[info.slot].init = ty.t === 'string' ? '' : 0; if (isS(ty.t)) globals[info.slot].mk = mkS(structs.get(ty.t.slice(2))); if (!acc(',')) { exp(';'); return; } const t2 = next(); name = t2.v; continue; } }
        const v = declare(name, info, l); store(v); if (guard !== null) code[guard].a = code.length;
      }
      if (!acc(',')) break;
      const t = next(); if (t.k !== 'id') fail('Falta o nome da variável.', t.line); name = t.v; if (/^(<|>|<=|>=|==|!=|\+\+|--)$/.test(peek().v)) fail('O for tem três partes separadas por ponto e vírgula: for (início; condição; passo).', t.line);
    }
    exp(';');
  }
  const mkS = S => () => S.campos.map(c => (c.t === 'string' ? '' : isS(c.t) ? mkS(structs.get(c.t.slice(2)))() : 0));
  function structInit(S, l) { // {v1, v2, …} para uma struct
    exp('{'); let k = 0;
    while (!is('}')) {
      if (k >= S.campos.length) fail(`A struct ${S.name} só tem ${S.campos.length} campos (${S.campos.map(c => c.name).join(', ')}), mas recebeu mais valores.`, l);
      const c = S.campos[k]; if (isS(c.t) && is('{')) structInit(structs.get(c.t.slice(2)), l); else { if (is('.')) fail('Neste simulador os valores de uma struct dão-se pela ordem dos campos, sem .nome =.', l); const r = rv(assign()); if (r.arr) fail(`"${r.arr.name}" é um array e não cabe num campo.`, l); cv(r.t, c.t, l); }
      k++; if (!acc(',')) break;
    }
    exp('}'); emit(O.NEWS, { mk: mkS(S), nv: k });
  }
  function structDecl() {
    const l = peek().line; next(); const id = next(); if (id.k !== 'id') fail('Falta o nome da struct, por exemplo struct Fase { … };', l);
    if (scopes) fail('Declara a struct fora das funções, no início do programa.', l);
    const S0 = structs.get(id.v); if (S0 && S0.campos) fail(`A struct ${id.v} já foi declarada.`, l);
    exp('{'); const S = { name: id.v, campos: null, idx: {} }; structs.set(id.v, S); const campos = [];
    while (!is('}')) {
      if (peek().k === 'eof') fail('Falta a chaveta } que fecha a struct.', l);
      if (!isType()) fail('Dentro de uma struct só se escrevem campos, por exemplo: unsigned long duracao;');
      const ty = type(); if (ty.t === 'void') fail('Um campo não pode ser void.'); if (isO(ty.t)) fail('Neste simulador uma struct não pode ter objetos lá dentro.'); if (ty.t === 'S:' + id.v) fail('Uma struct não pode conter-se a si própria.');
      do { const n = next(); if (n.k !== 'id') fail(n.k === 'kw' ? `"${n.v}" é uma palavra reservada do C e não serve de nome.` : 'Falta o nome do campo.', n.line); if (is('[')) fail('Neste simulador os campos de uma struct não podem ser arrays. Faz antes um array de structs.', n.line); if (is('=')) fail('Os campos de uma struct não levam valor aqui. Dá os valores quando criares a variável: Fase f = {2, 0, 0, 8000};', n.line); if (S.idx[n.v] !== undefined) fail(`O campo ${n.v} aparece duas vezes.`, n.line); S.idx[n.v] = campos.length; campos.push({ name: n.v, t: ty.t }); } while (acc(','));
      exp(';');
    }
    next(); S.campos = campos; facts.structs++; if (!campos.length) fail('A struct tem de ter pelo menos um campo.', l);
    if (peek().k === 'id') { const t = next(); declVars({ t: 'S:' + id.v }, t.v, t.line); } else if (!is(';')) fail('Falta o ponto e vírgula ( ; ) depois da chaveta } que fecha a struct.', prevLine()); else next();
  }
  function enumDecl() {
    next(); facts.enums++; if (acc('class')) fail('Usa enum simples, sem class.');
    if (peek().k === 'id') enums.add(next().v); exp('{'); let v = 0;
    while (!is('}')) {
      const t = next(); if (t.k !== 'id') fail('Falta o nome de um estado no enum.', t.line); if (acc('=')) v = constExpr();
      (scopes ? scopes[scopes.length - 1] : gscope).set(t.v, { name: t.v, k: v++, t: 'int', cst: true }); if (!acc(',')) break;
    }
    exp('}'); if (peek().k === 'id') { const t = next(); declVars({ t: 'int' }, t.v, t.line); } else exp(';');
  }

  /* instruções */
  function cond(l) { exp('('); const r = rv(expr()); num(r.t, l); if (r.asg) warn('Há um só = dentro da condição. Para comparar usa ==.', l); exp(')'); }
  function emptyBody(w, l) { if (is(';')) warn(`O ; logo a seguir a ${w}(…) termina a instrução: o bloco seguinte fica de fora.`, l); }
  function stmt() {
    const t = peek(), l = t.line; line = l;
    if (is('{')) { block(); return; }
    if (acc(';')) return;
    if (t.v === 'enum' && t.k === 'kw') { enumDecl(); return; }
    if (t.v === 'class' || (t.v === 'struct' && peek(2).v === '{')) fail(t.v === 'class' ? 'class não é suportada neste simulador. Usa struct.' : 'Declara as structs fora das funções, no início do programa.');
    if (t.k === 'id' && t.v === 'typedef') fail('typedef não é suportado neste simulador. Escreve struct Nome { … }; e depois usa Nome como tipo.');
    if (isType() && !(isTypeWord(t.v) && peek(1).v === '(')) { const ty = type(); const n = next(); if (n.k !== 'id') fail(n.k === 'kw' ? `"${n.v}" é uma palavra reservada do C e não serve de nome.` : 'Falta o nome da variável.', n.line); if (is('(')) fail('Não podes criar uma função dentro de outra. Falta uma chaveta } antes desta linha?', l); emit(O.LINE, l); declVars(ty, n.v, n.line); return; }
    emit(O.LINE, l);
    if (acc('if')) {
      facts.ifs++; cond(l); emptyBody('if', l); const j = emit(O.JZ); stmt();
      if (is('else')) { next(); const e = emit(O.JMP); code[j].a = code.length; stmt(); code[e].a = code.length; } else code[j].a = code.length; return;
    }
    if (acc('while')) {
      facts.whiles++; facts.whilesPuros++; const s = code.length; emit(O.LINE, l); cond(l); emptyBody('while', l); const j = emit(O.JZ); loops.push({ b: [], c: [] }); forDepth++; stmt(); forDepth--; const L = loops.pop(); emit(O.JMP, s);
      code[j].a = code.length; L.b.forEach(i => (code[i].a = code.length)); L.c.forEach(i => (code[i].a = s)); return;
    }
    if (acc('do')) {
      facts.whiles++; facts.dos++; const s = code.length; loops.push({ b: [], c: [] }); stmt(); if (!acc('while')) fail('Falta while(…); no fim do do.'); const L = loops.pop(); const c = code.length; line = prevLine(); cond(line); exp(';'); emit(O.JNZ, s);
      L.b.forEach(i => (code[i].a = code.length)); L.c.forEach(i => (code[i].a = c)); return;
    }
    if (acc('for')) {
      facts.fors++; scopes.push(new Map()); exp('(');
      if (!acc(';')) { if (isType()) { const ty = type(); const n = next(); if (n.k !== 'id') fail('Falta o nome da variável do for.', n.line); declVars(ty, n.v, n.line); } else { expr(); emit(O.POP); exp(';'); } }
      const s = code.length; emit(O.LINE, l); let j = null; if (!is(';')) { const r = rv(expr()); num(r.t, l); j = emit(O.JZ); } if (!is(';')) fail('O for tem três partes separadas por ponto e vírgula: for (início; condição; passo).', l); next();
      const c0 = code.length; if (!is(')')) { expr(); emit(O.POP); } const step = code.splice(c0); if (is(';')) fail('O for tem três partes separadas por ponto e vírgula: for (início; condição; passo).', l); exp(')'); emptyBody('for', l);
      // os saltos dentro do passo (por exemplo, com &&) são relativos à posição original
      loops.push({ b: [], c: [] }); forDepth++; stmt(); forDepth--; const L = loops.pop(); const c = code.length; line = l;
      for (const q of step) { if (q.op === O.JMP || q.op === O.JZ || q.op === O.JNZ) q.a += c - c0; code.push(q); }
      emit(O.JMP, s); if (j !== null) code[j].a = code.length; L.b.forEach(i => (code[i].a = code.length)); L.c.forEach(i => (code[i].a = c)); scopes.pop(); return;
    }
    if (acc('switch')) {
      facts.switches++; exp('('); const r = rv(expr()); num(r.t, l); exp(')'); const v = { local: true, slot: fn.nloc++ }; store(v); exp('{'); scopes.push(new Map());
      const cases = []; let def = null; const j = emit(O.JMP); loops.push({ b: [], sw: true });
      while (!is('}')) {
        if (peek().k === 'eof') fail('Falta uma chaveta } para fechar o switch.', l);
        if (acc('case')) { const k = constExpr(); if (cases.some(c => c[0] === k)) fail('Há dois case com o mesmo valor.', prevLine()); exp(':'); cases.push([k, code.length]); } else if (acc('default')) { exp(':'); def = code.length; } else { if (!cases.length && def === null) fail('Dentro do switch, as instruções têm de vir depois de um case.'); stmt(); }
      }
      next(); const e = emit(O.JMP); code[j].a = code.length; for (const [k, a] of cases) { load(v); emit(O.K, k); emit(O.BIN, '==', 'long'); emit(O.JNZ, a); } if (def !== null) emit(O.JMP, def);
      code[e].a = code.length; loops.pop().b.forEach(i => (code[i].a = code.length)); scopes.pop(); return;
    }
    if (acc('break')) { if (!loops.length) fail('break só pode ser usado dentro de um ciclo ou de um switch.', l); exp(';'); loops[loops.length - 1].b.push(emit(O.JMP)); return; }
    if (acc('continue')) { const L = [...loops].reverse().find(x => !x.sw); if (!L) fail('continue só pode ser usado dentro de um ciclo.', l); exp(';'); L.c.push(emit(O.JMP)); return; }
    if (acc('return')) {
      if (is(';')) { if (fn.t !== 'void') fail(`A função ${fn.name} tem de devolver um valor do tipo ${NOME[fn.t]}.`, l); emit(O.K, 0); } else { if (fn.t === 'void') fail(`A função ${fn.name} é void, por isso não pode devolver um valor.`, l); const r = rv(expr()); if (r.arr) fail('Uma função não pode devolver um array inteiro.', l); cv(r.t, fn.t, l); fn.devolve = true; }
      exp(';'); emit(O.RET); return;
    }
    if (t.v === 'case' || t.v === 'default') fail('case só pode aparecer dentro de um switch.', l);
    const c0 = code.length, r = expr(); rv(r);
    const last = code[code.length - 1]; if (code.length > c0 && last.op === O.BIN && last.a === '==') warn('Esta linha só compara com == e não guarda nada. Querias usar um só =?', l);
    emit(O.POP); exp(';');
  }
  function block() {
    const l = peek().line; exp('{'); scopes.push(new Map());
    while (!is('}')) { if (peek().k === 'eof') fail('A chaveta { aberta nesta linha nunca é fechada com }.', l); stmt(); }
    next(); scopes.pop();
  }

  /* protótipos automáticos, como faz o IDE do Arduino */
  const protos = new Map();
  function params() {
    const ps = []; exp('('); if (is('void') && peek(1).v === ')') next();
    if (!is(')')) do { if (!isType()) fail('Falta o tipo de um parâmetro, por exemplo int.'); const ty = type(); const n = next(); if (n.k !== 'id') fail('Falta o nome do parâmetro.', n.line); const q = { name: n.v, t: ty.t, cst: ty.cst }; if (acc('[')) { if (!is(']')) constExpr(); exp(']'); q.dims = [99999]; } ps.push(q); } while (acc(',')); exp(')'); return ps;
  }
  (function scan() {
    let d = 0; const save = p; scanning = true;
    for (let i = 0; i < T.length - 2; i++) {
      const t = T[i]; if (t.v === '{' && t.k === 'op') d++; else if (t.v === '}' && t.k === 'op') d--;
      if (d === 0 && t.k === 'kw' && t.v === 'enum' && T[i + 1].k === 'id') enums.add(T[i + 1].v);
      if (d === 0 && t.k === 'kw' && t.v === 'struct' && T[i + 1].k === 'id' && !structs.has(T[i + 1].v)) structs.set(T[i + 1].v, { name: T[i + 1].v, campos: null, idx: {} });
      if (d === 0 && t.k === 'id' && T[i + 1].v === '(' && i > 0 && (T[i - 1].k === 'kw' || T[i - 1].k === 'id')) {
        let s = i - 1; while (s > 0 && (T[s - 1].k === 'kw' || (T[s - 1].k === 'id' && T[s - 1].v.endsWith('_t')))) s--;
        try { p = s; const ty = type(); p = i + 1; protos.set(t.v, { name: t.v, t: ty.t, params: params() }); } catch { /* o erro aparece na análise normal */ }
      }
    }
    p = save; enums.clear(); scanning = false;
  })();

  /* programa */
  const bodies = [];
  while (peek().k !== 'eof') {
    const t = peek(), l = t.line;
    if (acc(';')) continue;
    if (t.k === 'kw' && t.v === 'enum') { enumDecl(); continue; }
    if (t.v === 'class') fail('class não é suportada neste simulador. Usa struct.');
    if (t.k === 'kw' && t.v === 'struct' && peek(2).v === '{') { structDecl(); continue; }
    if (t.k === 'id' && t.v === 'typedef') fail('typedef não é suportado neste simulador. Escreve struct Nome { … }; e depois usa Nome como tipo.');
    if (t.v === '}') fail('Há uma chaveta } a mais.');
    if (!isType()) { if (t.k === 'id' && similar(t.v) && peek(1).k === 'id') fail(`Não conheço o tipo "${t.v}".`); fail(`${show(t)} está fora de uma função. As instruções têm de estar dentro de setup(), loop() ou de outra função. Vê se há uma chaveta } a mais antes.`); }
    const ty = type(); const n = next(); if (n.k !== 'id') fail(n.k === 'kw' ? `"${n.v}" é uma palavra reservada do C e não serve de nome.` : 'Falta o nome da variável ou da função.', n.line);
    if (is('(') && !isO(ty.t)) {
      const ps = params();
      if (acc(';')) continue;
      if (!is('{')) fail(`Falta a chaveta { a seguir a ${n.v}(…).`, prevLine());
      if (funcs[n.v]) fail(`A função ${n.v} está definida duas vezes.`, l);
      if (BUILTIN[n.v]) fail(`"${n.v}" já é uma função do Arduino. Escolhe outro nome.`, l);
      const f = { name: n.v, t: ty.t, params: ps, nloc: 0, line: l }; funcs[n.v] = f;
      // o corpo é gerado à parte para não misturar com a iniciação das globais
      const main = code.splice(0); fn = f; scopes = [new Map()]; loops = []; forDepth = 0;
      for (const q of ps) declare(q.name, q, l);
      f.body = null; block(); line = prevLine(); emit(O.K, 0); emit(O.RET);
      f.code = code.splice(0); f.end = prevLine(); code.push(...main); fn = null; scopes = null; bodies.push(f);
      if (n.v !== 'setup' && n.v !== 'loop') facts.own.push({ name: n.v, params: ps.length, t: ty.t, devolve: !!f.devolve });
    } else declVars(ty, n.v, n.line);
  }
  const last = T[T.length - 1].line;
  if (!funcs.setup) throw new ErroC(`Falta a função void setup().${hintFn('setup')}`, 1);
  if (!funcs.loop) throw new ErroC(`Falta a função void loop().${hintFn('loop')}`, last);
  function hintFn(w) { const c = Object.keys(funcs).find(k => k.toLowerCase() === w && k !== w); return c ? ` Escreveste ${c}: o C distingue maiúsculas de minúsculas.` : ''; }
  emit(O.HALT);
  for (const f of bodies) { // junta tudo num só programa
    f.addr = code.length; for (const q of f.code) { if (q.op === O.JMP || q.op === O.JZ || q.op === O.JNZ) q.a += f.addr; code.push(q); } delete f.code;
  }
  for (const c of code) {
    if (c.op === O.CALL) { if (!funcs[c.a]) throw new ErroC(`A função "${c.a}" foi anunciada, mas falta escrever o seu corpo.`, c.line); c.f = funcs[c.a]; }
    if (c.op === O.BIN) c.fn = BINF(c.a, c.b); if (c.op === O.CONV) c.fn = CV2[c.a] || CONV[c.a]; if (c.op === O.NEG || c.op === O.BNOT) c.fn = CONV[c.a]; if (c.op === O.INCP) c.fn = CONV[c.a.t];
    if (c.op === O.BI) c.cost = BUILTIN[c.a][3];
  }
  facts.src = src;
  return { code, funcs, globals, facts, warnings };
}
const copia = v => (Array.isArray(v) ? v.map(copia) : v);
const CV2 = { copy: copia, cstr: v => { if (!Array.isArray(v)) return String(v); const i = v.indexOf(0); return String.fromCharCode(...(i < 0 ? v : v.slice(0, i)).map(c => c & 255)); }, str: v => (typeof v === 'number' && !Number.isInteger(v) ? v.toFixed(2) : String(v)), chr: v => (typeof v === 'number' ? String.fromCharCode(v & 255) : v), f2: v => ({ f: v }) };
class Parou extends Error {}
function BINF(op, t) {
  if (op === 'idx') return (i, n) => { if (i < 0 || i >= n) throw new Parou(`O índice ${i} está fora do array "${t}", que vai de 0 a ${n - 1}.`); return i; };
  if (t === 'raw') return op === '+' ? (a, b) => a + b : (a, b) => a * b;
  if (t === 'string') { const s = CV2.str; return op === '+' ? (a, b) => s(a) + s(b) : op === '==' ? (a, b) => (s(a) === s(b) ? 1 : 0) : (a, b) => (s(a) !== s(b) ? 1 : 0); }
  const c = CONV[t]; const f = t === 'float';
  const z = b => { if (b === 0) throw new Parou('Divisão por zero.'); };
  switch (op) {
    case '+': return (a, b) => c(a + b); case '-': return (a, b) => c(a - b);
    case '*': return f ? (a, b) => c(a * b) : (a, b) => c(Math.imul(a, b));
    case '/': return f ? (a, b) => c(a / b) : (a, b) => { z(b); return c(Math.trunc(c(a) / c(b))); };
    case '%': return (a, b) => { z(b); return c(c(a) % c(b)); };
    case '==': return (a, b) => (c(a) === c(b) ? 1 : 0); case '!=': return (a, b) => (c(a) !== c(b) ? 1 : 0);
    case '<': return (a, b) => (c(a) < c(b) ? 1 : 0); case '>': return (a, b) => (c(a) > c(b) ? 1 : 0);
    case '<=': return (a, b) => (c(a) <= c(b) ? 1 : 0); case '>=': return (a, b) => (c(a) >= c(b) ? 1 : 0);
    case '&': return (a, b) => c(a & b); case '|': return (a, b) => c(a | b); case '^': return (a, b) => c(a ^ b);
    case '<<': return (a, b) => c(a << b); case '>>': return (a, b) => c(t === 'ulong' || t === 'uint' ? a >>> b : a >> b);
  }
}

/* ---------- Placa e execução ---------- */
export const PWM = new Set([3, 5, 6, 9, 10, 11]);
export class Placa {
  constructor(prog, io) { this.p = prog; this.io = io; this.reset(); }
  reset() {
    this.t = 0; this.wake = 0; this.err = null; this.line = 0; this.out = []; this.inbuf = ''; this.steps = 0;
    this.mode = new Array(20).fill(null); this.pin = new Array(20).fill(0); this.pwm = new Array(20).fill(null); this.tone = null; this.baud = 0; this.quem = []; this.warned = new Set(); this.seed = 12345;
    this.g = this.p.globals.map(g => (g.mk ? g.mk() : g.init ?? 0)); this.objs = []; this.subida = []; this.pulsos = []; this.st = []; this.fr = []; this.loc = []; this.base = 0; this.phase = 0; this.pc = 0; this.loops = 0; this.slept = 0;
  }
  warn(m) { if (this.warned.has(m)) return; this.warned.add(m); this.io.warn?.(m, this.line); }
  level(p) { // nível lido num pino de entrada
    const e = this.io.read(p);
    if (this.mode[p] === 1) return this.pin[p];
    if (p === 10) { // botão liga o pino ao GND
      if (this.mode[p] === 2) return e ? 0 : 1; if (e) return 0;
      this.warn('O pino 10 está "no ar": o botão liga ao GND, por isso usa pinMode(10, INPUT_PULLUP).'); return this.rnd() > 0.5 ? 1 : 0;
    }
    if (e === null) { if (this.mode[p] === 2) return 1; this.warn(`digitalRead(${nomePino(p)}): não há nada ligado a esse pino.`); return 0; }
    return e ? 1 : 0;
  }
  rnd() { this.seed = (Math.imul(this.seed, 1103515245) + 12345) & 0x7fffffff; return this.seed / 0x7fffffff; }
  enter(f) { this.fr.push({ pc: this.pc, base: this.base }); this.base = this.loc.length; for (let i = 0; i < f.nloc; i++) this.loc.push(0); this.pc = f.addr; }
  // Corre até ao instante "until" (µs). Com step=true, para na instrução seguinte.
  run(until, step) {
    if (this.err) return false;
    if (this.wake > this.t) { if (this.wake > until) { this.t = until; return false; } this.t = this.wake; }
    const { code } = this.p, st = this.st; let n = 0;
    try {
      while (this.t < until) {
        if (++n > 400000) break;
        const c = code[this.pc++]; this.t += 1;
        switch (c.op) {
          case O.LINE: { const ch = this.line !== c.a; this.line = c.a; if (step && ch) return true; break; }
          case O.K: st.push(c.a); break;
          case O.LG: st.push(this.g[c.a]); break;
          case O.SG: this.g[c.a] = st.pop(); break;
          case O.LL: st.push(this.loc[this.base + c.a]); break;
          case O.SL: this.loc[this.base + c.a] = st.pop(); break;
          case O.DUP: st.push(st[st.length - 1]); break;
          case O.DUP2: st.push(st[st.length - 2], st[st.length - 1]); break;
          case O.POP: st.pop(); break;
          case O.ALOAD: { const i = st.pop(), a = st.pop(); st.push(this.el(a, i, c.a)); break; }
          case O.ASTORE: { const v = st.pop(), i = st.pop(), a = st.pop(); this.el(a, i, c.a); a[i] = v; st.push(v); break; }
          case O.BIN: { const b = st.pop(), a = st.pop(); st.push(c.fn(a, b)); break; }
          case O.NEG: st.push(c.fn(-st.pop())); break;
          case O.BNOT: st.push(c.fn(~st.pop())); break;
          case O.NOT: st.push(st.pop() ? 0 : 1); break;
          case O.CONV: st.push(c.fn(st.pop())); break;
          case O.JMP: this.pc = c.a; break;
          case O.JZ: if (!st.pop()) this.pc = c.a; break;
          case O.JNZ: if (st.pop()) this.pc = c.a; break;
          case O.INCP: {
            const q = c.a; let v;
            if (q.arr) { const i = st.pop(), a = st.pop(); v = this.el(a, i, q.name); const w = c.fn(v + q.d); a[i] = w; st.push(q.pre ? w : v); } else { const S = q.local ? this.loc : this.g, k = q.local ? this.base + c.b : c.b; v = S[k]; const w = c.fn(v + q.d); S[k] = w; st.push(q.pre ? w : v); }
            break;
          }
          case O.NEWARR: { const a = c.a.mk ? Array.from({ length: c.a.n }, c.a.mk) : new Array(c.a.n).fill(c.a.d); for (let i = c.a.nv - 1; i >= 0; i--) a[i] = st.pop(); st.push(a); break; }
          case O.STRM: { const s = st.pop(); st.push(c.a === 'length' ? s.length : parseInt(s, 10) || 0); break; }
          case O.CALL: {
            if (this.fr.length > 200) throw new Parou('Demasiadas chamadas de função encaixadas. Há uma função que se chama a si própria sem parar?');
            const a = st.splice(st.length - c.b, c.b); this.enter(c.f); for (let i = 0; i < a.length; i++) this.loc[this.base + i] = a[i]; this.t += 2; break;
          }
          case O.NEWS: { const a = c.a.mk(); for (let i = c.a.nv - 1; i >= 0; i--) a[i] = st.pop(); st.push(a); break; }
          case O.NEWOBJ: { const o = c.a.k === 'servo' ? { k: 'servo', pin: -1, ang: 90 } : { k: 'lcd', addr: c.a.args[0], cols: c.a.args[1], rows: c.a.args[2], l: Array.from({ length: c.a.args[2] }, () => ' '.repeat(c.a.args[1])), x: 0, y: 0, luz: false, ini: false, on: true, n: 0 }; this.objs.push(o); st.push(o); break; }
          case O.OBJ: { const a = st.splice(st.length - c.b, c.b), o = st.pop(); st.push(this.metodo(o, c.a, a)); break; }
          case O.RET: { const f = this.fr.pop(); this.loc.length = this.base; this.base = f.base; this.pc = f.pc; if (f.top) { st.length = 0; if (this.phase === 1) this.fimSetup(); this.phase = 2; this.loops++; this.top('loop'); } break; }
          case O.HALT: st.length = 0; this.phase = 1; this.top('setup'); break;
          case O.BI: if (this.builtin(c, st, until)) return false; break;
          case O.SER: this.serial(c, st); break;
          default: throw new Parou('Instrução desconhecida.');
        }
      }
    } catch (e) { if (!(e instanceof Parou)) throw e; this.err = { m: e.message, line: this.line }; this.io.error?.(this.err); }
    this.steps += n; return false;
  }
  top(name) { const f = this.p.funcs[name]; this.fr.push({ pc: 0, base: this.base, top: true }); this.base = this.loc.length; for (let i = 0; i < f.nloc; i++) this.loc.push(0); this.pc = f.addr; this.t += 2; }
  el(a, i, name) { if (i < 0 || i >= a.length) throw new Parou(`O índice ${i} está fora do array "${name}", que vai de 0 a ${a.length - 1}.`); return a[i]; }
  chamada() { const f = this.fr.find(x => !x.top); return f ? this.p.code[f.pc - 1].line : this.line; } // linha do setup()/loop() que levou à instrução atual
  fimSetup() { // avisos que só fazem sentido depois do setup()
    for (const o of this.objs) {
      if (o.k === 'servo' && o.pin < 0) this.warn('O servo foi declarado, mas falta servo.attach(pino); no setup().');
      if (o.k === 'lcd') { if (o.addr !== 0x27 && o.addr !== 0x3f) this.warn(`O LCD do simulador responde no endereço 0x27. No endereço 0x${(o.addr >>> 0).toString(16).toUpperCase()} não aparece nada.`); if (!o.ini) this.warn('O LCD foi declarado, mas falta lcd.init(); no setup().'); else if (!o.luz) this.warn('O LCD está com a luz de fundo apagada: falta lcd.backlight(); no setup().'); }
    }
  }
  metodo(o, m, a) {
    const lim = v => Math.max(0, Math.min(180, v));
    if (o.k === 'servo') {
      this.t += 8;
      if (m === 'attach') { const p = this.chk(a[0], 'attach'); if (p === 0 || p === 1) this.warn('Os pinos 0 e 1 servem para o monitor série. Liga o servo a outro pino.'); o.pin = p; this.mode[p] = 1; return 0; }
      if (m === 'detach') { o.pin = -1; return 0; } if (m === 'attached') return o.pin >= 0 ? 1 : 0; if (m === 'read') return Math.round(o.ang);
      if (o.pin < 0) { this.warn('O servo ainda não está ligado a nenhum pino: chama attach(pino) no setup() antes de write().'); return 0; }
      if (m === 'writeMicroseconds') { o.ang = lim((a[0] - 544) / (2400 - 544) * 180); return 0; }
      if (a[0] < 0 || a[0] > 180) this.warn(`O servo só roda de 0 a 180 graus e pediste ${a[0]}.`); o.ang = lim(a[0]); return 0;
    }
    this.t += m === 'print' ? 300 : m === 'clear' || m === 'home' ? 2000 : m === 'init' || m === 'begin' ? 5000 : 120; const L = o;
    if (m === 'init' || m === 'begin') { L.ini = true; L.l = L.l.map(() => ' '.repeat(L.cols)); L.x = L.y = 0; L.n++; return 0; }
    if (m === 'backlight' || m === 'noBacklight') { L.luz = m === 'backlight'; L.n++; return 0; }
    if (m === 'display' || m === 'noDisplay') { L.on = m === 'display'; L.n++; return 0; }
    if (!L.ini) this.warn('Falta lcd.init(); no setup() antes de usar o LCD.');
    if (m === 'clear') { L.l = L.l.map(() => ' '.repeat(L.cols)); L.x = L.y = 0; L.n++; return 0; }
    if (m === 'home') { L.x = L.y = 0; return 0; }
    if (m === 'setCursor') { if (a[0] < 0 || a[0] >= L.cols || a[1] < 0 || a[1] >= L.rows) this.warn(`lcd.setCursor(${a[0]}, ${a[1]}): o LCD tem ${L.cols} colunas (0 a ${L.cols - 1}) e ${L.rows} linhas (0 a ${L.rows - 1}).`); L.x = a[0]; L.y = a[1]; return 0; }
    if (m === 'print') {
      const s = fmt(a); this.t += s.length * 90;
      for (const ch of s) { if (L.y >= 0 && L.y < L.rows && L.x >= 0 && L.x < L.cols) { const q = L.l[L.y]; L.l[L.y] = q.slice(0, L.x) + ch + q.slice(L.x + 1); } L.x++; }
      if (L.x > L.cols && s.length) this.warn(`O texto passou do fim da linha do LCD (${L.cols} colunas) e o que sobra não aparece.`); L.n++; return 0;
    }
    return 0;
  }
  servo(p) { const o = this.objs.find(x => x.k === 'servo' && x.pin === p); return o ? o.ang : null; }
  get lcd() { const o = this.objs.find(x => x.k === 'lcd'); return o && o.ini && (o.addr === 0x27 || o.addr === 0x3f) ? o : null; }
  chk(p, n) { if (p < 0 || p > 19) throw new Parou(`${n}: o pino ${p} não existe no Arduino Uno (0 a 13 e A0 a A5).`); return p; }
  builtin(c, st, until) {
    const a = st.splice(st.length - c.b, c.b); this.t += c.cost; let r = 0;
    switch (c.a) {
      case 'pinMode': this.chk(a[0], 'pinMode'); this.mode[a[0]] = a[1] === 1 ? 1 : a[1] === 2 ? 2 : 0; break;
      case 'digitalWrite': { const p = this.chk(a[0], 'digitalWrite'); if (this.mode[p] !== 1) this.warn(`O pino ${nomePino(p)} não está configurado como saída. Falta pinMode(${nomePino(p)}, OUTPUT) no setup().`); if (a[1] && !this.pin[p]) this.subida[p] = this.t; else if (!a[1] && this.pin[p]) this.pulsos[p] = { ini: this.subida[p] ?? this.t, fim: this.t }; if ((p === 18 || p === 19) && this.objs.some(o => o.k === 'lcd')) this.warn('A4 e A5 são o SDA e o SCL do LCD (I2C). Não os uses para outra coisa.'); if (a[1] && !this.pin[p]) { this.quem[p] = this.chamada(); if (p === 4 || p === 7) this.ultimoVerde = this.quem[p]; } this.pin[p] = a[1] ? 1 : 0; this.pwm[p] = null; break; }
      case 'digitalRead': r = this.level(this.chk(a[0], 'digitalRead')); break;
      case 'analogRead': { let p = a[0]; if (p < 6) p += 14; this.chk(p, 'analogRead'); if (p < 14) throw new Parou(`analogRead: ${a[0]} não é uma entrada analógica. Usa A0 a A5.`); const v = this.io.analog(p); if (v === null) { this.warn(`analogRead(${nomePino(p)}): não há nada ligado a esse pino.`); r = Math.floor(this.rnd() * 1023); } else r = Math.max(0, Math.min(1023, Math.round(v + (this.rnd() - 0.5) * 6))); break; }
      case 'analogWrite': { const p = this.chk(a[0], 'analogWrite'); if (!PWM.has(p)) this.warn(`O pino ${p} não tem PWM. No Uno, analogWrite funciona nos pinos 3, 5, 6, 9, 10 e 11.`); const v = Math.max(0, Math.min(255, a[1])); this.mode[p] = 1; this.pwm[p] = v; this.pin[p] = v > 127 ? 1 : 0; break; }
      case 'delay': st.push(0); this.wake = this.t + (a[0] >>> 0) * 1000; this.slept = this.wake; if (this.wake > until) { this.t = until; return true; } this.t = this.wake; return false;
      case 'delayMicroseconds': this.t += Math.max(0, a[0]); break;
      case 'millis': r = Math.floor(this.t / 1000) >>> 0; break;
      case 'micros': r = (Math.floor(this.t / 4) * 4) >>> 0; break;
      case 'tone': this.tone = { pin: this.chk(a[0], 'tone'), f: a[1], end: a.length > 2 && a[2] > 0 ? this.t + a[2] * 1000 : Infinity }; break;
      case 'noTone': if (this.tone?.pin === a[0]) this.tone = null; break;
      case 'random': { const lo = a.length > 1 ? a[0] : 0, hi = a.length > 1 ? a[1] : a[0]; r = hi > lo ? lo + Math.floor(this.rnd() * (hi - lo)) : lo; break; }
      case 'randomSeed': this.seed = (a[0] | 0) || 1; break;
      case 'map': if (a[2] === a[1]) throw new Parou('map(): os dois limites de entrada são iguais.'); r = Math.trunc((a[0] - a[1]) * (a[4] - a[3]) / (a[2] - a[1])) + a[3]; break;
      case 'constrain': r = Math.min(Math.max(a[0], a[1]), a[2]); break;
      case 'min': r = Math.min(a[0], a[1]); break; case 'max': r = Math.max(a[0], a[1]); break; case 'abs': r = Math.abs(a[0]); break;
      case 'sq': r = a[0] * a[0]; break; case 'pow': r = Math.pow(a[0], a[1]); break; case 'sqrt': r = Math.sqrt(a[0]); break; case 'round': r = Math.round(a[0]); break;
      case 'bitRead': r = (a[0] >> a[1]) & 1; break;
      case 'pulseIn': {
        const p = this.chk(a[0], 'pulseIn'), lim = a.length > 2 ? a[2] >>> 0 : 1000000; if (this.mode[p] === 1) this.warn(`pulseIn(${nomePino(p)}): o pino está como OUTPUT. O pino que recebe o impulso tem de ser INPUT.`);
        const q = this.io.pulse ? this.io.pulse(p, a[1] ? 1 : 0, this) : null;
        if (!q) { this.warn(`pulseIn(${nomePino(p)}): não há nada ligado a esse pino que mande impulsos. O programa fica parado ${lim >= 1000000 ? '1 segundo' : lim + ' µs'} à espera.`); this.t += lim; break; }
        if (q.aviso) this.warn(q.aviso);
        if (q.espera + q.dur > lim) { this.t += lim; break; } this.t += q.espera + q.dur; r = Math.round(q.dur); break;
      }
    }
    st.push(r); return false;
  }
  serial(c, st) {
    const a = st.splice(st.length - c.b, c.b); let r = 0; this.t += 20;
    if (c.a === 'begin') this.baud = a[0];
    else if (c.a.startsWith('print')) {
      if (!this.baud) this.warn('Falta Serial.begin(9600); no setup() para o monitor série funcionar.');
      else { let s = fmt(a); if (c.a === 'println') s += '\n'; this.io.serial?.(s, this.t); }
    } else if (c.a === 'available') r = this.inbuf.length;
    else if (c.a === 'read') { r = this.inbuf ? this.inbuf.charCodeAt(0) & 255 : -1; this.inbuf = this.inbuf.slice(1); } else if (c.a === 'parseInt') { const m = /-?\d+/.exec(this.inbuf); r = m ? Number(m[0]) : 0; this.inbuf = m ? this.inbuf.slice(m.index + m[0].length) : ''; }
    st.push(r);
  }
  high(p) { return this.mode[p] === 1 && this.pin[p] === 1; }
  lamp(p) { return this.mode[p] !== 1 ? 0 : this.pwm[p] !== null ? this.pwm[p] / 255 : this.pin[p]; }
  buzz() { const b = this.tone; if (b && b.pin === 11) { if (b.end <= this.t) this.tone = null; else return b.f; } return this.mode[11] === 1 && this.pin[11] ? 1000 : 0; }
}
function fmt(a) { const v = a[0]; return v === undefined ? '' : v?.f !== undefined ? v.f.toFixed(a[1] ?? 2) : a.length > 1 && typeof v === 'number' ? (v >>> 0).toString(a[1]).toUpperCase() : String(v); }
export const nomePino = p => (p >= 14 ? 'A' + (p - 14) : String(p));
function dist(a, b) {
  let d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const q = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } }
  return d[b.length];
}
