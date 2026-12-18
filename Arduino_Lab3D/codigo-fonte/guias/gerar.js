// Gera Guia_Aluno.pdf e Guia_Professor.pdf a partir dos dados do próprio simulador.
// Uso: node guias/gerar.js   (precisa do Playwright e do Chrome)
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/node-tools/node_modules/playwright');
const ROOT = path.join(__dirname, '..', '..'), SIM = 'file://' + path.join(ROOT, 'index.html');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* Paleta dos capítulos */
const COL = { teal: '#008184', blue: '#2563eb', orange: '#ea580c', purple: '#7c3aed', pink: '#db2777', cyan: '#0891b2', red: '#e11d48', green: '#059669', amber: '#d97706', navy: '#0b3a4a' };

const CSS = `
@page{size:A4;margin:16mm 14mm 17mm;
  @bottom-left{content:"Laboratório Arduino 3D  ·  __FOOT__";font:600 7.5pt Inter,Arial,sans-serif;color:#8a979c}
  @bottom-right{content:counter(page);font:800 10pt Inter,Arial,sans-serif;color:#008184}}
@page full{margin:0;@bottom-left{content:none}@bottom-right{content:none}}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:10pt/1.5 Inter,"Segoe UI",Arial,sans-serif;color:#26343a;margin:0;--c:#008184}
p{margin:0 0 2.2mm}
ul,ol{margin:0 0 2.5mm;padding-left:5.5mm}li{margin-bottom:.8mm}
h2{font-size:14pt;line-height:1.2;font-weight:800;color:#14252b;margin:7mm 0 2.6mm;padding-left:3mm;border-left:1.8mm solid var(--c);break-after:avoid}
h3{font-size:10.6pt;font-weight:800;color:var(--c);margin:4mm 0 1.6mm;break-after:avoid;text-transform:uppercase;letter-spacing:.25mm}
code{font-family:"JetBrains Mono",Consolas,"DejaVu Sans Mono",monospace;font-size:.88em;background:color-mix(in srgb,var(--c) 10%,white);color:#14252b;border-radius:.8mm;padding:.1mm 1mm}
.small{font-size:8.4pt;color:#5d6d71}

/* Tabelas */
table{width:100%;border-collapse:separate;border-spacing:0;margin:1.5mm 0 4mm;font-size:9pt;border:.3mm solid color-mix(in srgb,var(--c) 30%,white);border-radius:2.2mm;overflow:hidden}
th,td{padding:1.4mm 2.2mm;text-align:left;vertical-align:top;border-bottom:.2mm solid color-mix(in srgb,var(--c) 16%,white)}
tr:last-child>*{border-bottom:0}
thead th{background:var(--c);color:#fff;font-weight:700;font-size:8.4pt;text-transform:uppercase;letter-spacing:.2mm}
tbody th{background:color-mix(in srgb,var(--c) 9%,white);color:#14252b;font-weight:700;width:32%}
tr:nth-child(even) td{background:#fafcfc}
tr{break-inside:avoid}

/* Código */
.code{margin:1.5mm 0 4mm;border-radius:2.2mm;overflow:hidden;border:.3mm solid #cfdcdc}
.code .bar{background:#14252b;color:#cfe6e6;font:600 7.6pt "JetBrains Mono",monospace;padding:1.3mm 3mm;display:flex;align-items:center;gap:1.4mm;break-after:avoid}
.code .bar i{width:2.2mm;height:2.2mm;border-radius:50%;background:#ff5f57;display:inline-block}.code .bar i+i{background:#febc2e}.code .bar i+i+i{background:#28c840;margin-right:2mm}
.code .bar b{margin-left:auto;color:#7fd6d8;font-weight:600}
pre{font:8.2pt/1.45 "JetBrains Mono",Consolas,"DejaVu Sans Mono",monospace;background:#f5f9f9;padding:2.6mm 3.2mm;margin:0;white-space:pre-wrap}
.cm{color:#7f8c8d;font-style:italic}.st{color:#005c5f}.pp{color:#5e7500}.kw{color:#00979c;font-weight:600}.cn{color:#00979c}.fn{color:#d35400;font-weight:600}

/* Capa */
.cover{page:full;position:relative;width:210mm;height:296.8mm;overflow:hidden;color:#fff;break-after:page}
.cover .tr{position:absolute;inset:0;width:100%;height:100%}
.cover .blob{position:absolute;border-radius:50%}
.cover .in{position:absolute;inset:0;padding:20mm 18mm 12mm;display:flex;flex-direction:column}
.cover .pill{align-self:flex-start;background:#ffc93c;color:#14252b;font-weight:900;font-size:11pt;letter-spacing:.9mm;text-transform:uppercase;border-radius:10mm;padding:1.8mm 6mm}
.cover .t{font-size:58pt;line-height:.98;font-weight:900;letter-spacing:-.6mm;margin:7mm 0 4mm}
.cover .t em{font-style:normal;color:#ffc93c}
.cover .s{font-size:14pt;line-height:1.35;max-width:128mm;font-weight:500;opacity:.96}
.cover .chips{display:flex;gap:2mm;margin-top:5mm;flex-wrap:wrap}
.cover .chips span{border:.4mm solid rgba(255,255,255,.7);border-radius:8mm;padding:.8mm 3.6mm;font-weight:700;font-size:9.5pt}
.cover .hero{position:relative;flex:1;min-height:0;margin:0 -14mm}
.cover .hero .disc{position:absolute;left:50%;top:50%;width:168mm;height:168mm;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.3),rgba(255,255,255,.06) 68%,transparent 70%)}
.cover .hero img{position:absolute;left:50%;top:50%;width:204mm;transform:translate(-50%,-50%);filter:drop-shadow(0 6mm 7mm rgba(0,0,0,.35))}
.cover .nums{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm}
.cover .nums div{background:#fff;border-radius:3mm;padding:2.5mm 3mm;color:#14252b;font-size:8.6pt;font-weight:700;line-height:1.2;border-bottom:1.4mm solid var(--k)}
.cover .nums b{display:block;font-size:22pt;font-weight:900;color:var(--k);line-height:1}
.cover .id{margin-top:4mm;background:rgba(255,255,255,.14);border:.3mm solid rgba(255,255,255,.5);border-radius:3mm;padding:3mm 4mm;display:flex;gap:6mm;font-weight:700;font-size:9.5pt}
.cover .id span{flex:1;border-bottom:.3mm solid rgba(255,255,255,.8);padding-bottom:4mm}.cover .id span.n{flex:2.4}
.cover .f{margin-top:3.5mm;font-size:7pt;line-height:1.35;opacity:.8}

/* Abertura de capítulo */
.ch{break-before:page}
.ban{position:relative;overflow:hidden;margin:0 0 5mm;border-radius:4mm;padding:8mm 9mm 7mm 38mm;min-height:40mm;color:#fff;background:linear-gradient(120deg,var(--c),color-mix(in srgb,var(--c) 62%,#0b1220));break-inside:avoid}
.ban .tr{position:absolute;inset:0;width:100%;height:100%}
.ban .bn{position:absolute;left:7mm;top:50%;transform:translateY(-50%);width:25mm;height:25mm;border-radius:50%;background:#fff;color:var(--c);font-size:34pt;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2mm rgba(255,255,255,.25)}
.ban .bk{font-size:8.5pt;font-weight:800;letter-spacing:.8mm;text-transform:uppercase;opacity:.85;position:relative}
.ban h1{font-size:25pt;line-height:1.08;font-weight:900;margin:.6mm 0 1.6mm;position:relative}
.ban p{margin:0;font-size:10.4pt;line-height:1.4;max-width:128mm;position:relative;opacity:.97}
.goals{display:flex;gap:4mm;align-items:flex-start;background:color-mix(in srgb,var(--c) 8%,white);border-radius:3mm;padding:3mm 4mm;margin-bottom:4mm;break-inside:avoid}
.goals .ic{font-size:17pt;line-height:1}
.goals b{display:block;color:var(--c);text-transform:uppercase;font-size:8.6pt;letter-spacing:.3mm;margin-bottom:.8mm}
.goals ul{margin:0;columns:2;column-gap:7mm;font-size:9.2pt}

/* Caixas */
.call{display:flex;gap:3mm;border-radius:2.6mm;padding:2.6mm 3.6mm;margin:2mm 0 4mm;break-inside:avoid;background:color-mix(in srgb,var(--k) 9%,white);border:.3mm solid color-mix(in srgb,var(--k) 35%,white);border-left:1.8mm solid var(--k)}
.call .ic{font-size:15pt;line-height:1.1}
.call .tt{font-weight:800;color:color-mix(in srgb,var(--k) 80%,black);text-transform:uppercase;font-size:8.4pt;letter-spacing:.3mm;display:block;margin-bottom:.4mm}
.call p:last-child,.call ol:last-child,.call ul:last-child{margin-bottom:0}

/* Imagens */
.shot{position:relative;border-radius:3mm;overflow:hidden;margin:1.5mm 0 3.5mm;background:radial-gradient(circle at 50% 42%,#fff,color-mix(in srgb,var(--c) 13%,white));border:.3mm solid color-mix(in srgb,var(--c) 25%,white);break-inside:avoid}
.shot img{display:block;width:100%}
.shot .hs{position:absolute;width:5mm;height:5mm;margin:-2.5mm 0 0 -2.5mm;border-radius:50%;background:#ff7a1a;color:#fff;font:800 7.6pt Inter,sans-serif;display:flex;align-items:center;justify-content:center;border:.45mm solid #fff;box-shadow:0 .4mm 1.2mm rgba(0,0,0,.45)}
.shot .cap{position:absolute;left:3mm;bottom:2.4mm;font-size:7.6pt;font-weight:700;color:#4a5b61;background:rgba(255,255,255,.85);border-radius:4mm;padding:.5mm 2.6mm}
.fig{border-radius:2.6mm;border:.3mm solid #d5e0e0;background:#fff;padding:2mm;margin:1.5mm 0 3.5mm;break-inside:avoid}
.fig img,.fig svg{display:block;width:100%}
.fig .fc{font-size:8.2pt;color:#5d6d71;margin-top:1.2mm;text-align:center}

/* Grelhas e cartões */
.two{display:grid;grid-template-columns:1fr 1fr;gap:5mm;align-items:start}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin:1.5mm 0 4mm}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin:1.5mm 0 4mm}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:2.6mm;margin:1.5mm 0 4mm}
.g2 .call{margin:0}
.card{border-radius:2.6mm;border:.3mm solid color-mix(in srgb,var(--k,var(--c)) 30%,white);background:#fff;padding:2.6mm 3.2mm;break-inside:avoid;font-size:9pt;border-top:1.4mm solid var(--k,var(--c))}
.card b.h{display:block;font-size:10pt;color:#14252b;margin-bottom:.6mm}
.card .em{font-size:15pt;line-height:1;float:right;margin-left:2mm}
.stat{border-radius:2.6mm;background:color-mix(in srgb,var(--c) 9%,white);padding:2.2mm 3mm;break-inside:avoid}
.stat span{display:block;font-size:7.4pt;font-weight:700;text-transform:uppercase;letter-spacing:.25mm;color:#5d6d71}
.stat b{display:block;font-size:11.5pt;font-weight:900;color:var(--c);line-height:1.2}
.toc{display:grid;grid-template-columns:1fr 1fr;gap:3.2mm;margin:3mm 0 5mm}
.toc div{position:relative;border-radius:3mm;padding:3.2mm 4mm 3.2mm 19mm;color:#fff;background:linear-gradient(120deg,var(--k),color-mix(in srgb,var(--k) 65%,#0b1220));min-height:21mm;break-inside:avoid}
.toc i{position:absolute;left:4mm;top:50%;transform:translateY(-50%);width:11.5mm;height:11.5mm;border-radius:50%;background:#fff;color:var(--k);font:900 15pt Inter,sans-serif;display:flex;align-items:center;justify-content:center}
.toc b{display:block;font-size:11.5pt;font-weight:800;line-height:1.2}.toc span{font-size:8.4pt;line-height:1.3;display:block;opacity:.95}
.big{font-size:23pt;font-weight:900;line-height:1.1;color:#14252b;margin:0 0 2mm}.big em{font-style:normal;color:var(--c)}
.chip{display:inline-block;border-radius:1.2mm;padding:0 1.6mm;font:700 8pt "JetBrains Mono",monospace;color:#fff;background:var(--k);margin:.3mm .4mm .3mm 0;line-height:1.55}
.dot{display:inline-block;width:2.6mm;height:2.6mm;border-radius:50%;background:var(--k);margin-right:1.2mm;vertical-align:-.2mm;border:.2mm solid rgba(0,0,0,.25)}
.num{display:inline-flex;width:4.6mm;height:4.6mm;border-radius:50%;background:#ff7a1a;color:#fff;font-weight:800;font-size:7.6pt;align-items:center;justify-content:center;margin-right:1.6mm;flex:none}
.parts{columns:2;column-gap:5mm;font-size:8.8pt;margin:1.5mm 0 4mm}
.parts div{break-inside:avoid;display:flex;margin-bottom:1.6mm;line-height:1.35}
.bh{display:flex;align-items:center;gap:3mm;margin:0 0 2mm;break-after:avoid}
.bh h2{margin:0;font-size:19pt;border:0;padding:0}
.bh span{border-radius:6mm;background:var(--c);color:#fff;font-weight:800;font-size:8.4pt;padding:.6mm 3mm;letter-spacing:.2mm}
.bh span.o{background:#ff7a1a}

/* Fichas */
.ficha{break-before:page}.ficha pre{font-size:7.6pt}.ficha pre.c2{columns:2;column-gap:5mm;column-rule:.2mm solid #cfdcdc;font-size:6.9pt}.ficha p{margin-bottom:1.6mm}.ficha table{font-size:8.5pt;margin-bottom:2.5mm}.ficha td,.ficha th{padding:.9mm 2mm}
.fh{display:flex;align-items:center;gap:4mm;border-radius:3.2mm;padding:3.2mm 4.5mm;color:#fff;background:linear-gradient(120deg,var(--c),color-mix(in srgb,var(--c) 60%,#3b0764));margin-bottom:3.2mm}
.fh .fn{width:15mm;height:15mm;border-radius:3mm;background:#fff;color:var(--c);font-size:21pt;font-weight:900;display:flex;align-items:center;justify-content:center;flex:none}
.fh .fk{font-size:7.8pt;font-weight:800;text-transform:uppercase;letter-spacing:.45mm;opacity:.9}
.fh h2{color:#fff;border:0;padding:0;margin:0;font-size:16.5pt}
.fh .fm{margin-left:auto;text-align:right;font-size:8.2pt;font-weight:700;line-height:1.5;white-space:nowrap}
.q{break-inside:avoid;margin-bottom:2.2mm;font-size:9.3pt}
.q b{color:var(--c)}
.lines{border-bottom:.2mm dashed #9aa9ab;height:6.2mm}
.done{display:flex;gap:6mm;align-items:center;border-radius:2.6mm;border:.3mm dashed color-mix(in srgb,var(--c) 55%,white);padding:2mm 3.5mm;font-size:8.6pt;font-weight:700;color:#4a5b61;break-inside:avoid}
.done i{display:inline-block;width:3.4mm;height:3.4mm;border:.35mm solid var(--c);border-radius:.8mm;margin-right:1.4mm;vertical-align:-.6mm}
.done span:last-child{margin-left:auto}
.ans{background:color-mix(in srgb,var(--c) 8%,white);border-left:1mm solid var(--c);border-radius:1.2mm;padding:1.2mm 2.4mm;margin:.8mm 0 0;color:#14252b}
.qa{break-inside:avoid;margin-bottom:2.6mm;font-size:9.3pt}
.ses{display:flex;gap:3.5mm;break-inside:avoid;margin-bottom:3mm}
.ses .sn{flex:none;width:12mm;height:12mm;border-radius:50%;background:var(--k);color:#fff;font-weight:900;font-size:15pt;display:flex;align-items:center;justify-content:center}
.ses .sb{flex:1;border-radius:2.6mm;border:.3mm solid color-mix(in srgb,var(--k) 35%,white);border-left:1.6mm solid var(--k);padding:2.2mm 3.4mm;font-size:9pt}
.ses .sb b.h{font-size:11pt;display:block;color:#14252b}
.ses .sb .m{display:grid;grid-template-columns:23mm 1fr;gap:.4mm 2mm;margin-top:1mm}
.ses .sb .m span{font-size:7.4pt;font-weight:800;text-transform:uppercase;color:var(--k);letter-spacing:.2mm;padding-top:.5mm}
.pass{display:grid;grid-template-columns:repeat(5,1fr);gap:2.6mm;margin:2mm 0 5mm}
.pass div{border:.4mm dashed var(--k);border-radius:3mm;text-align:center;padding:2.4mm 1mm;font-size:7.6pt;font-weight:700;line-height:1.25;break-inside:avoid;min-height:22mm}
.pass div b{display:block;font-size:16pt;line-height:1.15}
`;

/* Padrão de pistas de circuito para fundos */
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const traces = (seed, w, h, n, op) => {
  const r = rnd(seed); let o = '', pads = '';
  for (let i = 0; i < n; i++) {
    let x = r() * w, y = r() * h, d = 'M' + x.toFixed(1) + ' ' + y.toFixed(1);
    pads += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6"/>`;
    for (let k = 0; k < 4; k++) { const len = 18 + r() * 70, a = Math.floor(r() * 8) * Math.PI / 4; x += Math.cos(a) * len; y += Math.sin(a) * len; d += 'L' + x.toFixed(1) + ' ' + y.toFixed(1); }
    o += `<path d="${d}"/>`; pads += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4"/>`;
  }
  return `<svg class="tr" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#fff" stroke-opacity="${op}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${o}</g><g fill="#fff" fill-opacity="${op * 1.5}">${pads}</g></svg>`;
};

/* Peças de página */
const T = (rows, head) => '<table>' + (head ? '<thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead>' : '') + '<tbody>' + rows.map(r => '<tr>' + r.map((c, j) => (j === 0 && !head ? '<th>' : '<td>') + c + (j === 0 && !head ? '</th>' : '</td>')).join('') + '</tr>').join('') + '</tbody></table>';
const CALLS = { tip: ['💡', 'Sabias que', '#d97706'], warn: ['⚠️', 'Atenção', '#e11d48'], lab: ['🧪', 'Experimenta no simulador', '#008184'], key: ['🔑', 'Ideia-chave', '#7c3aed'], prof: ['🎓', 'Sugestão', '#2563eb'], ok: ['✅', 'Lista de verificação', '#059669'] };
const call = (k, html, title) => `<div class="call" style="--k:${CALLS[k][2]}"><div class="ic">${CALLS[k][0]}</div><div><span class="tt">${title || CALLS[k][1]}</span>${html}</div></div>`;
const code = (html, name) => `<div class="code"><div class="bar"><i></i><i></i><i></i>${name || 'sketch.ino'}<b>C/C++</b></div><pre>${html}</pre></div>`;
let seed = 11;
const chap = (n, title, lead, col, goals, label) => `<section class="ch" style="--c:${col}"><div class="ban">${traces(seed += 7, 600, 150, 16, 0.17)}<div class="bn">${n}</div><div class="bk">${label || 'Capítulo'} ${n}</div><h1>${title}</h1><p>${lead}</p></div>` + (goals ? `<div class="goals"><div class="ic">🎯</div><div><b>Neste capítulo vais</b><ul>${goals.map(g => '<li>' + g + '</li>').join('')}</ul></div></div>` : '');
const END = '</section>';

/* Infografias em SVG */
const F = 'font-family="Inter,Arial,sans-serif"';
const SVG_LEVELS = `<svg viewBox="0 0 540 92" ${F}><rect x="14" y="24" width="170" height="34" rx="7" fill="#3b82f6"/><rect x="305" y="24" width="221" height="34" rx="7" fill="#f97316"/><rect x="167.6" y="24" width="153.6" height="34" fill="#cbd5e1"/>
<text x="90" y="46" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">LOW (0)</text><text x="244" y="46" text-anchor="middle" fill="#475569" font-weight="700" font-size="11.5">zona indefinida</text><text x="424" y="46" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">HIGH (1)</text>
<g fill="#26343a" font-size="11" font-weight="700" text-anchor="middle"><text x="16" y="76">0 V</text><text x="167.6" y="76">1,5 V</text><text x="321.2" y="76">3 V</text><text x="522" y="76">5 V</text></g>
<g stroke="#26343a" stroke-width="1.4"><path d="M14.7 58v7M167.6 58v7M321.2 58v7M525.3 58v7"/></g><text x="270" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#5d6d71">Como uma entrada digital do UNO (5 V) interpreta a tensão</text></svg>`;
const SVG_FLOW = `<svg viewBox="0 0 540 118" ${F}><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#26343a"/></marker></defs>
<rect x="8" y="34" width="120" height="50" rx="10" fill="#ffc93c"/><text x="68" y="56" text-anchor="middle" font-weight="800" font-size="13" fill="#14252b">Ligar a placa</text><text x="68" y="73" text-anchor="middle" font-size="10.5" fill="#14252b">ou botão RESET</text>
<rect x="176" y="34" width="150" height="50" rx="10" fill="#008184"/><text x="251" y="56" text-anchor="middle" font-weight="800" font-size="14" fill="#fff" font-family="JetBrains Mono,monospace">setup()</text><text x="251" y="73" text-anchor="middle" font-size="10.5" fill="#fff">corre 1 vez: preparar</text>
<rect x="374" y="34" width="158" height="50" rx="10" fill="#db2777"/><text x="453" y="56" text-anchor="middle" font-weight="800" font-size="14" fill="#fff" font-family="JetBrains Mono,monospace">loop()</text><text x="453" y="73" text-anchor="middle" font-size="10.5" fill="#fff">repete para sempre</text>
<g stroke="#26343a" stroke-width="2" fill="none" marker-end="url(#ar)"><path d="M130 59H172"/><path d="M328 59H370"/><path d="M500 86C500 116 406 116 406 88"/></g><text x="453" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="#db2777">ler sensores, decidir, atuar</text></svg>`;
const SVG_SIG = `<svg viewBox="0 0 540 120" ${F}><g font-size="12" font-weight="800"><text x="14" y="16" fill="#3b82f6">DIGITAL</text><text x="194" y="16" fill="#d97706">PWM (~)</text><text x="374" y="16" fill="#16a34a">ANALÓGICO</text></g>
<g fill="#f8fafc" stroke="#d5e0e0"><rect x="10" y="24" width="160" height="70" rx="8"/><rect x="190" y="24" width="160" height="70" rx="8"/><rect x="370" y="24" width="160" height="70" rx="8"/></g>
<g fill="none" stroke-width="2.6" stroke-linejoin="round"><path d="M20 82H50V36H100V82H130V36H160" stroke="#3b82f6"/><path d="M200 82V36H228V82H240V36H268V82H280V36H308V82H320V36H340" stroke="#d97706"/><path d="M380 70C400 20 420 20 440 60S480 96 500 56S516 40 520 38" stroke="#16a34a"/></g>
<g font-size="8.6" fill="#4a5b61" text-anchor="middle"><text x="90" y="110">só 0 V ou 5 V: digitalWrite, digitalRead</text><text x="270" y="110">liga e desliga depressa: analogWrite</text><text x="450" y="110">qualquer valor: analogRead (0 a 1023)</text></g></svg>`;
const SVG_ADC = `<svg viewBox="0 0 540 100" ${F}><defs><linearGradient id="gA" x1="0" x2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#0e7490"/></linearGradient></defs><rect x="20" y="30" width="500" height="22" rx="6" fill="url(#gA)"/>
${[0, 1, 2, 3, 4, 5].map(v => `<path d="M${20 + v * 100} 24V58" stroke="#14252b" stroke-width="1.5"/><text x="${20 + v * 100}" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#14252b">${v} V</text><text x="${20 + v * 100}" y="73" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0e7490" font-family="JetBrains Mono,monospace">${Math.round(v * 1023 / 5)}</text>`).join('')}
<text x="270" y="93" text-anchor="middle" font-size="10.5" fill="#26343a">ADC de 10 bits do UNO: valor = tensão × 1023 ÷ 5 (cada degrau vale cerca de 4,9 mV)</text></svg>`;
const SVG_OHM = `<svg viewBox="0 0 540 96" ${F}><rect x="6" y="6" width="528" height="84" rx="10" fill="#fff7ed" stroke="#fdba74"/><text x="24" y="30" font-size="11" font-weight="800" fill="#c2410c">RESISTÊNCIA PARA UM LED</text>
<text x="24" y="58" font-size="18" font-weight="800" fill="#14252b" font-family="JetBrains Mono,monospace">R = (V pino − V LED) ÷ I</text><text x="24" y="78" font-size="10.5" fill="#4a5b61">Exemplo: LED vermelho (2 V) a 15 mA num pino de 5 V</text>
<rect x="322" y="22" width="200" height="56" rx="8" fill="#ea580c"/><text x="422" y="45" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff" font-family="JetBrains Mono,monospace">(5 − 2) ÷ 0,015 = 200 Ω</text><text x="422" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">usa-se 220 Ω (valor normalizado)</text></svg>`;
const MOUSE = `<div class="g3"><div class="card" style="--k:#008184"><span class="em">🖱️</span><b class="h">Rodar</b>Arrasta com o botão esquerdo para veres a placa de todos os lados.</div><div class="card" style="--k:#ea580c"><span class="em">🔍</span><b class="h">Aproximar</b>Usa a roda do rato para aproximar e afastar a vista.</div><div class="card" style="--k:#7c3aed"><span class="em">✋</span><b class="h">Mover</b>Arrasta com o botão direito (ou Shift + arrastar) para deslocar.</div></div>`;

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: 1440, height: 800 }, deviceScaleFactor: 1 })).newPage();
  await p.goto(SIM); await p.waitForTimeout(1200);
  await p.addStyleTag({ content: '#hint,.vbtns,#tour,#tip{display:none!important}' });

  /* Captura direta do 3D: fundo transparente (PNG) ou cor lisa (JPEG), e posição no ecrã de cada componente */
  const snap = (w, h, bg, hot) => p.evaluate(([w, h, bg, hot]) => {
    V.grid.visible = false; V.marker.visible = false;
    V.renderer.setSize(w, h, false); V.camera.aspect = w / h; V.camera.updateProjectionMatrix();
    const c = V.cur, g = V.goal; c.th = g.th; c.ph = g.ph; c.r = g.r; c.t.copy(g.t); V.place(); V.camera.updateMatrixWorld(true);
    V.renderer.render(V.scene, V.camera);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d');
    if (bg) { x.fillStyle = bg; x.fillRect(0, 0, w, h); } x.drawImage(V.renderer.domElement, 0, 0, w, h);
    const pts = (hot || []).map(id => { const v = V.compTop(id).project(V.camera); return [(v.x + 1) * 50, (1 - v.y) * 50]; });
    return { src: cv.toDataURL(bg ? 'image/jpeg' : 'image/png', 0.88), pts };
  }, [w, h, bg, hot]);
  const elShot = async sel => 'data:image/png;base64,' + (await p.locator(sel).screenshot({ type: 'png' })).toString('base64');

  const IMG = { b: {}, e: {}, pu: {}, d: [] };
  const setBoard = (id, th, ph, k, colors) => p.evaluate(([id, th, ph, k, colors]) => { S.board = id; S.sel = null; S.filter = null; S.colors = colors; renderLeft(); showScene(); renderInfo(); var B = BOARDS[id]; V.view(th, ph, B.L * k, [0, 2, 0]); return B.comps.filter(c => c.name && c.desc).filter((c, i, a) => a.findIndex(x => x.name === c.name) === i).map(c => c.id); }, [id, th, ph, k, colors]);
  await setBoard('uno', -0.55, 0.72, 2.05, false); await p.waitForTimeout(400); IMG.coverA = (await snap(1500, 1050)).src;
  await setBoard('mega', -0.5, 0.74, 1.9, false); await p.waitForTimeout(400); IMG.coverP = (await snap(1500, 1050)).src;
  for (const id of ['uno', 'mega', 'esp32', 'esp8266']) {
    const hot = await setBoard(id, -0.26, 0.46, id === 'mega' ? 1.5 : id === 'uno' ? 1.85 : 1.55, true); await p.waitForTimeout(400);
    IMG.b[id] = await snap(1300, 760, null, hot);
  }
  await p.evaluate(() => { S.colors = false; });
  await p.click('[data-tab=exp]');
  const n = await p.evaluate(() => EXPS.length);
  for (let i = 0; i < n; i++) {
    const id = await p.evaluate(i => { $$('#left .card')[i].click(); V.view(-0.42, 0.68, 186, [4, 2, 20]); return EXPS[i].id; }, i);
    await p.waitForTimeout(500); IMG.e[id] = (await snap(900, 540, '#f3f8f8')).src;
  }
  await p.click('[data-tab=pull]'); await p.waitForTimeout(300);
  for (const k of await p.evaluate(() => Object.keys(PUM))) { await p.evaluate(k => { PU.mode = k; PU.buf = []; puRender(); }, k); await p.waitForTimeout(350); IMG.pu[k] = await elShot('#pusvg'); }
  await p.click('[data-tab=demo]'); await p.waitForTimeout(300);
  const nd = await p.evaluate(() => DEMOS.length);
  for (let i = 0; i < nd; i++) { await p.evaluate(i => { DM.i = i; demoRender(); }, i); await p.waitForTimeout(900); IMG.d.push(await elShot('#democv')); }

  const D = await p.evaluate(() => {
    const st = E => { const s = {}; E.controls.forEach(c => { s[c.id] = c.val; }); return s; };
    return {
      boards: Object.keys(BOARDS).map(id => { const B = BOARDS[id]; return { id, name: B.name, about: B.about, specs: B.specs, pins: B.pins.map(q => ({ l: (q.pwmMark ? '~' : '') + q.label, n: q.name, v: q.volt, c: q.cur, t: q.tags })), comps: B.comps.filter(c => c.name && c.desc).map(c => [c.name, c.desc[0], c.id]) }; }),
      tags: Object.keys(TAGS).map(k => [k, TAGS[k].n, TAGS[k].d, TAGS[k].c]),
      exps: EXPS.map(E => ({ id: E.id, icon: E.icon, title: E.title, sub: E.sub, explain: E.explain, ask: E.ask, code: hl(E.code(st(E))), wires: E.wires.map(w => [endName(E, w.a), endName(E, w.b), w.c]), ctr: E.controls.map(c => c.label) })),
      pum: Object.keys(PUM).map(k => ({ k, n: PUM[k].n, s: PUM[k].s, d: PUM[k].d })),
      prog: PROG.map(P => ({ t: P.t, h: P.h || '', code: P.code ? hl(P.code) : '', extra: P.extra || '', code2: P.code2 ? hl(P.code2) : '', cards: P.cards || null, des: !!P.des, blink: P.blink ? hl(BLINK.map(l => l.c).join('\n')) : '' })),
      des: DESAFIOS.map(d => [d[0], d[1], d[2], hl(d[3])]), guia: GUIA, demos: DEMOS.map(d => [d.t, d.intro]), tour: TOUR.map(t => [t.t, t.d]), cmp: COMPARE
    };
  });
  const TC = {}; D.tags.forEach(t => { TC[t[0]] = t[3]; });
  const G = i => `<h2>${D.guia[i].t}</h2>` + T(D.guia[i].rows.map(r => r.map(esc)), D.guia[i].head);
  const LEGAL = 'Recurso didático para o ensino de C/C++ com Arduino e ESP. Modelos 3D estilizados, criados para este recurso. Dados técnicos baseados na documentação oficial (docs.arduino.cc) e nas fichas técnicas da Espressif. Arduino, ESP32 e ESP8266 são marcas dos respetivos titulares.';
  const cover = (o) => `<div class="cover" style="background:${o.bg}">${traces(o.seed, 794, 1123, 60, 0.13)}
    <div class="blob" style="width:120mm;height:120mm;right:-38mm;top:-40mm;background:${o.b1}"></div><div class="blob" style="width:54mm;height:54mm;right:48mm;top:-22mm;background:${o.b2}"></div>
    <div class="blob" style="width:86mm;height:86mm;left:-34mm;bottom:38mm;background:${o.b3};opacity:.9"></div><div class="blob" style="width:30mm;height:30mm;right:14mm;bottom:86mm;border:2.4mm solid ${o.b2};background:none"></div>
    <div class="in"><div class="pill">${o.k}</div><div class="t">Laboratório<br>Arduino <em>3D</em></div><div class="s">${o.s}</div><div class="chips"><span>UNO</span><span>Mega 2560</span><span>ESP32</span><span>ESP8266</span><span>C/C++</span></div>
    <div class="hero"><div class="disc"></div><img src="${o.img}"></div>
    <div class="nums">${o.nums.map(x => `<div style="--k:${x[2]}"><b>${x[0]}</b>${x[1]}</div>`).join('')}</div>${o.id}<div class="f">${LEGAL}</div></div></div>`;
  const TABS = [['Placas 3D', 'Explorar as placas UNO, Mega, ESP32 e ESP8266. Clicar num pino ou componente mostra o tipo, a tensão, a corrente e um exemplo de código. O UNO tem uma visita guiada.', '🧭', COL.blue], ['Sensores', '13 experiências com as ligações em 3D, controlos para simular o mundo real, medições, Serial Monitor e código.', '🔌', COL.orange], ['Pull-up / Pull-down', 'Esquema interativo com voltímetro e osciloscópio para perceber entradas flutuantes e resistências de pull-up e pull-down.', '🎚️', COL.purple], ['Demonstrações', 'Seis animações: PWM, ADC, porta série, lei de Ohm, divisor de tensão e ultrassons.', '🎬', COL.cyan], ['Programar', '11 temas de C/C++ para Arduino, do primeiro sketch às máquinas de estados, e 10 desafios.', '💻', COL.pink], ['Guia técnico', 'Comparação das placas, limites elétricos, alimentação, tabela de sensores, erros frequentes e glossário.', '📘', COL.green]];
  const tabCards = () => '<div class="g3">' + TABS.map(r => `<div class="card" style="--k:${r[3]}"><span class="em">${r[2]}</span><b class="h">${r[0]}</b>${r[1]}</div>`).join('') + '</div>';
  const chipOf = q => `<span class="chip" style="--k:${TC[q.t[0]] || '#64748b'}">${esc(q.l)}</span>`;
  const pinTable = B => T(B.pins.filter(q => q.t[0] !== 'nc').map(q => [chipOf(q), esc(q.n), esc(q.v), esc(q.c)]), ['Pino', 'Função', 'Tensão', 'Corrente']);
  const byType = B => T(D.tags.filter(t => B.pins.some(q => q.t.includes(t[0])) && t[0] !== 'nc').map(t => [`<span class="dot" style="--k:${t[3]}"></span><b>${t[1]}</b>`, B.pins.filter(q => q.t.includes(t[0])).map(q => q.l).filter((v, i, a) => a.indexOf(v) === i).map(l => `<span class="chip" style="--k:${t[3]}">${esc(l)}</span>`).join('')]), ['Tipo', 'Pinos']);
  const boardShot = (B, cap) => `<div class="shot"><img src="${IMG.b[B.id].src}">${IMG.b[B.id].pts.map((q, i) => `<div class="hs" style="left:${q[0].toFixed(2)}%;top:${q[1].toFixed(2)}%">${i + 1}</div>`).join('')}<div class="cap">${cap}</div></div>`;
  const stars = i => { const l = i < 4 ? 1 : i < 9 ? 2 : 3; return '★'.repeat(l) + '☆'.repeat(3 - l); };
  const LV = { 'Iniciação': COL.green, 'Intermédio': COL.amber, 'Avançado': COL.red };
  const BPILL = { uno: ['5 V', 'Para começar'], mega: ['5 V', 'Muitos pinos'], esp32: ['3,3 V', 'Wi-Fi + Bluetooth'], esp8266: ['3,3 V', 'Wi-Fi económico'] };

  /* ================= Guia do aluno ================= */
  const CH = [
    ['Como usar o simulador', 'Conhece os seis separadores e os controlos da vista 3D.', COL.teal],
    ['As placas', 'UNO, Mega, ESP32 e ESP8266 por dentro: componentes, pinos, tensões e correntes.', COL.blue],
    ['Fichas de experiência', '13 montagens com sensores e atuadores para explorar, medir e responder.', COL.orange],
    ['Pull-up e pull-down', 'Porque é que uma entrada "no ar" dá valores ao acaso, e como se resolve.', COL.purple],
    ['Programar em C/C++', 'Do primeiro sketch às máquinas de estados, com exemplos comentados.', COL.pink],
    ['Demonstrações animadas', 'PWM, ADC, porta série, lei de Ohm, divisor de tensão e ultrassons.', COL.cyan],
    ['Desafios', '10 missões de programação, da iniciação ao nível avançado.', COL.red],
    ['Consulta rápida', 'Regras de ouro, alimentação, sensores, erros frequentes e glossário.', COL.green]
  ];
  let A = cover({ k: 'Guia do aluno', s: 'Explora as placas em 3D, liga sensores, mede tensões e aprende a programar em C/C++, passo a passo.', img: IMG.coverA, seed: 5, bg: 'linear-gradient(158deg,#00b3b8 0%,#008184 38%,#0b3a4a 100%)', b1: '#ffc93c', b2: '#ff7a1a', b3: '#db2777',
    nums: [['4', 'placas em 3D', COL.blue], ['13', 'experiências com sensores', COL.orange], ['11', 'temas de C/C++', COL.pink], ['10', 'desafios', COL.red]],
    id: '<div class="id"><span class="n">Nome</span><span>N.º</span><span>Turma</span><span>Ano letivo</span></div>' });
  A += `<div style="--c:${COL.teal}"><div class="big">O que vais <em>encontrar</em></div><p>Este guia acompanha o simulador <b>Laboratório Arduino 3D</b>. Cada capítulo tem a sua cor: usa-a para encontrares depressa o que procuras.</p><div class="toc">${CH.map((c, i) => `<div style="--k:${c[2]}"><i>${i + 1}</i><b>${c[0]}</b><span>${c[1]}</span></div>`).join('')}</div>
    <h2>Como ler este guia</h2><div class="g2">${call('key', '<p>O essencial de cada assunto, para guardar.</p>')}${call('tip', '<p>Curiosidades e truques usados por quem faz projetos reais.</p>')}${call('lab', '<p>Algo para fazeres no simulador antes de continuar.</p>')}${call('warn', '<p>Erros que podem estragar componentes. Lê sempre.</p>')}</div>
    <h2>Do simulador à bancada</h2><p>O simulador mostra-te o que se passa <b>dentro</b> do circuito: tensões, correntes e sinais que não se veem a olho nu. Quando tiveres material, monta o circuito real <b>com a placa desligada do USB</b>, confirma as ligações com a ficha e só depois liga o cabo.</p></div>`;

  A += chap(1, CH[0][0], 'O simulador é um único ficheiro (index.html) que abre no navegador e funciona sem Internet.', CH[0][2], ['conhecer os seis separadores', 'controlar a vista 3D com o rato', 'saber quando usar a vista 2D leve', 'rever as regras de ouro da eletricidade']);
  A += '<h2>Os seis separadores</h2>' + tabCards() + '<h2>Controlos da vista 3D</h2>' + MOUSE + call('tip', '<p>Os botões <b>Topo</b>, <b>Frente</b> e <b>Repor vista</b> escolhem ângulos prontos. O botão <b>Cores dos pinos</b> pinta cada pino com a cor do seu tipo. Se o computador for lento, usa o botão <b>Vista 2D leve</b>.</p>') + G(0) + END;

  A += chap(2, CH[1][0], 'Um microcontrolador é um pequeno computador num só chip. A placa junta-lhe tudo o que é preciso para o alimentar, programar e ligar a outros componentes.', CH[1][2], ['identificar os blocos de cada placa', 'distinguir os tipos de pinos pela cor', 'respeitar as tensões e correntes máximas', 'escolher a placa certa para cada projeto']);
  A += '<h2>Comparação rápida</h2>' + T(D.cmp.slice(1).map(r => r.map((c, j) => j ? esc(c) : '<b>' + esc(c) + '</b>')), D.cmp[0].map((c, j) => j ? c : 'Característica'));
  A += '<h2>Três tipos de sinal</h2><div class="fig">' + SVG_SIG + '</div>';
  A += '<h2>Tipos de pinos e as suas cores</h2><div class="g2">' + D.tags.filter(t => t[0] !== 'nc').map(t => `<div class="card" style="--k:${t[3]};border-top-width:.3mm;border-left:1.6mm solid ${t[3]};padding:1.6mm 3mm"><b class="h" style="margin:0"><span class="dot" style="--k:${t[3]}"></span>${t[1]}</b>${esc(t[2])}</div>`).join('') + '</div>';
  D.boards.forEach((B, i) => {
    const uniq = B.comps.filter((c, k, a) => a.findIndex(x => x[0] === c[0]) === k), sp = B.specs;
    A += `<div style="break-before:page"><div class="bh"><h2>2.${i + 1} ${B.name}</h2><span>${BPILL[B.id][0]}</span><span class="o">${BPILL[B.id][1]}</span></div><p>${B.about}</p>${boardShot(B, 'Pinos coloridos por tipo. Os números correspondem à lista de componentes.')}`;
    A += '<div class="g4">' + sp.slice(0, 4).map(s => `<div class="stat"><span>${esc(s[0])}</span><b>${esc(s[1])}</b></div>`).join('') + '</div>';
    A += '<h3>Componentes principais</h3><div class="parts">' + uniq.map((c, k) => `<div><span class="num">${k + 1}</span><span><b>${esc(c[0])}.</b> ${esc(c[1])}</span></div>`).join('') + '</div>';
    A += '<h3>Ficha técnica</h3>' + T(sp.slice(4).map(s => [esc(s[0]), esc(s[1])]));
    A += B.id === 'uno' ? '<h3>Todos os pinos do UNO</h3>' + pinTable(B) : '<h3>Pinos por tipo</h3>' + byType(B);
    if (B.id === 'uno') A += call('warn', '<p>Cada pino do UNO fornece no máximo <b>20 mA</b>. Um LED precisa sempre de uma resistência em série, e motores ou relés nunca se ligam diretamente a um pino.</p>');
    if (B.id === 'mega') A += call('tip', '<p>O Mega programa-se exatamente como o UNO. Tem quatro portas série (<code>Serial</code> a <code>Serial3</code>): podes falar com o computador e com um módulo ao mesmo tempo.</p>');
    if (B.id === 'esp32') A += call('warn', '<p>Os pinos trabalham a <b>3,3 V e não toleram 5 V</b>. Os GPIO 34, 35, VP (36) e VN (39) só funcionam como entrada. As entradas analógicas do ADC2 (GPIO 2, 4, 12 a 15, 25 a 27) não funcionam com o Wi-Fi ligado. Os GPIO 2, 5, 12 e 15 influenciam o arranque: evita-os para botões.</p>', 'Atenção no ESP32');
    if (B.id === 'esp8266') A += call('warn', '<p>Os números impressos (D0 a D8) <b>não são</b> os números dos GPIO. Só existe uma entrada analógica (A0). D3, D4 e D8 influenciam o arranque. Cada pino fornece no máximo 12 mA.</p>', 'Atenção no ESP8266');
    A += '</div>';
  });
  A += END;

  A += chap(3, CH[2][0], 'Cada ficha corresponde a uma experiência do separador <b>Sensores</b>. Abre-a no simulador, segue os fios em 3D, mexe nos controlos e responde às perguntas.', CH[2][2], ['ligar sensores e atuadores ao UNO', 'medir tensões e correntes', 'ler e alterar código de exemplo', 'prever o que acontece antes de testar']);
  A += '<div class="g3">' + D.exps.map((E, i) => `<div class="card" style="padding:2mm 3mm"><span class="em">${E.icon}</span><b class="h">${i + 1}. ${esc(E.title)}</b><span class="small">${esc(E.sub)}<br>Nível ${stars(i)}</span></div>`).join('') + '</div>';
  A += call('ok', '<ol><li>Abre a experiência no simulador e roda a vista para seguires cada fio.</li><li>Lê "Como funciona" e mexe nos controlos.</li><li>Responde às perguntas com as tuas palavras.</li><li>Se tiveres material, monta o circuito real com a placa desligada.</li></ol>', 'Como trabalhar em cada ficha');
  D.exps.forEach((E, i) => {
    A += `<div class="ficha"><div class="fh"><div class="fn">${String(i + 1).padStart(2, '0')}</div><div><div class="fk">Ficha de experiência · ${esc(E.sub)}</div><h2>${E.icon} ${esc(E.title)}</h2></div><div class="fm">Nível ${stars(i)}<br>⏱ 20 a 30 min</div></div>
    <div class="two"><div><div class="shot"><img src="${IMG.e[E.id]}"></div><h3>🔌 Ligações</h3>${T(E.wires.map(w => [`<span class="dot" style="--k:${w[2] || '#888'}"></span>` + esc(w[0]), esc(w[1])]), ['De', 'Para'])}${call('lab', '<p>' + E.ctr.map(esc).join('; ') + '.</p>')}</div>
    <div><h3>⚙️ Como funciona</h3>${E.explain.map(x => '<p>' + esc(x) + '</p>').join('')}<h3>✍️ Explora e responde</h3>${E.ask.map((q, k) => `<div class="q"><b>${k + 1}.</b> ${esc(q[0])}<div class="lines"></div><div class="lines"></div></div>`).join('')}</div></div>
    <div class="done"><span><i></i>Explorei no simulador</span><span><i></i>Respondi às perguntas</span><span><i></i>Montei o circuito real</span><span>Data: ____ / ____ / ________</span></div><h3>💻 Código</h3>${code(E.code).replace('<pre>', E.code.split('\n').length > 24 ? '<pre class="c2">' : '<pre>')}</div>`;
  });
  A += END;

  A += chap(4, CH[3][0], 'Uma entrada digital tem de estar sempre ligada a um nível definido: 0 V ou 5 V. Se ficar "no ar", lê valores ao acaso.', CH[3][2], ['explicar o que é uma entrada flutuante', 'ligar um botão com pull-down e com pull-up', 'usar a resistência interna INPUT_PULLUP', 'perceber porque a lógica fica invertida']);
  A += '<div class="fig">' + SVG_LEVELS + '</div>';
  D.pum.forEach(m => { A += `<div style="break-inside:avoid"><h2>${esc(m.n)} <span class="small">· ${esc(m.s)}</span></h2><div class="two"><div class="fig" style="margin-top:0"><img src="${IMG.pu[m.k]}"><div class="fc">Botão solto, tal como aparece no simulador</div></div><div>${m.d.map(x => '<p>' + esc(x) + '</p>').join('')}</div></div></div>`; });
  A += '<h2>Resumo</h2>' + T([['Sem resistência', 'ao acaso (flutuante)', '5 V · HIGH'], ['Pull-down (10 kΩ a GND)', '0 V · LOW', '5 V · HIGH'], ['Pull-up (10 kΩ a 5 V)', '5 V · HIGH', '0 V · LOW'], ['INPUT_PULLUP (interna)', '5 V · HIGH', '0 V · LOW']], ['Montagem', 'Botão solto', 'Botão premido']) + call('key', '<p>Com pull-up, o botão premido lê <b>LOW</b>. No código escreve-se <code>if (digitalRead(2) == LOW)</code> para saber se o botão está premido.</p>') + call('lab', '<p>No separador <b>Pull-up / Pull-down</b>, escolhe "Sem resistência" e observa o osciloscópio. Depois muda para "Pull-down" e varia a resistência: o que acontece à corrente?</p>') + END;

  A += chap(5, CH[4][0], 'Um programa Arduino chama-se sketch e escreve-se em C/C++. Tem sempre duas funções: uma prepara, a outra repete.', CH[4][2], ['estruturar um sketch com setup() e loop()', 'usar variáveis, decisões, ciclos e funções', 'usar bibliotecas e o Serial Monitor', 'programar sem delay() com millis()']);
  A += '<div class="fig">' + SVG_FLOW + '<div class="fc">O ciclo de vida de um sketch. A palavra <b>void</b> significa que a função não devolve nenhum valor.</div></div>';
  D.prog.forEach((P, i) => {
    if (P.des) return;
    A += `<h2>5.${i + 1} ${esc(P.t)}</h2>${P.h}` + (P.blink ? code(P.blink, 'Blink.ino') : '') + (P.cards ? T(P.cards.map(c => ['<code>' + esc(c[0]) + '</code>', esc(c[1])])) : '') + (P.code ? code(P.code) : '') + P.extra + (P.code2 ? code(P.code2) : '');
  });
  A += END;

  A += chap(6, CH[5][0], 'No separador <b>Demonstrações</b> encontras seis animações para perceber conceitos que não se veem a olho nu.', CH[5][2], ['ver o PWM a ligar e desligar', 'transformar volts em números', 'decifrar os bits da porta série', 'calcular resistências e divisores']);
  D.demos.forEach((d, i) => { A += `<div style="break-inside:avoid"><h2>${i + 1}. ${esc(d[0])}</h2><p>${esc(d[1])}</p><div class="fig"><img src="${IMG.d[i]}"></div>` + (i === 1 ? '<div class="fig">' + SVG_ADC + '</div>' : '') + (i === 3 ? '<div class="fig" style="border:0;padding:0">' + SVG_OHM + '</div>' : '') + '</div>'; });
  A += END;

  A += chap(7, CH[6][0], 'Resolve por ordem. Confirma as ligações no simulador, escreve o código no Arduino IDE e testa.', CH[6][2], ['aplicar o que aprendeste nas fichas', 'escrever programas completos', 'testar e corrigir erros', 'explicar a tua solução a um colega']);
  A += '<div class="g2">' + D.des.map((d, i) => `<div class="card" style="--k:${LV[d[0]] || COL.red}"><span class="chip" style="float:right;font-family:Inter,sans-serif">${d[0]}</span><b class="h">${i + 1}. ${esc(d[1])}</b>${esc(d[2])}<div class="small" style="margin-top:1.5mm"><span style="display:inline-block;width:3.2mm;height:3.2mm;border:.35mm solid ${LV[d[0]] || COL.red};border-radius:.8mm;vertical-align:-.6mm;margin-right:1.2mm"></span>Desafio concluído</div></div>`).join('') + '</div>' + call('tip', '<p>Quando o programa não faz o que esperas, usa <code>Serial.println()</code> para mostrar o valor das variáveis no Serial Monitor. É a ferramenta de depuração mais usada no Arduino.</p>') + END;

  A += chap(8, CH[7][0], 'Tabelas para teres sempre à mão quando estiveres a montar ou a programar.', CH[7][2]) + G(1) + G(2) + G(3) + G(4);
  A += `<div style="break-before:page"><div class="big">O meu <em>passaporte</em> de maker</div><p>Pinta ou assinala cada crachá quando concluíres a ficha ou o desafio.</p><h2>Fichas de experiência</h2><div class="pass">${D.exps.map((E, i) => `<div style="--k:${COL.orange}"><b>${E.icon}</b>Ficha ${i + 1}<br><span class="small">${esc(E.title)}</span></div>`).join('')}</div><h2 style="border-color:${COL.red}">Desafios</h2><div class="pass">${D.des.map((d, i) => `<div style="--k:${LV[d[0]] || COL.red}"><b>🏅</b>Desafio ${i + 1}<br><span class="small">${esc(d[1])}</span></div>`).join('')}</div></div>` + END;

  /* ================= Guia do professor ================= */
  const CP = [
    ['Enquadramento', 'Objetivos de aprendizagem, destinatários e pré-requisitos.', COL.teal], ['Preparação técnica', 'Requisitos, utilização sem Internet e computadores lentos.', COL.blue], ['Mapa do simulador', 'Os separadores e a visita guiada ao UNO.', COL.cyan], ['Planificação sugerida', 'Oito sessões de 50 minutos, com atividades e produtos.', COL.orange], ['Sugestões de dinamização', 'Perguntas-chave e estratégias para cada separador.', COL.purple],
    ['Respostas das fichas', 'Soluções das perguntas das 13 fichas de experiência.', COL.green], ['Soluções dos desafios', 'Código comentado para os 10 desafios.', COL.pink], ['Grelha de avaliação', 'Critérios e níveis de desempenho para o trabalho prático.', COL.red], ['Dificuldades habituais', 'Ideias erradas frequentes e como trabalhá-las.', COL.amber], ['Limites e bancada real', 'O que o simulador não faz e a passagem ao material físico.', COL.navy]
  ];
  let P = cover({ k: 'Guia do professor', s: 'Enquadramento, planificação de oito sessões, sugestões de dinamização, soluções e grelha de avaliação.', img: IMG.coverP, seed: 9, bg: 'linear-gradient(158deg,#5b3fd6 0%,#31237e 42%,#10143a 100%)', b1: '#ff7a1a', b2: '#ffc93c', b3: '#00a3a8',
    nums: [['8', 'sessões planificadas', COL.orange], ['13', 'fichas com respostas', COL.green], ['10', 'desafios resolvidos', COL.pink], ['4', 'critérios de avaliação', COL.red]],
    id: '<div class="id" style="font-weight:600"><span style="border:0;padding:0">Acompanha o Guia do aluno e o simulador <b>Laboratório Arduino 3D</b>. Funciona sem Internet e sem instalação.</span></div>' });
  P += `<div style="--c:${COL.purple}"><div class="big">Neste <em>guia</em></div><p>Tudo o que é preciso para preparar e conduzir as aulas com o simulador. Cada secção tem a sua cor.</p><div class="toc">${CP.map((c, i) => `<div style="--k:${c[2]}"><i>${i + 1}</i><b>${c[0]}</b><span>${c[1]}</span></div>`).join('')}</div></div>`;
  const sec = (i, lead) => chap(i + 1, CP[i][0], lead || CP[i][1], CP[i][2], null, 'Secção');

  P += sec(0, 'Um recurso para introduzir a programação em C/C++ aplicada a microcontroladores, sem depender de material físico.') + `<p>O Laboratório Arduino 3D serve para preparar, acompanhar ou substituir temporariamente a bancada real: os alunos veem as placas, as ligações e os valores elétricos antes de montarem os circuitos.</p>
  <h2>Objetivos de aprendizagem</h2><div class="g2">${[['🧭', 'Identificar os blocos de uma placa de desenvolvimento e a função de cada tipo de pino.'], ['⚡', 'Respeitar os limites elétricos (tensão, corrente, GND comum) e dimensionar a resistência de um LED.'], ['📈', 'Distinguir sinais digitais, analógicos e PWM, e relacionar tensão com o valor lido pelo ADC.'], ['🎚️', 'Explicar entradas flutuantes e aplicar resistências de pull-up e pull-down.'], ['💻', 'Estruturar um sketch com <code>setup()</code> e <code>loop()</code>, usar variáveis, decisões, ciclos e funções.'], ['📚', 'Usar bibliotecas e a comunicação série para ler sensores e depurar programas.'], ['📡', 'Escolher a placa adequada a um projeto (UNO, Mega, ESP32, ESP8266).']].map(o => `<div class="card" style="border-top-width:.3mm;padding:2mm 3mm"><span class="em">${o[0]}</span>${o[1]}</div>`).join('')}</div>
  <h2>Destinatários e pré-requisitos</h2><p>Alunos do ensino profissional e secundário em iniciação à eletrónica programada. Convém dominar a lei de Ohm e a noção de tensão e corrente; não é necessária experiência prévia de programação. O guia do aluno pode ser impresso por capítulos.</p>` + END;
  P += sec(1) + T([['Requisitos', 'Qualquer navegador recente (Chrome, Edge, Firefox) em Windows, macOS, Linux ou Chromebook. Não precisa de instalação nem de conta.'], ['Sem Internet', 'O simulador é um único ficheiro <code>index.html</code>. Pode ser copiado para uma pen, para a rede da escola ou para o Moodle e aberto com duplo clique.'], ['Com Internet', 'Pode ser aberto pelo link da página de recursos (GitHub Pages).'], ['Computadores lentos', 'O botão <b>Vista 2D leve</b> troca o 3D por um desenho de topo com as mesmas funções. É ativado automaticamente quando o computador não suporta WebGL 2.'], ['Projetor', 'O tema claro é o predefinido e é o mais legível em projeção. O botão Tema alterna para o escuro.'], ['Som', 'A experiência do buzzer produz som real no computador enquanto o botão estiver premido. Pedir auscultadores ou baixar o volume.'], ['Guias em PDF', '<code>Guia_Aluno.pdf</code> e <code>Guia_Professor.pdf</code> devem ficar na mesma pasta do <code>index.html</code> para os botões do Guia técnico funcionarem.'], ['Dados dos alunos', 'O simulador não recolhe nem envia dados. Só guarda no navegador a preferência de tema.']]) + END;
  P += sec(2) + tabCards() + '<h2>Visita guiada ao UNO (16 passos)</h2>' + call('prof', '<p>Boa abertura para a primeira aula: projetar e avançar passo a passo, pedindo aos alunos que antecipem a função de cada bloco.</p>') + T(D.tour.map(t => ['<b>' + esc(t[0]) + '</b>', esc(t[1])])) + END;
  const SES = [
    ['A placa por dentro', 'Placas 3D', 'Visita guiada ao UNO. Em pares, localizar 5 pinos indicados pelo professor e registar tensão e corrente.', 'Guia do aluno, secção 2.1'],
    ['Primeiro programa e saídas digitais', 'Programar (temas 1 e 2); Sensores (fichas 1 e 2)', 'Executar o Blink passo a passo. Alterar tempos. Semáforo.', 'Fichas 1 e 2'],
    ['Lei de Ohm e PWM', 'Demonstrações (PWM, Lei de Ohm); ficha 3', 'Calcular resistências para LEDs de várias cores. Misturar cores no LED RGB.', 'Ficha 3; desafios 1 e 2'],
    ['Entradas digitais e pull-up/pull-down', 'Pull-up / Pull-down; ficha 4', 'Observar a entrada flutuante no osciloscópio. Comparar as quatro montagens.', 'Ficha 4; desafio 3'],
    ['Entradas analógicas e ADC', 'Demonstrações (ADC, divisor); fichas 5, 6 e 7', 'Relacionar tensão e leitura. Descobrir a resolução do LM35.', 'Fichas 5 a 7; desafio 4'],
    ['Sensores digitais e bibliotecas', 'Fichas 8, 9 e 10; Programar (temas 5 e 9)', 'DHT11, HC-SR04 e PIR. Instalar uma biblioteca no IDE real.', 'Fichas 8 a 10; desafios 5 a 7'],
    ['Atuadores, I2C e programas sem delay()', 'Fichas 11, 12 e 13; Programar (temas 6 a 8)', 'Buzzer, servo e LCD. Máquina de estados do semáforo.', 'Fichas 11 a 13; desafios 8 e 9'],
    ['Placas com Wi-Fi e projeto', 'Placas 3D (ESP32, ESP8266); Guia técnico; Programar (tema 10)', 'Comparar placas e escolher a mais adequada a três cenários. Arranque do desafio 10 ou de um miniprojeto.', 'Desafio 10; avaliação']
  ], SC = [COL.blue, COL.pink, COL.cyan, COL.purple, COL.green, COL.orange, COL.red, COL.teal];
  P += sec(3, 'Proposta para oito sessões de 50 minutos. Pode ser comprimida em quatro blocos de 90 minutos ou alargada com montagem real.') + SES.map((s, i) => `<div class="ses" style="--k:${SC[i]}"><div class="sn">${i + 1}</div><div class="sb"><b class="h">${s[0]}</b><div class="m"><span>Separadores</span><div>${s[1]}</div><span>Atividades</span><div>${s[2]}</div><span>Produto</span><div>${s[3]}</div></div></div></div>`).join('') + END;
  const DIN = [['🧭 Placas 3D', COL.blue, ['Usar os filtros de tipo de pino como "caça ao tesouro": quantos pinos PWM tem o UNO? Quais partilham I2C?', 'Comparar o mesmo conceito em placas diferentes: onde está o I2C no UNO, no Mega e no ESP32?', 'Pergunta-chave: porque é que um sensor de 5 V não pode ser ligado diretamente a um ESP32?']],
    ['🔌 Sensores', COL.orange, ['Pedir uma previsão antes de mexer no controlo ("o que acontece à tensão em A0 se escurecer?") e só depois confirmar.', 'Rodar a vista para seguir cada fio da origem ao destino e preencher a tabela de ligações sem consultar o guia.', 'Na ficha do LM35, deixar os alunos descobrirem sozinhos porque a temperatura salta de 0,5 em 0,5 °C.']],
    ['🎚️ Pull-up / Pull-down', COL.purple, ['Começar pela montagem sem resistência e pedir que expliquem o traço do osciloscópio.', 'Variar a resistência e relacionar com a corrente (I = 5 V ÷ R). Discutir o compromisso entre consumo e imunidade ao ruído.', 'Pergunta-chave: porque é que com pull-up a lógica fica invertida?']],
    ['🎬 Demonstrações', COL.cyan, ['PWM: pedir o valor de analogWrite para obter 1 V médio (resposta: 51).', 'ADC: começar nos 3 bits, onde a escada é visível, e só depois passar aos 10 bits.', 'Porta série: enviar as iniciais dos alunos e decifrar os bits no quadro.', 'Divisor de tensão: encontrar um par de resistências que baixe 5 V para um valor seguro para o ESP32 (por exemplo 1 kΩ em cima e 2,2 kΩ em baixo dá 3,44 V, que ainda é demais; 10 kΩ e 18 kΩ dá 3,21 V).']],
    ['💻 Programar', COL.pink, ['No Blink passo a passo, perguntar "qual é a próxima linha?" antes de cada passo, sobretudo no fim do loop().', 'Os códigos têm botão Copiar: podem ser colados no Arduino IDE ou num simulador em linha para testar.', 'Trabalhar a leitura de erros do compilador com a tabela de erros frequentes do Guia técnico.']]];
  P += sec(4) + DIN.map(d => `<div class="card" style="--k:${d[1]};margin-bottom:3mm"><b class="h" style="font-size:11.5pt">${d[0]}</b><ul style="margin:1mm 0 0">${d[2].map(x => '<li>' + x + '</li>').join('')}</ul></div>`).join('') + END;
  P += sec(5);
  D.exps.forEach((E, i) => { P += `<h2>${E.icon} Ficha ${i + 1} · ${esc(E.title)}</h2>` + E.ask.map((q, k) => `<div class="qa"><b>${k + 1}.</b> ${esc(q[0])}<div class="ans">${esc(q[1])}</div></div>`).join(''); });
  P += END + sec(6, 'São soluções possíveis; outras abordagens corretas devem ser aceites. Os pinos seguem as fichas de experiência.');
  D.des.forEach((d, i) => { P += `<h2>${i + 1}. ${esc(d[1])} <span class="chip" style="--k:${LV[d[0]] || COL.red};font-family:Inter,sans-serif;vertical-align:1mm">${d[0]}</span></h2><p>${esc(d[2])}</p>` + code(d[3], 'desafio' + (i + 1) + '.ino'); });
  const RH = [['Insuficiente', '#e11d48'], ['Suficiente', '#d97706'], ['Bom', '#059669'], ['Muito bom', '#008184']];
  P += END + sec(7, 'Proposta de critérios para o trabalho prático (fichas, desafios ou miniprojeto). Os pesos são indicativos.') + '<table><thead><tr><th>Critério</th>' + RH.map(h => `<th style="background:${h[1]}">${h[0]}</th>`).join('') + '</tr></thead><tbody>' + [
    ['Circuito e ligações (25 %)', 'Ligações incorretas ou perigosas (curto-circuito, falta de resistência).', 'Circuito funcional com apoio; pequenas falhas (GND, pino trocado).', 'Circuito correto e autónomo; respeita os limites de corrente.', 'Circuito correto, organizado e justificado com cálculos.'],
    ['Programa (30 %)', 'Não compila ou não cumpre o objetivo.', 'Cumpre parcialmente; copia sem adaptar.', 'Cumpre o objetivo; estrutura clara com setup() e loop().', 'Usa funções, constantes e comentários; evita delay() quando é relevante.'],
    ['Compreensão (25 %)', 'Não explica o funcionamento.', 'Explica com imprecisões.', 'Explica o circuito e o código por palavras suas.', 'Prevê o efeito de alterações e relaciona com os conceitos (ADC, PWM, pull-up).'],
    ['Depuração e autonomia (20 %)', 'Desiste perante o erro.', 'Corrige erros com muita ajuda.', 'Usa o Serial Monitor e as mensagens do compilador.', 'Diagnostica de forma sistemática e ajuda os colegas.']
  ].map(r => '<tr>' + r.map((c, j) => j ? '<td>' + c + '</td>' : '<th style="width:20%">' + c + '</th>').join('') + '</tr>').join('') + '</tbody></table>' + END;
  P += sec(8) + T([
    ['"O pino dá a corrente que o LED quiser"', 'Mostrar o limite de 20 mA no painel do pino e a demonstração da lei de Ohm acima de 20 mA.'],
    ['Confundir analogWrite() com uma saída analógica', 'Demonstração PWM: o pino só tem 0 V ou 5 V; o que varia é o tempo.'],
    ['Usar = em vez de == nas condições', 'Tema 3 de Programar; pedir que leiam a condição em voz alta ("fica igual a" / "é igual a?").'],
    ['Esquecer o GND comum', 'Seguir o fio preto em todas as experiências; regra de ouro n.º 5.'],
    ['Esperar HIGH ao premir um botão com INPUT_PULLUP', 'Separador Pull-up / Pull-down, montagens Pull-up e INPUT_PULLUP.'],
    ['Ligar 5 V a um ESP32', 'Guia técnico e demonstração do divisor de tensão.'],
    ['Pensar que o loop() corre uma vez por segundo', 'Blink passo a passo; sem delay() o loop() repete milhares de vezes por segundo.'],
    ['Confundir os números D0 a D8 do NodeMCU com os GPIO', 'Clicar nos pinos do ESP8266 no separador Placas 3D.']
  ], ['Ideia errada ou dificuldade', 'Como trabalhar no simulador']) + G(3) + END;
  P += sec(9) + `<ul><li>O simulador não executa código escrito pelo aluno: mostra o comportamento de programas de exemplo e os valores elétricos correspondentes. A escrita e o teste de código fazem-se no Arduino IDE.</li><li>Os modelos 3D são estilizados. As dimensões e a disposição dos pinos seguem as placas reais, mas a posição dos componentes é aproximada.</li><li>Os valores dos sensores são modelos simplificados (por exemplo, a curva do LDR). Num circuito real há tolerâncias, ruído e diferenças entre componentes.</li><li>As placas ESP existem em muitas variantes. Os modelos seguem o ESP32 DevKit de 30 pinos e o NodeMCU ESP-12E; outras versões têm os pinos noutra ordem.</li></ul>
  <h2>Do simulador à bancada real</h2>` + call('ok', '<ol><li>O circuito foi montado com a placa desligada.</li><li>Cada LED tem a sua resistência.</li><li>Não há fios entre 5 V e GND, nem entre um pino de saída e GND.</li><li>O GND do sensor está ligado ao GND da placa.</li><li>A tensão do sensor é compatível com a placa (5 V ou 3,3 V).</li><li>No IDE estão escolhidas a placa e a porta corretas.</li></ol>', 'Antes de ligar o cabo USB') + G(0) + G(1) + END;

  const mk = async (html, file, foot) => {
    const q = await b.newPage(); await q.setContent('<!DOCTYPE html><html lang="pt-PT"><head><meta charset="utf-8"><style>' + CSS.replace('__FOOT__', foot) + '</style></head><body>' + html + '</body></html>', { waitUntil: 'load' });
    /* Cada ficha cabe numa página: reduz-se ligeiramente a escala das que ultrapassam */
    await q.setViewportSize({ width: 688, height: 1000 }); await q.emulateMedia({ media: 'print' });
    await q.evaluate(() => document.fonts.ready.then(() => document.querySelectorAll('.ficha').forEach(f => { let z = 1; while (f.getBoundingClientRect().height > 985 && z > 0.76) { z -= 0.02; f.style.zoom = z; } })));
    await q.pdf({ path: path.join(ROOT, file), preferCSSPageSize: true, printBackground: true });
    console.log(file, (fs.statSync(path.join(ROOT, file)).size / 1024 | 0) + ' KB'); await q.close();
  };
  await mk(A, 'Guia_Aluno.pdf', 'Guia do aluno'); await mk(P, 'Guia_Professor.pdf', 'Guia do professor');
  await b.close();
})();
