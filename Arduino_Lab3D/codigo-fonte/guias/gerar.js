// Gera Guia_Aluno.pdf e Guia_Professor.pdf a partir dos dados do próprio simulador.
// Uso: node guias/gerar.js   (precisa do Playwright e do Chrome)
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/node-tools/node_modules/playwright');
const ROOT = path.join(__dirname, '..', '..'), SIM = 'file://' + path.join(ROOT, 'index.html');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const CSS = `
@page{size:A4;margin:17mm 15mm 18mm}
*{box-sizing:border-box}
body{font:10.4pt/1.48 "Open Sans","Segoe UI",Arial,sans-serif;color:#2c363b;margin:0}
h1{font-size:19pt;color:#008184;margin:0 0 3mm;padding-bottom:2mm;border-bottom:1.2mm solid #008184;break-before:page}
h2{font-size:13.5pt;color:#005c5f;margin:6mm 0 2mm;break-after:avoid}
h3{font-size:11pt;color:#374146;margin:4mm 0 1.5mm;break-after:avoid}
p{margin:0 0 2.2mm}
ul,ol{margin:0 0 2.5mm;padding-left:5.5mm}li{margin-bottom:.8mm}
table{width:100%;border-collapse:collapse;margin:1.5mm 0 3.5mm;font-size:9.3pt}
th,td{border:.25mm solid #cfdada;padding:1.2mm 1.8mm;text-align:left;vertical-align:top}
th{background:#ecf1f1;color:#374146;font-weight:700}
tr{break-inside:avoid}
code{font-family:Consolas,"DejaVu Sans Mono","Courier New",monospace;font-size:.92em;background:#ecf1f1;border-radius:.6mm;padding:0 .8mm}
pre{font:8.5pt/1.42 Consolas,"DejaVu Sans Mono","Courier New",monospace;background:#f7f9f9;border:.25mm solid #cfdada;border-left:1mm solid #008184;border-radius:1mm;padding:2.5mm 3mm;margin:1.5mm 0 3.5mm;white-space:pre-wrap}
.cm{color:#7f8c8d;font-style:italic}.st{color:#005c5f}.pp{color:#5e7500}.kw{color:#00979c}.cn{color:#00979c}.fn{color:#d35400}
.cover{height:255mm;display:flex;flex-direction:column;justify-content:center;break-after:page}
.cover .bar{height:5mm;background:#008184;margin-bottom:14mm}
.cover .k{font-size:11pt;letter-spacing:.9mm;text-transform:uppercase;color:#e47128;font-weight:700}
.cover .t{font-size:34pt;line-height:1.1;font-weight:800;color:#008184;margin:3mm 0 4mm}
.cover .s{font-size:14pt;color:#374146;max-width:150mm}
.cover img{width:100%;margin-top:10mm;border-radius:2mm}
.cover .f{margin-top:auto;font-size:9pt;color:#7f8c8d}
.fig{width:100%;border:.25mm solid #cfdada;border-radius:1.5mm;display:block;margin:1.5mm 0 3mm}
.two{display:grid;grid-template-columns:1fr 1fr;gap:5mm;align-items:start}
.ficha{break-before:page}
.ficha h2{margin-top:0;font-size:15pt;color:#008184}
.tag{display:inline-block;font-size:8pt;font-weight:700;letter-spacing:.3mm;text-transform:uppercase;color:#fff;background:#008184;border-radius:5mm;padding:.4mm 2.6mm;margin-right:1.5mm}
.tag.o{background:#e47128}
.box{background:#fdf3ea;border-left:1.2mm solid #e47128;padding:2.2mm 3mm;margin:2mm 0 3.5mm;border-radius:1mm;break-inside:avoid}
.box.t{background:#eaf5f5;border-left-color:#008184}
.q{break-inside:avoid;margin-bottom:2.5mm}
.lines{border-bottom:.2mm solid #9aa9ab;height:7.5mm}
.ans{color:#005c5f;font-style:italic}
.small{font-size:8.6pt;color:#5d6d71}
`;
const FOOT = t => `<div style="width:100%;font:7.5pt Arial;color:#7f8c8d;padding:0 15mm;display:flex;justify-content:space-between"><span>Laboratório Arduino 3D · ${t}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: 1440, height: 740 }, deviceScaleFactor: 1 })).newPage();
  await p.goto(SIM); await p.waitForTimeout(1200);
  await p.addStyleTag({ content: '#hint,.vbtns,#tour,#tip{display:none!important}' });
  const shot = async () => 'data:image/jpeg;base64,' + (await p.locator('.stage').screenshot({ type: 'jpeg', quality: 84 })).toString('base64');
  const IMG = { b: {}, e: {} };
  for (const id of ['uno', 'mega', 'esp32', 'esp8266']) {
    await p.evaluate(id => { S.board = id; S.sel = null; S.filter = null; renderLeft(); showScene(); renderInfo(); var B = BOARDS[id]; V.view(-0.28, 0.5, B.L * (B.female ? 2.05 : 2.5), [0, 3, 0]); V.cur.th = V.goal.th; V.cur.ph = V.goal.ph; V.cur.r = V.goal.r; }, id);
    await p.waitForTimeout(700); IMG.b[id] = await shot();
  }
  await p.click('[data-tab=exp]');
  const n = await p.evaluate(() => EXPS.length);
  for (let i = 0; i < n; i++) {
    const id = await p.evaluate(i => { $$('#left .card')[i].click(); V.view(-0.42, 0.66, 178, [0, 6, 22]); V.cur.th = V.goal.th; V.cur.ph = V.goal.ph; V.cur.r = V.goal.r; V.cur.t.copy(V.goal.t); return EXPS[i].id; }, i);
    await p.waitForTimeout(700); IMG.e[id] = await shot();
  }
  const D = await p.evaluate(() => {
    const st = E => { const s = {}; E.controls.forEach(c => { s[c.id] = c.val; }); return s; };
    return {
      boards: Object.keys(BOARDS).map(id => { const B = BOARDS[id]; return { id, name: B.name, about: B.about, specs: B.specs, pins: B.pins.map(q => ({ l: (q.pwmMark ? '~' : '') + q.label, n: q.name, v: q.volt, c: q.cur, t: q.tags })), comps: B.comps.filter(c => c.name && c.desc).map(c => [c.name, c.desc[0]]) }; }),
      tags: Object.keys(TAGS).map(k => [k, TAGS[k].n, TAGS[k].d]),
      exps: EXPS.map(E => ({ id: E.id, title: E.title, sub: E.sub, explain: E.explain, ask: E.ask, code: hl(E.code(st(E))), wires: E.wires.map(w => [endName(E, w.a), endName(E, w.b)]), ctr: E.controls.map(c => c.label) })),
      pum: Object.keys(PUM).map(k => ({ n: PUM[k].n, s: PUM[k].s, d: PUM[k].d })),
      prog: PROG.map(P => ({ t: P.t, h: P.h || '', code: P.code ? hl(P.code) : '', extra: P.extra || '', code2: P.code2 ? hl(P.code2) : '', cards: P.cards || null, des: !!P.des, blink: P.blink ? hl(BLINK.map(l => l.c).join('\n')) : '' })),
      des: DESAFIOS.map(d => [d[0], d[1], d[2], hl(d[3])]), guia: GUIA, demos: DEMOS.map(d => [d.t, d.intro]), tour: TOUR.map(t => [t.t, t.d]), cmp: COMPARE
    };
  });
  const T = (rows, head) => '<table>' + (head ? '<tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr>' : '') + rows.map(r => '<tr>' + r.map((c, j) => (j === 0 && !head ? '<th style="width:34%">' : '<td>') + c + (j === 0 && !head ? '</th>' : '</td>')).join('') + '</tr>').join('') + '</table>';
  const G = i => `<h2>${D.guia[i].t}</h2>` + T(D.guia[i].rows.map(r => r.map(esc)), D.guia[i].head);
  const cover = (k, s) => `<div class="cover"><div class="bar"></div><div class="k">${k}</div><div class="t">Laboratório<br>Arduino 3D</div><div class="s">${s}</div><img src="${IMG.b.uno}"><div class="f">Recurso didático para o ensino de C/C++ com Arduino e ESP · Modelos 3D estilizados · Dados técnicos baseados na documentação oficial (docs.arduino.cc) e nas fichas técnicas da Espressif. Arduino, ESP32 e ESP8266 são marcas dos respetivos titulares.</div></div>`;
  const TABS = [['Placas 3D', 'Explorar as placas UNO, Mega, ESP32 e ESP8266. Clicar num pino ou componente mostra o tipo, a tensão, a corrente e um exemplo de código. O UNO tem uma visita guiada.'], ['Sensores', '13 experiências com as ligações em 3D, controlos para simular o mundo real, medições, Serial Monitor e código.'], ['Pull-up / Pull-down', 'Esquema interativo com voltímetro e osciloscópio para perceber entradas flutuantes e resistências de pull-up e pull-down.'], ['Demonstrações', 'Seis animações: PWM, ADC, porta série, lei de Ohm, divisor de tensão e ultrassons.'], ['Programar', '11 temas de C/C++ para Arduino, do primeiro sketch às máquinas de estados, e 10 desafios.'], ['Guia técnico', 'Comparação das placas, limites elétricos, alimentação, tabela de sensores, erros frequentes e glossário.']];
  const pinTable = B => T(B.pins.filter(q => q.t[0] !== 'nc').map(q => ['<b>' + q.l + '</b>', esc(q.n), esc(q.v), esc(q.c)]), ['Pino', 'Função', 'Tensão', 'Corrente']);
  const byType = B => T(D.tags.filter(t => B.pins.some(q => q.t.includes(t[0])) && t[0] !== 'nc').map(t => ['<b>' + t[1] + '</b>', B.pins.filter(q => q.t.includes(t[0])).map(q => q.l).filter((v, i, a) => a.indexOf(v) === i).join(', ')]), ['Tipo', 'Pinos']);

  /* ---------------- Guia do aluno ---------------- */
  let A = cover('Guia do aluno', 'Placas, sensores e programação em C/C++: fichas de experiência, resumos e desafios para acompanhar o simulador.');
  A += '<h1 style="break-before:auto">1. Como usar o simulador</h1><p>O simulador é um único ficheiro (<code>index.html</code>) que abre no navegador e funciona sem Internet. Está organizado em seis separadores:</p>' + T(TABS.map(r => ['<b>' + r[0] + '</b>', r[1]]));
  A += '<div class="box t"><b>Controlos da vista 3D.</b> Arrastar com o botão esquerdo roda a placa; a roda do rato aproxima e afasta; o botão direito (ou Shift + arrastar) desloca a vista. Os botões Topo, Frente e Repor vista escolhem ângulos prontos. Se o computador for lento, usa o botão <b>Vista 2D leve</b>.</div>';
  A += G(0) + '<h1>2. As placas</h1><p>Um microcontrolador é um pequeno computador num só chip. A placa junta-lhe tudo o que é preciso para o alimentar, programar e ligar a outros componentes.</p>' + T(D.cmp.slice(1).map(r => r.map((c, j) => j ? esc(c) : '<b>' + esc(c) + '</b>')), D.cmp[0].map((c, j) => j ? c : 'Característica'));
  D.boards.forEach((B, i) => {
    A += `<h2 style="break-before:page">2.${i + 1} ${B.name}</h2><p>${B.about}</p><img class="fig" src="${IMG.b[B.id]}">`;
    A += '<h3>Componentes principais</h3>' + T(B.comps.filter((c, k, a) => a.findIndex(x => x[0] === c[0]) === k).map(c => ['<b>' + esc(c[0]) + '</b>', esc(c[1])]));
    A += B.id === 'uno' ? '<h3>Todos os pinos do UNO</h3>' + pinTable(B) : '<h3>Pinos por tipo</h3>' + byType(B);
    if (B.id === 'esp32') A += '<div class="box"><b>Atenção no ESP32.</b> Os pinos trabalham a 3,3 V e não toleram 5 V. Os GPIO 34, 35, VP (36) e VN (39) só funcionam como entrada. As entradas analógicas do ADC2 (GPIO 2, 4, 12 a 15, 25 a 27) não funcionam com o Wi-Fi ligado. Os GPIO 2, 5, 12 e 15 influenciam o arranque: evita-os para botões.</div>';
    if (B.id === 'esp8266') A += '<div class="box"><b>Atenção no ESP8266.</b> Os números impressos (D0 a D8) não são os números dos GPIO. Só existe uma entrada analógica (A0). D3, D4 e D8 influenciam o arranque. Cada pino fornece no máximo 12 mA.</div>';
  });
  A += '<h2>Tipos de pinos</h2>' + T(D.tags.filter(t => t[0] !== 'nc').map(t => ['<b>' + t[1] + '</b>', esc(t[2])]));
  A += '<h1>3. Fichas de experiência</h1><p>Cada ficha corresponde a uma experiência do separador <b>Sensores</b>. Abre a experiência no simulador, observa as ligações em 3D, mexe nos controlos e responde às perguntas. Depois, se tiveres material, monta o circuito real com a placa desligada do USB.</p>' + T(D.exps.map((E, i) => ['<b>Ficha ' + (i + 1) + '</b>', esc(E.title) + ' · <span class="small">' + esc(E.sub) + '</span>']));
  D.exps.forEach((E, i) => {
    A += `<div class="ficha"><span class="tag">Ficha ${i + 1}</span><span class="tag o">${esc(E.sub)}</span><h2>${esc(E.title)}</h2><div class="two"><div><img class="fig" src="${IMG.e[E.id]}"><h3>Ligações</h3>${T(E.wires.map(w => w.map(esc)), ['De', 'Para'])}</div><div><h3>Como funciona</h3>${E.explain.map(x => '<p>' + esc(x) + '</p>').join('')}<div class="box t"><b>No simulador:</b> ${E.ctr.map(esc).join('; ')}.</div><h3>Explora e responde</h3>${E.ask.map((q, k) => `<div class="q"><b>${k + 1}.</b> ${esc(q[0])}<div class="lines"></div><div class="lines"></div></div>`).join('')}</div></div><h3>Código</h3><pre>${E.code}</pre></div>`;
  });
  A += '<h1>4. Pull-up e pull-down</h1><p>Uma entrada digital tem de estar sempre ligada a um nível definido: 0 V ou 5 V. Se ficar "no ar", lê valores ao acaso. As resistências de pull-up e pull-down resolvem o problema.</p>';
  D.pum.forEach(m => { A += `<h2>${esc(m.n)} <span class="small">· ${esc(m.s)}</span></h2>` + m.d.map(x => '<p>' + esc(x) + '</p>').join(''); });
  A += T([['Sem resistência', 'ao acaso (flutuante)', '5 V · HIGH'], ['Pull-down (10 kΩ a GND)', '0 V · LOW', '5 V · HIGH'], ['Pull-up (10 kΩ a 5 V)', '5 V · HIGH', '0 V · LOW'], ['INPUT_PULLUP (interna)', '5 V · HIGH', '0 V · LOW']], ['Montagem', 'Botão solto', 'Botão premido']) + '<div class="box t"><b>Níveis lógicos no UNO (5 V).</b> Acima de 3 V o pino lê HIGH; abaixo de 1,5 V lê LOW; entre os dois valores a leitura não é garantida.</div>';
  A += '<h1>5. Programar em C/C++</h1>';
  D.prog.forEach((P, i) => {
    if (P.des) return;
    A += `<h2>5.${i + 1} ${esc(P.t)}</h2>${P.h}` + (P.blink ? '<pre>' + P.blink + '</pre>' : '') + (P.cards ? T(P.cards.map(c => ['<code>' + esc(c[0]) + '</code>', esc(c[1])])) : '') + (P.code ? '<pre>' + P.code + '</pre>' : '') + P.extra + (P.code2 ? '<pre>' + P.code2 + '</pre>' : '');
  });
  A += '<h1>6. Demonstrações animadas</h1><p>No separador <b>Demonstrações</b> encontras seis animações para perceber conceitos que não se veem a olho nu.</p>' + T(D.demos.map(d => ['<b>' + esc(d[0]) + '</b>', esc(d[1])]));
  A += '<h1>7. Desafios</h1><p>Resolve por ordem. Confirma as ligações no simulador, escreve o código no Arduino IDE e testa.</p>' + T(D.des.map((d, i) => ['<b>' + (i + 1) + '. ' + esc(d[1]) + '</b><br><span class="small">' + d[0] + '</span>', esc(d[2])]));
  A += '<h1>8. Consulta rápida</h1>' + G(1) + G(2) + G(3) + G(4);

  /* ---------------- Guia do professor ---------------- */
  let P = cover('Guia do professor', 'Enquadramento, planificação, sugestões de dinamização, soluções e grelha de avaliação.');
  P += `<h1 style="break-before:auto">1. Enquadramento</h1><p>O Laboratório Arduino 3D é um recurso para introduzir a programação em C/C++ aplicada a microcontroladores, sem depender de material físico. Serve para preparar, acompanhar ou substituir temporariamente a bancada real: os alunos veem as placas, as ligações e os valores elétricos antes de montarem os circuitos.</p>
  <h2>Objetivos de aprendizagem</h2><ul><li>Identificar os blocos de uma placa de desenvolvimento e a função de cada tipo de pino.</li><li>Respeitar os limites elétricos (tensão, corrente, GND comum) e dimensionar a resistência de um LED.</li><li>Distinguir sinais digitais, analógicos e PWM, e relacionar tensão com o valor lido pelo ADC.</li><li>Explicar entradas flutuantes e aplicar resistências de pull-up e pull-down.</li><li>Estruturar um sketch com <code>setup()</code> e <code>loop()</code>, usar variáveis, decisões, ciclos e funções.</li><li>Usar bibliotecas e a comunicação série para ler sensores e depurar programas.</li><li>Escolher a placa adequada a um projeto (UNO, Mega, ESP32, ESP8266).</li></ul>
  <h2>Destinatários e pré-requisitos</h2><p>Alunos do ensino profissional e secundário em iniciação à eletrónica programada. Convém dominar a lei de Ohm e a noção de tensão e corrente; não é necessária experiência prévia de programação. O guia do aluno pode ser impresso por secções.</p>
  <h1>2. Preparação técnica</h1>` + T([['Requisitos', 'Qualquer navegador recente (Chrome, Edge, Firefox) em Windows, macOS, Linux ou Chromebook. Não precisa de instalação nem de conta.'], ['Sem Internet', 'O simulador é um único ficheiro <code>index.html</code>. Pode ser copiado para uma pen, para a rede da escola ou para o Moodle e aberto com duplo clique.'], ['Com Internet', 'Pode ser aberto pelo link da página de recursos (GitHub Pages).'], ['Computadores lentos', 'O botão <b>Vista 2D leve</b> troca o 3D por um desenho de topo com as mesmas funções. É ativado automaticamente quando o computador não suporta WebGL.'], ['Projetor', 'O tema claro é o predefinido e é o mais legível em projeção. O botão Tema alterna para o escuro.'], ['Som', 'A experiência do buzzer produz som real no computador enquanto o botão estiver premido. Pedir auscultadores ou baixar o volume.'], ['Guias em PDF', '<code>Guia_Aluno.pdf</code> e <code>Guia_Professor.pdf</code> devem ficar na mesma pasta do <code>index.html</code> para os botões do Guia técnico funcionarem.'], ['Dados dos alunos', 'O simulador não recolhe nem envia dados. Só guarda no navegador a preferência de tema.']]);
  P += '<h1>3. Mapa do simulador</h1>' + T(TABS.map(r => ['<b>' + r[0] + '</b>', r[1]])) + '<h2>Visita guiada ao UNO (16 passos)</h2><p>Boa abertura para a primeira aula: projetar e avançar passo a passo, pedindo aos alunos que antecipem a função de cada bloco.</p>' + T(D.tour.map(t => ['<b>' + esc(t[0]) + '</b>', esc(t[1])]));
  P += '<h1>4. Planificação sugerida</h1><p>Proposta para oito sessões de 50 minutos. Pode ser comprimida em quatro blocos de 90 minutos ou alargada com montagem real.</p>' + T([
    ['1', 'A placa por dentro', 'Placas 3D', 'Visita guiada ao UNO. Em pares, localizar 5 pinos indicados pelo professor e registar tensão e corrente.', 'Guia do aluno, secção 2.1'],
    ['2', 'Primeiro programa e saídas digitais', 'Programar (temas 1 e 2); Sensores (fichas 1 e 2)', 'Executar o Blink passo a passo. Alterar tempos. Semáforo.', 'Fichas 1 e 2'],
    ['3', 'Lei de Ohm e PWM', 'Demonstrações (PWM, Lei de Ohm); ficha 3', 'Calcular resistências para LEDs de várias cores. Misturar cores no LED RGB.', 'Ficha 3; desafios 1 e 2'],
    ['4', 'Entradas digitais e pull-up/pull-down', 'Pull-up / Pull-down; ficha 4', 'Observar a entrada flutuante no osciloscópio. Comparar as quatro montagens.', 'Ficha 4; desafio 3'],
    ['5', 'Entradas analógicas e ADC', 'Demonstrações (ADC, divisor); fichas 5, 6 e 7', 'Relacionar tensão e leitura. Descobrir a resolução do LM35.', 'Fichas 5 a 7; desafio 4'],
    ['6', 'Sensores digitais e bibliotecas', 'Fichas 8, 9 e 10; Programar (temas 5 e 9)', 'DHT11, HC-SR04 e PIR. Instalar uma biblioteca no IDE real.', 'Fichas 8 a 10; desafios 5 a 7'],
    ['7', 'Atuadores, I2C e programas sem delay()', 'Fichas 11, 12 e 13; Programar (temas 6 a 8)', 'Buzzer, servo e LCD. Máquina de estados do semáforo.', 'Fichas 11 a 13; desafios 8 e 9'],
    ['8', 'Placas com Wi-Fi e projeto', 'Placas 3D (ESP32, ESP8266); Guia técnico; Programar (tema 10)', 'Comparar placas e escolher a mais adequada a três cenários. Arranque do desafio 10 ou de um miniprojeto.', 'Desafio 10; avaliação']
  ], ['N.º', 'Tema', 'Separadores', 'Atividades', 'Produto']);
  P += `<h1>5. Sugestões de dinamização</h1>
  <h2>Placas 3D</h2><ul><li>Usar os filtros de tipo de pino como "caça ao tesouro": quantos pinos PWM tem o UNO? Quais partilham I2C?</li><li>Comparar o mesmo conceito em placas diferentes: onde está o I2C no UNO, no Mega e no ESP32?</li><li>Pergunta-chave: porque é que um sensor de 5 V não pode ser ligado diretamente a um ESP32?</li></ul>
  <h2>Sensores</h2><ul><li>Pedir uma previsão antes de mexer no controlo ("o que acontece à tensão em A0 se escurecer?") e só depois confirmar.</li><li>Rodar a vista para seguir cada fio da origem ao destino e preencher a tabela de ligações sem consultar o guia.</li><li>Na ficha do LM35, deixar os alunos descobrirem sozinhos porque a temperatura salta de 0,5 em 0,5 °C.</li></ul>
  <h2>Pull-up / Pull-down</h2><ul><li>Começar pela montagem sem resistência e pedir que expliquem o traço do osciloscópio.</li><li>Variar a resistência e relacionar com a corrente (I = 5 V ÷ R). Discutir o compromisso entre consumo e imunidade ao ruído.</li><li>Pergunta-chave: porque é que com pull-up a lógica fica invertida?</li></ul>
  <h2>Demonstrações</h2><ul><li>PWM: pedir o valor de analogWrite para obter 1 V médio (resposta: 51).</li><li>ADC: começar nos 3 bits, onde a escada é visível, e só depois passar aos 10 bits.</li><li>Porta série: enviar as iniciais dos alunos e decifrar os bits no quadro.</li><li>Divisor de tensão: encontrar um par de resistências que baixe 5 V para um valor seguro para o ESP32 (por exemplo 1 kΩ em cima e 2,2 kΩ em baixo dá 3,44 V, que ainda é demais; 10 kΩ e 18 kΩ dá 3,21 V).</li></ul>
  <h2>Programar</h2><ul><li>No Blink passo a passo, perguntar "qual é a próxima linha?" antes de cada passo, sobretudo no fim do loop().</li><li>Os códigos têm botão Copiar: podem ser colados no Arduino IDE ou num simulador em linha para testar.</li><li>Trabalhar a leitura de erros do compilador com a tabela de erros frequentes do Guia técnico.</li></ul>`;
  P += '<h1>6. Respostas às perguntas das fichas</h1>';
  D.exps.forEach((E, i) => { P += `<h3>Ficha ${i + 1} · ${esc(E.title)}</h3>` + E.ask.map((q, k) => `<p><b>${k + 1}.</b> ${esc(q[0])}<br><span class="ans">${esc(q[1])}</span></p>`).join(''); });
  P += '<h1>7. Soluções dos desafios</h1><p>São soluções possíveis; outras abordagens corretas devem ser aceites. Os pinos seguem as fichas de experiência.</p>';
  D.des.forEach((d, i) => { P += `<h3>${i + 1}. ${esc(d[1])} <span class="small">· ${d[0]}</span></h3><p>${esc(d[2])}</p><pre>${d[3]}</pre>`; });
  P += '<h1>8. Grelha de avaliação</h1><p>Proposta de critérios para o trabalho prático (fichas, desafios ou miniprojeto). Os pesos são indicativos.</p>' + T([
    ['Circuito e ligações (25 %)', 'Ligações incorretas ou perigosas (curto-circuito, falta de resistência).', 'Circuito funcional com apoio; pequenas falhas (GND, pino trocado).', 'Circuito correto e autónomo; respeita os limites de corrente.', 'Circuito correto, organizado e justificado com cálculos.'],
    ['Programa (30 %)', 'Não compila ou não cumpre o objetivo.', 'Cumpre parcialmente; copia sem adaptar.', 'Cumpre o objetivo; estrutura clara com setup() e loop().', 'Usa funções, constantes e comentários; evita delay() quando é relevante.'],
    ['Compreensão (25 %)', 'Não explica o funcionamento.', 'Explica com imprecisões.', 'Explica o circuito e o código por palavras suas.', 'Prevê o efeito de alterações e relaciona com os conceitos (ADC, PWM, pull-up).'],
    ['Depuração e autonomia (20 %)', 'Desiste perante o erro.', 'Corrige erros com muita ajuda.', 'Usa o Serial Monitor e as mensagens do compilador.', 'Diagnostica de forma sistemática e ajuda os colegas.']
  ], ['Critério', 'Insuficiente', 'Suficiente', 'Bom', 'Muito bom']);
  P += `<h1>9. Dificuldades habituais dos alunos</h1>` + T([
    ['"O pino dá a corrente que o LED quiser"', 'Mostrar o limite de 20 mA no painel do pino e a demonstração da lei de Ohm acima de 20 mA.'],
    ['Confundir analogWrite() com uma saída analógica', 'Demonstração PWM: o pino só tem 0 V ou 5 V; o que varia é o tempo.'],
    ['Usar = em vez de == nas condições', 'Tema 3 de Programar; pedir que leiam a condição em voz alta ("fica igual a" / "é igual a?").'],
    ['Esquecer o GND comum', 'Seguir o fio preto em todas as experiências; regra de ouro n.º 5.'],
    ['Esperar HIGH ao premir um botão com INPUT_PULLUP', 'Separador Pull-up / Pull-down, montagens Pull-up e INPUT_PULLUP.'],
    ['Ligar 5 V a um ESP32', 'Guia técnico e demonstração do divisor de tensão.'],
    ['Pensar que o loop() corre uma vez por segundo', 'Blink passo a passo; sem delay() o loop() repete milhares de vezes por segundo.'],
    ['Confundir os números D0 a D8 do NodeMCU com os GPIO', 'Clicar nos pinos do ESP8266 no separador Placas 3D.']
  ], ['Ideia errada ou dificuldade', 'Como trabalhar no simulador']) + G(3);
  P += `<h1>10. Limites do simulador</h1><ul><li>O simulador não executa código escrito pelo aluno: mostra o comportamento de programas de exemplo e os valores elétricos correspondentes. A escrita e o teste de código fazem-se no Arduino IDE.</li><li>Os modelos 3D são estilizados. As dimensões e a disposição dos pinos seguem as placas reais, mas a posição dos componentes é aproximada.</li><li>Os valores dos sensores são modelos simplificados (por exemplo, a curva do LDR). Num circuito real há tolerâncias, ruído e diferenças entre componentes.</li><li>As placas ESP existem em muitas variantes. Os modelos seguem o ESP32 DevKit de 30 pinos e o NodeMCU ESP-12E; outras versões têm os pinos noutra ordem.</li></ul>
  <h2>Do simulador à bancada real</h2><div class="box"><b>Lista de verificação antes de ligar o cabo USB:</b><ol><li>O circuito foi montado com a placa desligada.</li><li>Cada LED tem a sua resistência.</li><li>Não há fios entre 5 V e GND, nem entre um pino de saída e GND.</li><li>O GND do sensor está ligado ao GND da placa.</li><li>A tensão do sensor é compatível com a placa (5 V ou 3,3 V).</li><li>No IDE estão escolhidas a placa e a porta corretas.</li></ol></div>` + G(0) + G(1);

  const mk = async (html, file, foot) => {
    const q = await b.newPage(); await q.setContent('<!DOCTYPE html><html lang="pt-PT"><head><meta charset="utf-8"><style>' + CSS + '</style></head><body>' + html + '</body></html>', { waitUntil: 'load' });
    await q.pdf({ path: path.join(ROOT, file), format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: FOOT(foot), margin: { top: '17mm', bottom: '18mm', left: '15mm', right: '15mm' } });
    console.log(file, (fs.statSync(path.join(ROOT, file)).size / 1024 | 0) + ' KB'); await q.close();
  };
  await mk(A, 'Guia_Aluno.pdf', 'Guia do aluno'); await mk(P, 'Guia_Professor.pdf', 'Guia do professor');
  await b.close();
})();
