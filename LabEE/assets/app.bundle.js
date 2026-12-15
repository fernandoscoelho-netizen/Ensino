(() => {
  // data/conteudos.js
  var conteudos_default = { "partes": { "A": { "uc": "UC01988", "nome": "Analisar o funcionamento de circuitos elétricos e eletrónicos", "cor": "#2a7f8e", "secoes": ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8"] }, "B": { "uc": "UC01992", "nome": "Implementar circuitos com componentes eletrónicos passivos", "cor": "#c0702a", "secoes": ["B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8", "B9", "B10"] }, "C": { "uc": "UC03116", "nome": "Executar desenho esquemático e simulação de circuitos", "cor": "#5b5ea6", "secoes": ["C1", "C2", "C3"] } }, "modulos": [{ "id": "A1", "parte": "A", "uc": "UC01988", "cor": "#6a4c93", "titulo": "Matéria, átomo e cargas elétricas", "topicos": ["Matéria, substância, molécula e átomo", "Estrutura do átomo e carga das partículas", "Órbitas (camadas) eletrónicas", "Átomo neutro, iões positivos e negativos", "Eletrões de valência", "Condutores e isoladores"], "fig": "a_atomo", "orig": "6007 · d. 3–13", "realiz": "Conhecimento: eletrostática e eletricidade — cargas elétricas, estrutura da matéria, materiais isolantes e condutores.", "obj": ["Distinguir matéria, substância, molécula e átomo.", "Descrever a estrutura do átomo e a carga de cada partícula.", "Explicar porque uns materiais são condutores e outros isoladores."], "arranque": '<p>Do que é feita a matéria? Até onde se pode dividir uma gota de água?</p><p><span class="txt-muted">Pista: pense na molécula de água e nos átomos que a formam.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Matéria e substância", "badge": null, "html": "<p>Aquilo que constitui todos os corpos e pode ser percebido por qualquer dos nossos sentidos é <b>matéria</b>.</p><p>A madeira de que é feita a mesa e o vidro do bolbo de uma lâmpada são matéria: o nome matéria aplica-se a uma grande variedade de coisas.</p><p>Cada tipo particular de matéria é uma <b>substância</b> — existem milhares de substâncias diferentes.</p>", "figs": ["a_materia"], "orig": "6007 · d. 3" }, { "tipo": "slide", "titulo": "Moléculas e átomos", "badge": null, "html": "<p>Qualquer substância é formada por partículas muito pequenas e invisíveis, mesmo ao microscópio: as <b>moléculas</b>.</p><p>A molécula é a <b>menor parte</b> em que se pode dividir uma substância mantendo todas as suas características.</p><p>As moléculas são constituídas por <b>átomos</b>. Numa molécula de água (H<sub>2</sub>O) encontramos três átomos: dois de hidrogénio e um de oxigénio.</p>", "figs": ["a_h2o"], "orig": "6007 · d. 4" }, { "tipo": "slide", "titulo": "Estrutura do átomo e carga das partículas", "badge": null, "html": "<p>O átomo é formado por três tipos de partículas subatómicas: <b>eletrões</b>, <b>protões</b> e <b>neutrões</b>.</p><p>Protões e neutrões estão no <b>núcleo</b>; os eletrões giram em órbitas à volta do núcleo.</p><p>A carga do eletrão é igual à do protão, mas de <b>sinal contrário</b>: eletrão (−), protão (+). O neutrão não tem carga.</p>", "figs": ["a_atomo"], "orig": "6007 · d. 5–6" }, { "tipo": "slide", "titulo": "Órbitas eletrónicas", "badge": null, "html": "<p>Os eletrões distribuem-se por <b>órbitas ou camadas</b> eletrónicas — no máximo sete: K, L, M, N, O, P, Q.</p><p>Cada camada aceita um número máximo de eletrões, dado por <b>2n²</b> nas quatro primeiras (n = número da camada).</p>", "figs": ["a_camadas"], "orig": "6007 · d. 7, 11" }, { "tipo": "slide", "titulo": "Átomo neutro e iões", "badge": null, "html": "<ul><li>Num átomo, o n.º de protões é igual ao n.º de eletrões: a carga total é <b>nula</b> — o átomo está <b>neutro</b>.</li><li>Se <b>ganha</b> eletrões → <b>ião negativo</b>.</li><li>Se <b>perde</b> eletrões → <b>ião positivo</b>.</li><li>Exemplo: o sódio (Na) cede um eletrão ao cloro (Cl) → ião positivo de sódio (Na<sup>+</sup>) e ião negativo de cloro (Cl<sup>−</sup>).</li></ul>", "figs": ["a_ioes"], "orig": "6007 · d. 8–9" }, { "tipo": "slide", "titulo": "Eletrões de valência e condutores", "badge": null, "html": "<p>A camada mais afastada do núcleo é a <b>camada de valência</b>; os seus eletrões são os <b>eletrões de valência</b> (máximo: 8 → estabilidade química).</p><p>Átomos com <b>1, 2 ou 3</b> eletrões de valência cedem-nos com facilidade — são <b>condutores</b>.</p><p>O cobre (29 eletrões: K = 2, L = 8, M = 18, N = 1) tem <b>1 eletrão de valência</b>, que se solta com facilidade: um <b>eletrão livre</b>.</p>", "figs": ["a_cobre"], "orig": "6007 · d. 10–11" }, { "tipo": "slide", "titulo": "Isoladores e condutores", "badge": null, "html": '<p>Átomos com <b>5 a 8</b> eletrões de valência não cedem eletrões facilmente — a camada está quase completa.</p><p>Vidro, mica e borracha não conduzem: não têm eletrões livres; seria preciso muita energia para passar eletrões da <b>banda de valência</b> para a <b>banda de condução</b>.</p><div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Condutores</th><th>Isoladores</th></tr></thead><tbody><tr><td>Alumínio, cobre, ouro, prata</td><td>Porcelana, plástico, vidro, borracha</td></tr></tbody></table></div>', "figs": ["a_bandas"], "orig": "6007 · d. 12–13" }, { "tipo": "cartao", "subtipo": "perg", "titulo": "Pergunta à turma", "html": '<p>Porque é que os fios elétricos são de <b>cobre</b> e a sua capa é de <b>plástico</b>?</p><p><span class="txt-muted">Pista: quantos eletrões de valência tem o cobre? E porque é que o plástico não tem eletrões livres?</span></p>' }] }, { "id": "A2", "parte": "A", "uc": "UC01988", "cor": "#9b5de5", "titulo": "Eletrização", "topicos": ["Eletrização por fricção (atrito)", "Eletrização por contacto", "Eletrização por indução"], "fig": "a_fricao", "orig": "6007 · d. 14–20", "realiz": "Conhecimento: cargas elétricas e estrutura da matéria.", "obj": ["Explicar a eletrização por fricção, contacto e indução.", "Prever o sinal da carga de cada corpo."], "arranque": '<p>Porque é que, às vezes, se apanha um pequeno choque ao tocar na porta do carro?</p><p><span class="txt-muted">Pista: o que acontece entre a roupa e o banco durante a viagem?</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Eletrização por fricção (atrito)", "badge": null, "html": "<p>Dois corpos de substâncias diferentes, inicialmente neutros, friccionados entre si, <b>eletrizam-se ambos</b>, com cargas iguais em valor e de sinais opostos.</p><p>Explicação: durante o atrito, os eletrões trocados entre os corpos não se equilibram.</p><p>Uma vareta de vidro friccionada com seda fica <b>positiva</b> (perde eletrões) e atrai pedaços de papel; a seda fica <b>negativa</b> — <b>eletricidade estática</b>.</p>", "figs": ["a_fricao"], "orig": "6007 · d. 14–16" }, { "tipo": "slide", "titulo": "Eletrização por contacto", "badge": null, "html": "<p>Eletriza-se um corpo <b>neutro</b> (B) tocando-lhe com um corpo previamente <b>eletrizado</b> (A).</p><p>Se A está positivo (falta de eletrões), durante o contacto <b>atrai eletrões de B</b>.</p><p>Se os condutores tiverem as <b>mesmas dimensões e formato</b>, ficam com a <b>mesma carga</b> no fim.</p>", "figs": ["a_contacto"], "orig": "6007 · d. 17–18" }, { "tipo": "slide", "titulo": "Eletrização por indução", "badge": null, "html": "<p>Basta <b>aproximar</b> (sem contacto) um condutor eletrizado A (<b>indutor</b>) de um condutor neutro B (<b>induzido</b>): B separa as cargas (polariza-se), sem alterar a sua carga total.</p><ul><li>a) O indutor polariza o induzido.</li><li>b) Ligando o induzido à <b>Terra</b>, os eletrões são atraídos para junto do polo positivo (nos sólidos, só as cargas negativas se movem).</li><li>c) Desligando a Terra e afastando o indutor, os dois corpos ficam com <b>cargas opostas</b>.</li></ul>", "figs": ["a_inducao"], "orig": "6007 · d. 19–20" }] }, { "id": "A3", "parte": "A", "uc": "UC01988", "cor": "#1982c4", "titulo": "Potencial elétrico e diferença de potencial", "topicos": ["Corpo carregado e potencial elétrico", "Diferença de potencial (tensão)", "Valores típicos de tensões"], "fig": "a_ddp", "orig": "6007 · d. 22–28", "realiz": "Conhecimento: potencial elétrico e diferença de potencial; tensão (V) como grandeza SI.", "obj": ["Definir potencial elétrico e diferença de potencial.", "Calcular uma ddp a partir dos potenciais.", "Reconhecer valores típicos de tensão."], "arranque": '<p>Uma pilha de 1,5 V e uma bateria de 12 V: o que tem uma «a mais» do que a outra?</p><p><span class="txt-muted">Pista: a tensão é a «diferença de nível» elétrica.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Potencial elétrico", "badge": null, "html": "<ul><li>No átomo <b>neutro</b>, n.º de protões = n.º de eletrões → carga total nula.</li><li>Retirando eletrões, o átomo fica <b>positivo</b> (+Q); fornecendo eletrões, fica <b>negativo</b> (−Q).</li><li>Um corpo carregado eletricamente tem um determinado <b>potencial elétrico V</b>, expresso em <b>volts (V)</b>.</li></ul>", "figs": ["a_atomo"], "orig": "6007 · d. 22–25" }, { "tipo": "slide", "titulo": "Diferença de potencial (ddp) ou tensão elétrica", "badge": null, "html": '<p>Se o corpo A tem potencial positivo V<sub>A</sub> e o corpo B tem potencial negativo V<sub>B</sub>, entre eles existe uma <b>diferença de potencial</b>:</p><div class="formula">U = V<sub>A</sub> − V<sub>B</sub>   (volt, V)</div><p>Exemplo: V<sub>A</sub> = +4 V e V<sub>B</sub> = −3 V → <b>ddp = 4 − (−3) = 7 V</b>.</p>', "figs": ["a_ddp"], "orig": "6007 · d. 26–27" }, { "tipo": "slide", "titulo": "Valores típicos de tensões", "badge": null, "html": '<ul><li>Células fotovoltaicas: 10 … 20 mV (valor do original)</li><li>Pilhas comuns: 1,5 V</li><li>Bateria de automóvel: 12 V</li><li>Rede elétrica: <b>230 V / 400 V</b> (o original refere 220/380 V, valores anteriores à harmonização europeia)</li></ul><div class="caixa caixa-nota"><div class="caixa-rot">Atenção</div><p>Uma célula solar de silício fornece, em vazio, cerca de 0,5–0,6 V; os 10–20 mV correspondem a células pequenas em condições de fraca iluminação.</p></div>', "figs": ["a_tensoes"], "orig": "6007 · d. 28" }] }, { "id": "A4", "parte": "A", "uc": "UC01988", "cor": "#008282", "titulo": "Corrente elétrica e força eletromotriz", "topicos": ["Corrente elétrica: definição e condição de existência", "Analogia hidráulica", "Efeitos da corrente elétrica", "Tipos de corrente (CC e CA)", "Sentido real e convencional", "Gerador e força eletromotriz", "Carga elétrica Q e intensidade I"], "fig": "a_corrente_fio", "orig": "6007 · d. 29–46", "realiz": "Conhecimentos: corrente contínua (f.e.m., intensidade) e corrente alternada (sinais).", "obj": ["Definir corrente elétrica e indicar a condição para que exista.", "Distinguir CC de CA e sentido real de convencional.", "Aplicar Q = n·e e I = Q/t."], "arranque": '<p>Pode haver tensão sem corrente? E corrente sem tensão?</p><p><span class="txt-muted">Pista: uma pilha guardada na gaveta tem tensão aos terminais?</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Corrente elétrica", "badge": null, "html": "<p>Corrente elétrica num condutor é o <b>movimento ordenado das cargas livres</b>, devido ao campo elétrico criado pela aplicação de uma <b>ddp</b> entre dois pontos.</p><p>Nos metais, são os <b>eletrões</b> que se deslocam, do ponto de potencial negativo para o positivo. Representa-se por <b>I</b>.</p><p>Unindo dois corpos A (+) e B (−) por um condutor, os eletrões passam de B para A até os potenciais ficarem iguais: depois disso, deixa de haver corrente.</p>", "figs": ["a_corrente_fio"], "orig": "6007 · d. 30–31" }, { "tipo": "slide", "titulo": "Analogia hidráulica", "badge": null, "html": '<p>O movimento da água entre dois reservatórios com <b>níveis diferentes</b> é análogo ao movimento dos eletrões.</p><div class="caixa caixa-chave"><div class="caixa-rot">Ideia-chave</div><p>Só há corrente elétrica entre dois pontos quando há uma <b>diferença de potencial</b> entre eles.</p></div>', "figs": ["a_agua"], "orig": "6007 · d. 32" }, { "tipo": "slide", "titulo": "Efeitos da corrente elétrica", "badge": null, "html": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Efeito</th><th>O que acontece</th><th>Exemplos</th></tr></thead><tbody><tr><td>Calorífico</td><td>libertação de calor pelo choque entre eletrões e átomos</td><td>resistências de aquecimento</td></tr><tr><td>Químico</td><td>transformação química de substâncias</td><td>eletrólise da água; acumuladores</td></tr><tr><td>Magnético</td><td>produção de campos (forças) magnéticas</td><td>trinco elétrico; campainha</td></tr><tr><td>Mecânico</td><td>produção de movimento</td><td>motores (CC e CA); eletroíman; eletroválvula</td></tr><tr><td>Luminoso</td><td>produção de luz</td><td>lâmpadas de incandescência e fluorescentes; LED</td></tr></tbody></table></div>', "figs": ["a_efeitos"], "orig": "6007 · d. 33–34" }, { "tipo": "slide", "titulo": "Tipos de corrente", "badge": null, "html": "<p>Os circuitos precisam de correntes estabilizadas, fornecidas por <b>geradores</b> (pilhas, baterias, alternadores…).</p><ul><li><b>Unidirecionais</b>: um só sentido no condutor — p. ex. a <b>corrente contínua</b>.</li><li><b>Bidirecionais</b>: o sentido alterna periodicamente — a <b>corrente alternada</b>.</li></ul>", "figs": ["a_tipos_corrente"], "orig": "6007 · d. 35–36" }, { "tipo": "slide", "titulo": "Sentido real e sentido convencional", "badge": null, "html": "<ul><li><b>Sentido real</b>: movimento dos <b>eletrões</b> (cargas negativas), do − para o +.</li><li><b>Sentido convencional</b>: movimento das cargas positivas, do <b>+ para o −</b> no circuito exterior — é o usado nos esquemas e cálculos.</li></ul>", "figs": ["a_corrente_fio"], "orig": "6007 · d. 37" }, { "tipo": "slide", "titulo": "Gerador de corrente contínua e força eletromotriz", "badge": null, "html": "<p>A <b>corrente contínua</b> é unidirecional e de valor constante. É mantida por um <b>gerador</b>: pilha, bateria, dínamo ou fonte de alimentação regulável.</p><p>Sem gerador, as cargas deslocavam-se uma só vez e a corrente parava. O gerador <b>repõe a ddp</b>, deslocando internamente as cargas.</p><p>A essa «força» chama-se <b>força eletromotriz E</b> (volt). Em vazio (I = 0): <b>E = U</b>.</p>", "figs": ["a_gerador_fem"], "orig": "6007 · d. 39–42" }, { "tipo": "slide", "titulo": "Quantidade de eletricidade (carga) e intensidade", "badge": null, "html": '<div class="formula">Q = n · e        I = Q / t</div><ul><li>e = 1,602 × 10<sup>−19</sup> C (carga elementar); n = número de eletrões.</li><li>1 C equivale a <b>6,24 × 10<sup>18</sup></b> cargas elementares.</li><li><b>1 A</b> = 1 C a atravessar a secção do condutor em <b>1 s</b>.</li><li>I — ampere (A); Q — coulomb (C); t — segundo (s).</li></ul>', "figs": ["a_carga_q"], "orig": "6007 · d. 43–46" }, { "tipo": "ex", "titulo": "carga, tempo e corrente (FT1)", "enun": "<ol><li>Uma bateria carregou com 360 kC a 10 A constantes. Quanto tempo demorou?</li><li>Que carga passa num ponto, em 10 s, com 2 A?</li><li>Um isolador tem um excesso de 25 × 10<sup>18</sup> eletrões. Qual é a sua carga?</li><li>Uma carga de 10 C passa por um ponto a cada 2 s. Qual a corrente?</li></ol>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>t = Q / I</td><td>360 000 / 10</td><td><b>36 000 s = 10 h</b></td></tr><tr><td>2</td><td>Q = I · t</td><td>2 × 10</td><td><b>20 C</b></td></tr><tr><td>3</td><td>Q = n · e</td><td>25×10<sup>18</sup> × 1,602×10<sup>−19</sup></td><td><b>≈ −4 C</b> (eletrões)</td></tr><tr><td>4</td><td>I = Q / t</td><td>10 / 2</td><td><b>5 A</b></td></tr></tbody></table></div>', "fig_q": "a_carga_q", "fig": "a_carga_q", "orig": "6007 · d. 38, 48 (FT1)" }] }, { "id": "A5", "parte": "A", "uc": "UC01988", "cor": "#b16018", "titulo": "Resistência elétrica e resistividade", "topicos": ["Resistência elétrica: o que é e a que se deve", "Resistividade e 2.ª lei de Ohm", "Potências de 10 e conversão de áreas", "Influência do material, do comprimento e da secção", "Variação com a temperatura"], "fig": "a_fatores", "orig": "6007 · d. 49–67, 79–84, 124–126", "realiz": "Conhecimentos: resistência e resistividade elétrica; caracterizar materiais quanto à condutividade.", "obj": ["Explicar a origem da resistência elétrica.", "Aplicar R = ρ·L/S e a variação com a temperatura.", "Converter unidades de área e usar potências de 10."], "arranque": '<p>Porque é que o fio de uma extensão aquece quando se liga um aquecedor potente?</p><p><span class="txt-muted">Pista: choques dos eletrões com os átomos do condutor.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Resistência elétrica", "badge": null, "html": "<p>É a capacidade de um material se <b>opor à passagem</b> da corrente. Grandeza R, unidade <b>ohm (Ω)</b>.</p><p>Deve-se aos <b>choques</b> dos eletrões com os átomos do condutor, que dificultam a corrente e produzem calor.</p><ul><li>Maior comprimento → mais choques → <b>mais</b> resistência.</li><li>Menor secção → mais dificuldade → <b>mais</b> resistência.</li><li>Quanto maior R, mais isolante é o material; quanto menor, mais condutor.</li></ul>", "figs": ["a_choques"], "orig": "6007 · d. 50–54" }, { "tipo": "slide", "titulo": "Analogia: a válvula", "badge": null, "html": "<p>Na analogia do reservatório de água, a resistência seria uma <b>válvula</b> que controla o caudal: pode deixá-lo máximo ou reduzi-lo até parar.</p><p>Materiais <b>condutores</b> deixam os eletrões mover-se com facilidade; nos <b>isolantes</b> as cargas não se conseguem mover.</p>", "figs": ["a_valvula"], "orig": "6007 · d. 53–54" }, { "tipo": "slide", "titulo": "Resistividade elétrica (ρ)", "badge": null, "html": '<p>Cada material tem a sua <b>resistividade</b> ρ (ró): alumínio 2,8 × 10<sup>−8</sup> Ω·m (bom condutor); vidro ≈ 10<sup>12</sup> Ω·m (bom isolante).</p><p>Uma barra de ouro (ρ = 2,45 × 10<sup>−8</sup> Ω·m) com 1 m de comprimento e 1 m² de secção tem uma resistência de 2,45 × 10<sup>−8</sup> <b>Ω</b>.</p><div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Material</th><th>ρ a 20 °C (Ω·mm²/m)</th><th>ρ (Ω·m)</th></tr></thead><tbody><tr><td>Prata</td><td>0,016</td><td>1,6 × 10<sup>−8</sup></td></tr><tr><td>Cobre</td><td>0,0172</td><td>1,72 × 10<sup>−8</sup></td></tr><tr><td>Ouro</td><td>0,0245</td><td>2,45 × 10<sup>−8</sup></td></tr><tr><td>Alumínio</td><td>0,028</td><td>2,8 × 10<sup>−8</sup></td></tr><tr><td>Ferro</td><td>0,10</td><td>1,0 × 10<sup>−7</sup></td></tr></tbody></table></div>', "figs": [], "orig": "6007 · d. 55, 64–65" }, { "tipo": "slide", "titulo": "2.ª lei de Ohm: R = ρ · L / S", "badge": null, "html": '<p>A resistência depende de três fatores: <b>natureza</b> do material (ρ), <b>comprimento</b> (L) e <b>secção</b> (S).</p><div class="formula">R = ρ · L / S</div><ul><li>R — ohm (Ω) · L — metro (m) · S — mm² · ρ — Ω·mm²/m (unidades práticas)</li><li>Ω = (Ω·mm²/m) · m / mm²</li></ul><p>«A resistência é <b>diretamente proporcional</b> ao comprimento, <b>inversamente proporcional</b> à secção e depende do material.»</p>', "figs": ["a_fatores"], "orig": "6007 · d. 56–59, 126" }, { "tipo": "slide", "titulo": "As experiências de Ohm (2.ª lei)", "badge": null, "html": "<p>Ohm aplicou a mesma ddp a pares de condutores e comparou a corrente:</p>", "figs": ["a_2lei"], "orig": "6007 · d. 66–67, 124–125" }, { "tipo": "slide", "titulo": "Recordar: potências de base 10 e áreas", "badge": null, "html": '<ul><li><b>Somar/subtrair</b>: igualar primeiro as potências de 10.</li><li><b>Multiplicar</b>: somam-se os expoentes — 9×10<sup>7</sup> × 3×10<sup>3</sup> = 27×10<sup>10</sup> = 2,7×10<sup>11</sup></li><li><b>Dividir</b>: subtraem-se os expoentes — 9×10<sup>−7</sup> : 3×10<sup>3</sup> = 3×10<sup>−10</sup></li><li><b>Potência de potência</b>: multiplicam-se — (10<sup>n</sup>)<sup>m</sup> = 10<sup>n·m</sup></li></ul><div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Conversão</th><th>Fator</th></tr></thead><tbody><tr><td>1 mm² → m²</td><td>10<sup>−6</sup></td></tr><tr><td>1 cm² → m²</td><td>10<sup>−4</sup></td></tr><tr><td>1 m² → mm²</td><td>10<sup>6</sup></td></tr><tr><td>1 m² → cm²</td><td>10<sup>4</sup></td></tr></tbody></table></div>', "figs": [], "orig": "6007 · d. 60–61" }, { "tipo": "slide", "titulo": "Exemplo: resistência de um fio de cobre", "badge": "exemplo", "html": '<p>Determine a resistência de um fio de cobre, a 20 °C, com 2,5 mm² de secção, para vários comprimentos.</p><div class="formula">R = 0,0172 × L / 2,5</div><div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>L</th><th>1 m</th><th>10 m</th><th>100 m</th><th>1000 m</th></tr></thead><tbody><tr><td>R</td><td>0,00688 Ω</td><td>0,0688 Ω</td><td>0,688 Ω</td><td>6,88 Ω</td></tr></tbody></table></div><p>R é <b>proporcional</b> a L: dez vezes mais comprido → dez vezes mais resistência.</p>', "figs": ["a_2lei"], "orig": "6007 · d. 62–63 (valores de L reconstituídos)" }, { "tipo": "slide", "titulo": "Resistência e temperatura", "badge": null, "html": '<p>Com o aumento da temperatura aumenta a agitação térmica e o número de choques: nos condutores metálicos <b>R aumenta</b>.</p><div class="formula">R<sub>2</sub> = R<sub>1</sub> · [1 + α · (t<sub>2</sub> − t<sub>1</sub>)]    ρ<sub>2</sub> = ρ<sub>1</sub> · [1 + α · (t<sub>2</sub> − t<sub>1</sub>)]</div><p>α — <b>coeficiente de temperatura</b>: variação da resistência de um condutor de 1 Ω quando a temperatura varia 1 °C (constante de cada material; cobre ≈ 0,0039 /°C).</p>', "figs": ["a_temp"], "orig": "6007 · d. 79–82" }, { "tipo": "slide", "titulo": "Exemplo: resistividade a quente", "badge": "exemplo", "html": '<p>Um condutor com ρ<sub>1</sub> = 2,18 × 10<sup>−8</sup> Ω·m e α = 3,2 × 10<sup>−3</sup> /°C sofre um aumento de temperatura de 40 °C. Qual a nova resistividade?</p><div class="formula">ρ<sub>2</sub> = 2,18×10<sup>−8</sup> × (1 + 3,2×10<sup>−3</sup> × 40) = 2,18×10<sup>−8</sup> × 1,128</div><div class="formula">ρ<sub>2</sub> ≈ <b>2,459 × 10<sup>−8</sup> Ω·m</b>   (+12,8 %)</div>', "figs": ["a_temp"], "orig": "6007 · d. 82–84" }] }, { "id": "A6", "parte": "A", "uc": "UC01988", "cor": "#d1495b", "titulo": "Lei de Ohm", "topicos": ["1.ª lei de Ohm: proporcionalidade U–I", "Condutores óhmicos e não óhmicos", "O círculo da lei de Ohm", "Exemplos e exercícios", "Aplicação: choque elétrico"], "fig": "a_circulo", "orig": "6007 · d. 109–123", "realiz": "Medir com multímetro e relacionar valores de tensão e intensidade de corrente; aplicar a lei de Ohm.", "obj": ["Enunciar e aplicar a lei de Ohm (U = R·I).", "Distinguir condutores óhmicos de não óhmicos.", "Avaliar o perigo do choque elétrico."], "arranque": '<p>Se duplicarmos a tensão aplicada a uma resistência, o que acontece à corrente?</p><p><span class="txt-muted">Pista: a resistência mantém-se constante.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "1.ª lei de Ohm", "badge": null, "html": '<p>Variando a tensão aplicada a um condutor (seletor 1, 2, 3), a corrente varia <b>na mesma proporção</b>.</p><p>Mantendo a tensão, a corrente varia na <b>ordem inversa</b> da resistência.</p><div class="caixa caixa-chave"><div class="caixa-rot">Ideia-chave · Georg Simon Ohm</div><p>«A intensidade da corrente que percorre um condutor é <b>diretamente proporcional</b> à ddp que a ocasionou e <b>inversamente proporcional</b> à sua resistência.»</p></div><div class="formula">I = U / R      U — volt (V) · R — ohm (Ω) · I — ampere (A)</div>', "figs": ["a_ohm_graf"], "orig": "6007 · d. 110–111" }, { "tipo": "slide", "titulo": "Condutores óhmicos e não óhmicos", "badge": null, "html": "<p>Num condutor em que se verifica a lei de Ohm, a resistência é <b>constante</b>: U / I = constante = R. Diz-se <b>óhmico</b> (condutores metálicos).</p><p>Díodos e transístores são <b>não óhmicos</b>: U / I varia.</p>", "figs": ["a_ohmico"], "orig": "6007 · d. 112–113" }, { "tipo": "slide", "titulo": "O círculo da lei de Ohm", "badge": null, "html": '<p>Tapa-se a grandeza que se quer calcular:</p><div class="formula">U = R · I</div><div class="formula">R = U / I</div><div class="formula">I = U / R</div>', "figs": ["a_circulo"], "orig": "6007 · d. 114" }, { "tipo": "ex", "titulo": "aplicar a lei de Ohm", "enun": "<ol><li>Calcule I quando U = 120 V e R = 30 Ω.</li><li>Calcule R quando U = 230 V e I = 11,5 A.</li><li>Calcule U quando I = 3,5 A e R = 20 Ω.</li><li>Uma lâmpada absorve 1,0 A num circuito CC de 120 V. Qual a resistência do filamento?</li></ol>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>I = U / R</td><td>120 / 30</td><td><b>4 A</b></td></tr><tr><td>2</td><td>R = U / I</td><td>230 / 11,5</td><td><b>20 Ω</b></td></tr><tr><td>3</td><td>U = R · I</td><td>20 × 3,5</td><td><b>70 V</b></td></tr><tr><td>4</td><td>R = U / I</td><td>120 / 1,0</td><td><b>120 Ω</b></td></tr></tbody></table></div>', "fig_q": "c_ohm_circ", "fig": "c_ohm_circ", "orig": "6007 · d. 115–118 (ex. 2 atualizado para 230 V)" }, { "tipo": "ex", "titulo": "o condutor é óhmico?", "enun": "<p>Um condutor é percorrido por <b>4 A</b> quando lhe aplicamos <b>20 V</b> e por <b>6 A</b> quando lhe aplicamos <b>60 V</b>.</p><ul><li>a) Qual a resistência com 20 V?</li><li>b) Qual a resistência com 60 V?</li><li>c) O condutor é óhmico? Justifique.</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>R = U / I</td><td>20 / 4</td><td><b>5 Ω</b></td></tr><tr><td>b)</td><td>R = U / I</td><td>60 / 6</td><td><b>10 Ω</b></td></tr></tbody></table></div><div class="caixa caixa-chave"><div class="caixa-rot">Ideia-chave · c) Conclusão</div><p><b>Não</b> é óhmico: U/I não é constante (num óhmico, o gráfico U–I seria uma reta pela origem).</p></div>', "fig_q": "a_ohmico", "fig": "a_ohmico", "orig": "6007 · d. 119" }, { "tipo": "slide", "titulo": "Exercício: o choque elétrico", "badge": "exercicio", "html": "<p>No banho, com a pele molhada, a resistência do corpo pode descer a <b>15 kΩ</b>. O chuveiro está ligado a <b>230 V</b>. A pessoa toca no chuveiro com os pés no chão. O que acontece?</p><ul><li>a) fibrilação — pode causar a morte (> 100 mA)</li><li>b) contração muscular (> 10 mA)</li><li>c) dificuldade em respirar (> 20 mA)</li></ul>", "figs": ["a_choque"], "orig": "6007 · d. 120–121 (rede atualizada para 230 V)" }, { "tipo": "slide", "titulo": "Resolução: o choque elétrico", "badge": "solucao", "html": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>I = U / R</td><td>230 / 15 000</td><td><b>15,3 mA</b></td></tr><tr><td>2</td><td>comparar</td><td>10 mA < 15,3 mA < 20 mA</td><td><b>b) contração</b></td></tr></tbody></table></div><div class="caixa caixa-seg"><div class="caixa-rot">Segurança</div><p>Com 220 V (original) o resultado era 14,7 mA — a conclusão mantém-se. Daí o diferencial de 30 mA nas casas de banho.</p></div>', "figs": ["a_choque_circ"], "orig": "6007 · d. 120–121" }, { "tipo": "ex", "titulo": "resistências e reóstato", "enun": "<ol><li>Uma resistência linear é percorrida por 0,3 A sob 24 V. a) Valor da resistência? b) Corrente sob 15 V?</li><li>Uma resistência absorve 3 A ligada a 230 V. Que tensão lhe está aplicada quando absorve 1,2 A?</li><li>Uma resistência de aquecimento de 50 Ω liga-se a 230 V. Que resistência acrescentar para que absorva 3 A?</li><li>Um reóstato tem na chapa 200 Ω e 1,3 A. a) Tensão máxima? b) Corrente com 120 V? c) Tensão para 0,4 A?</li></ol>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1a)</td><td>R = U / I</td><td>24 / 0,3</td><td><b>80 Ω</b></td></tr><tr><td>1b)</td><td>I = U / R</td><td>15 / 80</td><td><b>0,19 A</b></td></tr><tr><td>2</td><td>R = U / I; U = R·I</td><td>230 / 3 = 76,7 Ω; 76,7 × 1,2</td><td><b>92 V</b></td></tr><tr><td>3</td><td>R<sub>T</sub> = U / I</td><td>230 / 3 = 76,7 Ω; 76,7 − 50</td><td><b>26,7 Ω</b> em série</td></tr><tr><td>4a)</td><td>U = R · I</td><td>200 × 1,3</td><td><b>260 V</b></td></tr><tr><td>4b)</td><td>I = U / R</td><td>120 / 200</td><td><b>0,6 A</b></td></tr><tr><td>4c)</td><td>U = R · I</td><td>200 × 0,4</td><td><b>80 V</b></td></tr></tbody></table></div>', "fig_q": "c_ohm_circ", "fig": "c_ohm_circ", "orig": "6007 · d. 122–123" }] }, { "id": "A7", "parte": "A", "uc": "UC01988", "cor": "#2e86ab", "titulo": "Medição de grandezas elétricas", "topicos": ["Medição de tensão e de corrente", "Medição de resistências (ohmímetro)", "Aparelhos de medida e contagem", "Complemento UC: osciloscópio e sinais", "Complemento UC: erros de medida"], "fig": "a_medicao", "orig": "6007 · d. 47, 78, 105 + complementos", "realiz": "Medir com multímetro; medir e caracterizar sinais com gerador e osciloscópio; analisar erros de medida.", "obj": ["Ligar corretamente voltímetro, amperímetro e ohmímetro.", "Ler sinais no osciloscópio (V/div, s/div).", "Identificar e quantificar erros de medida."], "arranque": '<p>Porque é que o voltímetro se liga em paralelo e o amperímetro em série?</p><p><span class="txt-muted">Pista: o que mede cada um: a «diferença de nível» ou o «caudal»?</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Medir tensão e corrente", "badge": null, "html": "<ul><li>O <b>voltímetro</b> liga-se em <b>paralelo</b> com o elemento cuja tensão se quer medir.</li><li>O <b>amperímetro</b> liga-se em <b>série</b>: é preciso abrir o circuito.</li><li>Começar sempre pela escala mais alta; respeitar a polaridade em CC.</li></ul>", "figs": ["a_medicao"], "orig": "6007 · d. 47" }, { "tipo": "slide", "titulo": "Medir resistências", "badge": null, "html": '<p>O instrumento que mede a resistência é o <b>ohmímetro</b>, ligado em <b>paralelo</b> com a resistência.</p><div class="caixa caixa-nota"><div class="caixa-rot">Atenção</div><p>O componente <b>não pode estar energizado</b> — a fonte tem de estar desligada, para evitar danos no instrumento e leituras erradas.</p></div>', "figs": ["a_ohmimetro"], "orig": "6007 · d. 78" }, { "tipo": "slide", "titulo": "Aparelhos de medição e contagem", "badge": null, "html": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Aparelho</th><th>Mede</th><th>Ligação</th></tr></thead><tbody><tr><td>Amperímetro</td><td>intensidade de corrente (A)</td><td>série</td></tr><tr><td>Voltímetro</td><td>tensão (V)</td><td>paralelo</td></tr><tr><td>Ohmímetro</td><td>resistência (Ω)</td><td>paralelo, sem tensão</td></tr><tr><td>Wattímetro</td><td>potência absorvida (W)</td><td>série + paralelo</td></tr><tr><td>Contador de energia</td><td>energia consumida (kWh) → fatura</td><td>na entrada da instalação</td></tr><tr><td>Multímetro</td><td>várias grandezas</td><td>conforme a função</td></tr></tbody></table></div>', "figs": ["a_contador"], "orig": "6007 · d. 105" }, { "tipo": "slide", "titulo": "Sinais alternados e osciloscópio", "badge": "comp", "html": "<ul><li>Sinal sinusoidal: <b>valor de pico</b> V<sub>p</sub>, <b>pico-a-pico</b> V<sub>pp</sub> = 2·V<sub>p</sub>, <b>período</b> T, <b>frequência</b> f = 1/T.</li><li><b>Valor eficaz</b> V<sub>ef</sub> = V<sub>p</sub>/√2 — é o que indica o multímetro em AC.</li><li>O <b>gerador de sinais</b> produz sinais sinusoidais, quadrados e triangulares; o <b>osciloscópio</b> mostra-os: V = div × V/div; t = div × s/div.</li></ul>", "figs": ["c_sinusoide", "c_osciloscopio"], "orig": "Complemento exigido pela UC01988 (não consta da 6007)" }, { "tipo": "slide", "titulo": "Erros de medida", "badge": "comp", "html": '<ul><li><b>Sistemáticos</b> (sempre no mesmo sentido), <b>aleatórios</b> (variam), <b>grosseiros</b> (enganos).</li><li>Origens: <b>meio ambiente</b>, <b>instrumento</b> (classe, calibração, resistência interna), <b>operador</b> (paralaxe, mau contacto), <b>escolha/regulação</b> do instrumento.</li><li>Erro absoluto Δ = |V<sub>m</sub> − V<sub>v</sub>| · erro relativo ε = Δ / V<sub>v</sub> × 100 %.</li></ul><div class="caixa caixa-ex"><div class="caixa-rot">Exemplo · Efeito de carga</div><p>Divisor 2 × 1 MΩ a 10 V medido com voltímetro de 10 MΩ: lê 4,76 V em vez de 5 V (−4,8 %).</p></div>', "figs": ["c_efeito_carga"], "orig": "Complemento exigido pela UC01988 (não consta da 6007)" }] }, { "id": "A8", "parte": "A", "uc": "UC01988", "cor": "#9c6f00", "titulo": "Energia, potência e rendimento", "topicos": ["Energia e lei da conservação", "Lei de Joule (efeito Joule)", "Potência elétrica", "Energia elétrica: J e kWh; custo", "Perdas e rendimento", "Exercícios"], "fig": "a_sankey", "orig": "6007 · d. 162–178, 183–184", "realiz": "Conhecimentos: energia e potência elétrica (grandezas SI); lei de Joule.", "obj": ["Aplicar P = U·I, W = P·t e a lei de Joule.", "Converter entre J, Wh e kWh e estimar custos.", "Calcular perdas e rendimento."], "arranque": '<p>Quanto custa por mês deixar o carregador do telemóvel ligado à tomada?</p><p><span class="txt-muted">Pista: potência em vazio × horas × preço do kWh.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Energia e lei da conservação", "badge": null, "html": '<p>Um corpo tem <b>energia</b> sempre que pode produzir trabalho ou calor. Há várias formas (mecânica, térmica, química, elétrica, nuclear) e fontes (solar, nuclear, vento, água).</p><p>As formas de energia transformam-se umas nas outras:</p><div class="caixa caixa-chave"><div class="caixa-rot">Ideia-chave · Lei da conservação</div><p>«Não há criação nem destruição, mas sim transformação e transferência.»</p><div class="formula">Energia inicial = energia final + perdas</div></div>', "figs": ["a_transf"], "orig": "6007 · d. 163" }, { "tipo": "slide", "titulo": "Lei de Joule", "badge": null, "html": '<p>A transformação de energia elétrica em calor num condutor ou recetor térmico chama-se <b>efeito Joule</b> — resulta do choque dos eletrões livres com os átomos.</p><ul><li><b>Vantagem</b>, quando se quer calor (aquecimento).</li><li><b>Inconveniente</b>, quando o calor não é desejado (perdas).</li></ul><div class="formula">W = R · I² · t     W (J) · R (Ω) · I (A) · t (s)</div>', "figs": ["a_joule"], "orig": "6007 · d. 164–165" }, { "tipo": "slide", "titulo": "Potência elétrica", "badge": null, "html": '<p>O mesmo trabalho (extrair a mesma água de um poço) pode demorar 5 min com um motor e 1 h com outro: o primeiro é <b>mais potente</b>.</p><p>A potência mede a energia por unidade de tempo. Unidade: <b>watt (W)</b>; mede-se com o <b>wattímetro</b>.</p><div class="formula">P = U · I = R · I² = U² / R</div>', "figs": ["a_motores", "a_roda"], "orig": "6007 · d. 166–169" }, { "tipo": "slide", "titulo": "Energia elétrica", "badge": null, "html": '<p>Quanto maior a potência de um recetor, maior a sua capacidade de produzir trabalho — e maior a energia que consome.</p><div class="formula">W = P · t</div><div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Sistema</th><th>P</th><th>t</th><th>W</th></tr></thead><tbody><tr><td>SI</td><td>watt (W)</td><td>segundo (s)</td><td>joule (J)</td></tr><tr><td>Prático</td><td>quilowatt (kW)</td><td>hora (h)</td><td>quilowatt-hora (kWh)</td></tr></tbody></table></div><p><b>1 Wh = 1 W × 3600 s = 3600 J</b>  ·  1 kWh = 3,6 × 10<sup>6</sup> J. A energia lê-se no <b>contador de energia</b>.</p>', "figs": ["a_contador"], "orig": "6007 · d. 170–173" }, { "tipo": "slide", "titulo": "Exemplos: ferro de engomar e lâmpada", "badge": "exemplo", "html": '<div class="caixa caixa-ex"><div class="caixa-rot">Exemplo · Ferro de 1000 W ligado 1 h</div><p>W = 1000 × 3600 = <b>3,6 × 10<sup>6</sup> J</b>  =  1 kW × 1 h = <b>1 kWh</b></p></div><div class="caixa caixa-ex"><div class="caixa-rot">Exemplo · Lâmpada fluorescente de 36 W, 8 h/dia</div><p>30 dias → 240 h; W = 36 × 240 = 8640 Wh = <b>8,64 kWh</b></p><p>Ao preço de 2010 (0,0930 €/kWh, tarifa simples): 8,64 × 0,0930 ≈ <b>0,80 €</b></p><p><i>Atualizar com o preço da fatura atual — é uma boa tarefa para os alunos.</i></p></div>', "figs": ["a_contador"], "orig": "6007 · d. 172–174" }, { "tipo": "ex", "titulo": "chuveiro elétrico", "enun": "<p>Um chuveiro de <b>4400 W</b> é instalado numa casa alimentada a <b>230 V</b>.</p><ul><li>a) Qual a resistência do chuveiro? E a corrente absorvida?</li><li>b) Que energia consome em 30 dias, a 0,5 h por dia (kWh)?</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>R = U² / P</td><td>230² / 4400</td><td><b>12,0 Ω</b></td></tr><tr><td>a)</td><td>I = P / U</td><td>4400 / 230</td><td><b>19,1 A</b></td></tr><tr><td>b)</td><td>t = dias × h/dia</td><td>30 × 0,5</td><td>15 h</td></tr><tr><td>b)</td><td>W = P · t</td><td>4,4 kW × 15 h</td><td><b>66 kWh</b></td></tr></tbody></table></div><p><span class="txt-muted">No original (220 V): R = 11 Ω e I = 20 A. A energia não depende da tensão.</span></p>', "fig_q": "a_chuveiro", "fig": "a_chuveiro", "orig": "6007 · d. 175 (rede atualizada para 230 V)" }, { "tipo": "slide", "titulo": "Perdas e rendimento", "badge": null, "html": '<p>Em qualquer transformação há sempre <b>perdas</b>:</p><div class="formula">P<sub>p</sub> = P<sub>a</sub> − P<sub>u</sub>        η = P<sub>u</sub> / P<sub>a</sub> × 100 %</div><p>η (eta) — rendimento; absorvida = útil + perdas. O mesmo vale para as energias (W<sub>p</sub> = W<sub>a</sub> − W<sub>u</sub>).</p>', "figs": ["a_sankey"], "orig": "6007 · d. 176, 183" }, { "tipo": "ex", "titulo": "torradeira 750 W / 230 V", "enun": "<p>Uma torradeira tem na chapa <b>750 W / 230 V</b>.</p><ul><li>a) Que corrente absorve?</li><li>b) Qual a sua resistência?</li><li>c) Que energia consome em 20 min (kWh)?</li><li>d) Ligada por engano a 150 V, que corrente absorve e que potência desenvolve?</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>I = P / U</td><td>750 / 230</td><td><b>3,26 A</b></td></tr><tr><td>b)</td><td>R = U / I</td><td>230 / 3,26</td><td><b>70,5 Ω</b></td></tr><tr><td>c)</td><td>W = P · t</td><td>750 × 0,333 h</td><td><b>0,25 kWh</b></td></tr><tr><td>d)</td><td>I = U / R</td><td>150 / 70,5</td><td><b>2,13 A</b></td></tr><tr><td>d)</td><td>P = U · I</td><td>150 × 2,13</td><td><b>≈ 320 W</b></td></tr></tbody></table></div>', "fig_q": "a_joule", "fig": "a_joule", "orig": "6007 · d. 177–178" }, { "tipo": "ex", "titulo": "motor e rendimento", "enun": "<p>Um motor absorve <b>5 A</b> quando ligado a <b>230 V</b> e tem um rendimento de <b>80 %</b>.</p><ul><li>a) Potência absorvida?</li><li>b) Potência útil?</li><li>c) Potência de perdas?</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>P<sub>a</sub> = U · I</td><td>230 × 5</td><td><b>1150 W</b></td></tr><tr><td>b)</td><td>P<sub>u</sub> = η · P<sub>a</sub></td><td>0,8 × 1150</td><td><b>920 W</b></td></tr><tr><td>c)</td><td>P<sub>p</sub> = P<sub>a</sub> − P<sub>u</sub></td><td>1150 − 920</td><td><b>230 W</b></td></tr></tbody></table></div>', "fig_q": "a_bal_motor", "fig": "a_bal_motor", "orig": "6007 · d. 183 (rede atualizada para 230 V; original 220 V)" }, { "tipo": "ex", "titulo": "recetor térmico ligado a 180 V", "enun": "<p>Um recetor térmico tem na chapa <b>1200 W / 230 V</b>, mas é ligado a <b>180 V</b>.</p><ul><li>a) Qual a sua resistência?</li><li>b) Que corrente absorve a 180 V?</li><li>c) Que potência desenvolve?</li><li>d) Que energia consome em 35 min?</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>R = U<sub>n</sub>² / P<sub>n</sub></td><td>230² / 1200</td><td><b>44,1 Ω</b></td></tr><tr><td>b)</td><td>I = U / R</td><td>180 / 44,1</td><td><b>4,08 A</b></td></tr><tr><td>c)</td><td>P = U · I</td><td>180 × 4,08</td><td><b>≈ 735 W</b></td></tr><tr><td>d)</td><td>W = P · t</td><td>735 × 35/60</td><td><b>≈ 429 Wh</b></td></tr></tbody></table></div>', "fig_q": "a_joule", "fig": "a_joule", "orig": "6007 · d. 184" }, { "tipo": "cartao", "subtipo": "chave", "titulo": "Síntese da Parte A", "html": "<ul><li>Só há corrente se houver <b>ddp</b> e um circuito fechado.</li><li><b>U = R·I</b> — a lei de Ohm liga as três grandezas.</li><li>R depende do <b>material, comprimento, secção e temperatura</b>.</li><li><b>P = U·I</b>; <b>W = P·t</b>; η = P<sub>u</sub>/P<sub>a</sub>.</li><li>Voltímetro em <b>paralelo</b>, amperímetro em <b>série</b>, ohmímetro <b>sem tensão</b>.</li></ul>" }] }, { "id": "B1", "parte": "B", "uc": "UC01992", "cor": "#ad6526", "titulo": "Resistências: tipos de carga e código de cores", "topicos": ["Função das resistências e tipos de carga", "Código de cores: 4 e 5 anéis", "Exemplos e exercícios"], "fig": "b_cores_ex", "orig": "6007 · d. 68–77, 85–87", "realiz": "Selecionar componentes eletrónicos passivos; reconhecer a marcação normalizada dos componentes.", "obj": ["Distinguir cargas resistivas, indutivas e capacitivas.", "Ler e indicar o código de cores (4 e 5 anéis) com tolerância."], "arranque": '<p>Como se sabe o valor de uma resistência que não tem números escritos?</p><p><span class="txt-muted">Pista: olhe para os anéis coloridos.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Resistências e tipos de carga", "badge": null, "html": "<p>A resistência é a oposição à passagem da corrente. Os recetores transformam a energia elétrica em <b>calor</b> (chuveiro), <b>movimento</b> (motores) ou <b>luz</b> (lâmpadas).</p><ul><li><b>Resistivas</b>: dissipam energia (lâmpadas, chuveiro).</li><li><b>Indutivas</b>: armazenam energia no campo magnético; opõem-se à variação da corrente (motores).</li><li><b>Capacitivas</b>: armazenam cargas; opõem-se à variação da tensão (condensadores).</li></ul>", "figs": ["a_cargas"], "orig": "6007 · d. 85–87" }, { "tipo": "slide", "titulo": "Código de cores das resistências (de película)", "badge": null, "html": '<ul><li><b>Comuns (4 anéis)</b>: 1.º e 2.º = valor · 3.º = multiplicador · 4.º = tolerância (com 20 % só há três anéis).</li><li><b>Precisão (5 anéis)</b>: 1.º, 2.º e 3.º = valor · 4.º = multiplicador · 5.º = tolerância.</li></ul><div class="formula">4 anéis: AB · 10<sup>C</sup> ± D       5 anéis: ABC · 10<sup>D</sup> ± E</div>', "figs": ["b_cores_tabela"], "orig": "6007 · d. 68–71, 73" }, { "tipo": "slide", "titulo": "Exemplos de leitura", "badge": null, "html": '<div class="caixa caixa-ex"><div class="caixa-rot">Exemplo · Vermelho · Violeta · Vermelho · Dourado</div><p>A = 2; B = 7; C = 2; D = ±5 % → R = 27 × 10² = <b>2,7 kΩ ± 5 %</b></p><p>R<sub>mín</sub> = 2,565 kΩ; R<sub>máx</sub> = 2,835 kΩ</p></div><div class="caixa caixa-ex"><div class="caixa-rot">Exemplo · Laranja · Laranja · Branco · Preto · Castanho</div><p>A = 3; B = 3; C = 9; D = ×10⁰; E = ±1 % → R = <b>339 Ω ± 1 %</b></p></div>', "figs": ["b_cores_ex"], "orig": "6007 · d. 72, 74 (cores corrigidas)" }, { "tipo": "ex", "titulo": "ler o código de cores", "enun": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Cores</th><th>Valor</th></tr></thead><tbody><tr><td>Castanho · Preto · Castanho</td><td>?</td></tr><tr><td>Castanho · Preto · Vermelho</td><td>?</td></tr><tr><td>Castanho · Preto · Laranja</td><td>?</td></tr><tr><td>Vermelho · Violeta · Vermelho · Dourado</td><td>?</td></tr><tr><td>Amarelo · Violeta · Amarelo · Prata</td><td>?</td></tr><tr><td>Verde · Azul · Amarelo</td><td>?</td></tr><tr><td>Verde · Castanho · Verde</td><td>?</td></tr><tr><td>Laranja · Laranja · Verde · Vermelho · Vermelho</td><td>?</td></tr></tbody></table></div>', "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Cores</th><th>Valor</th></tr></thead><tbody><tr><td>Castanho · Preto · Castanho</td><td><b>100 Ω</b></td></tr><tr><td>Castanho · Preto · Vermelho</td><td><b>1 kΩ</b></td></tr><tr><td>Castanho · Preto · Laranja</td><td><b>10 kΩ</b></td></tr><tr><td>Vermelho · Violeta · Vermelho · Dourado</td><td><b>2,7 kΩ ± 5 %</b></td></tr><tr><td>Amarelo · Violeta · Amarelo · Prata</td><td><b>470 kΩ ± 10 %</b></td></tr><tr><td>Verde · Azul · Amarelo</td><td><b>560 kΩ</b></td></tr><tr><td>Verde · Castanho · Verde</td><td><b>5,1 MΩ</b></td></tr><tr><td>Laranja · Laranja · Verde · Vermelho · Vermelho</td><td><b>33,5 kΩ ± 2 %</b></td></tr></tbody></table></div>', "fig_q": "b_cores_tabela", "fig": "b_cores_tabela", "orig": "6007 · d. 75–76" }, { "tipo": "ex", "titulo": "indicar as cores", "enun": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Resistência</th><th>Sequência de cores</th></tr></thead><tbody><tr><td>a) 10 kΩ ± 5 %</td><td>?</td></tr><tr><td>b) 390 kΩ ± 10 %</td><td>?</td></tr><tr><td>c) 5,6 Ω ± 2 %</td><td>?</td></tr><tr><td>d) 715 Ω ± 1 %</td><td>?</td></tr><tr><td>e) 0,82 Ω ± 2 %</td><td>?</td></tr></tbody></table></div><p>Calculadora de apoio: mouser.pt — Resistor Color Code Calculator.</p>', "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Resistência</th><th>Sequência de cores</th></tr></thead><tbody><tr><td>a) 10 kΩ ± 5 %</td><td><b>castanho · preto · laranja · dourado</b></td></tr><tr><td>b) 390 kΩ ± 10 %</td><td><b>laranja · branco · amarelo · prateado</b></td></tr><tr><td>c) 5,6 Ω ± 2 %</td><td><b>verde · azul · dourado (×0,1) · vermelho</b></td></tr><tr><td>d) 715 Ω ± 1 %</td><td><b>violeta · castanho · verde · preto · castanho</b></td></tr><tr><td>e) 0,82 Ω ± 2 %</td><td><b>cinzento · vermelho · prateado (×0,01) · vermelho</b></td></tr></tbody></table></div>', "fig_q": "b_cores_tabela", "fig": "b_cores_tabela", "orig": "6007 · d. 77 (soluções acrescentadas)" }] }, { "id": "B2", "parte": "B", "uc": "UC01992", "cor": "#31854f", "titulo": "O circuito elétrico e os seus elementos", "topicos": ["Analogia: circuito hidráulico e circuito elétrico", "Noção de circuito; aberto e fechado", "Geradores e fontes de alimentação", "Aparelhos de proteção; defeitos", "Comando, medição e regulação", "Recetores"], "fig": "b_elementos", "orig": "6007 · d. 88–108", "realiz": "Montar e ensaiar um circuito; aplicar normas de segurança.", "obj": ["Identificar os elementos de um circuito e a sua função.", "Distinguir sobrecarga, curto-circuito e fuga de corrente."], "arranque": '<p>O que é preciso, no mínimo, para acender uma lâmpada?</p><p><span class="txt-muted">Pista: gerador, condutores, recetor… e um percurso fechado.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Circuito hidráulico e circuito elétrico", "badge": null, "html": "<p>A <b>bomba</b> mantém a diferença de nível entre os reservatórios; o <b>gerador</b> mantém a diferença de potencial aos seus terminais.</p><p>Fora do gerador, os eletrões deslocam-se do polo negativo para o positivo, através do recetor (o motor, como a turbina).</p>", "figs": ["b_hidraulico"], "orig": "6007 · d. 89–90" }, { "tipo": "slide", "titulo": "Noção de circuito elétrico", "badge": null, "html": "<p>Um circuito é constituído por um ou mais <b>geradores</b> que alimentam <b>recetores</b>, com a aparelhagem de <b>ligação, corte, comando, proteção e medida</b>, num percurso fechado.</p><ul><li><b>Aberto</b>: não há passagem de corrente (I = 0).</li><li><b>Fechado</b>: há passagem de corrente (I ≠ 0).</li></ul>", "figs": ["b_aberto_fechado"], "orig": "6007 · d. 91–92" }, { "tipo": "slide", "titulo": "Elementos de um circuito", "badge": null, "html": "", "figs": ["b_elementos"], "orig": "6007 · d. 93–94" }, { "tipo": "slide", "titulo": "Geradores e fontes de alimentação", "badge": null, "html": "<p>O <b>gerador</b> transforma outras formas de energia em energia elétrica, mantendo a tensão:</p><ul><li><b>eletrodinâmico (rotativo)</b>: mecânica → elétrica — dínamos (CC) e alternadores (CA);</li><li><b>eletroquímico</b>: química → elétrica — pilhas e baterias (só CC).</li></ul><p>No laboratório usa-se a <b>fonte de alimentação</b>: não é um gerador, mas alimenta os circuitos e permite regular a tensão de saída.</p>", "figs": ["b_ger_tipos", "b_fonte"], "orig": "6007 · d. 95–97" }, { "tipo": "slide", "titulo": "Aparelhos de proteção e defeitos", "badge": null, "html": "<p>Protegem o circuito (e as pessoas) quando há um defeito: <b>fusível</b>, <b>disjuntor</b> (magnetotérmico, diferencial), <b>relé térmico</b>…</p><ul><li><b>Sobrecarga</b>: aumento moderado e prolongado da corrente (motor de 10 A a absorver 13 A) → disjuntores.</li><li><b>Curto-circuito</b>: contacto acidental entre os condutores (+/− ou fase/neutro) → corrente muito elevada em pouco tempo → fusíveis e disjuntores magnetotérmicos.</li><li><b>Fuga de corrente</b>: defeito de isolamento — risco de choque.</li><li><b>Sobretensão</b>.</li></ul>", "figs": ["b_defeitos"], "orig": "6007 · d. 98–101" }, { "tipo": "slide", "titulo": "Curto-circuito e fuga de corrente", "badge": null, "html": "<p>No curto-circuito, a corrente passa praticamente toda entre P e Q e no recetor <b>I = 0</b>.</p><p>Na fuga, parte da corrente sai do circuito e pode escoar-se para a terra através de uma pessoa.</p>", "figs": ["b_curto", "b_fuga"], "orig": "6007 · d. 102–103" }, { "tipo": "slide", "titulo": "Comando, medição, regulação e recetores", "badge": null, "html": "<ul><li><b>Comando e corte</b>: interruptor, comutador de lustre e de escada, telerruptor, contactor, automático de escada.</li><li><b>Medição e contagem</b>: amperímetro (série), voltímetro (paralelo), ohmímetro, wattímetro, contador de energia, multímetro.</li><li><b>Regulação</b>: reóstatos potenciométricos — 3 terminais (1 e 3 fixos, 2 no cursor); usam-se como resistência fixa, reóstato ou potenciómetro.</li><li><b>Recetores</b>: aquecimento (ferro, torradeira), iluminação, força motriz (máquinas, ventiladores), eletroquímicos (acumuladores).</li></ul>", "figs": ["b_reostato"], "orig": "6007 · d. 104–108" }] }, { "id": "B3", "parte": "B", "uc": "UC01992", "cor": "#2e4a7d", "titulo": "Geradores e recetores", "topicos": ["Gerador e recetor: sentido da corrente", "Força eletromotriz e resistência interna", "Gerador em vazio e em carga", "Associação de geradores", "Recetores com força contraeletromotriz"], "fig": "b_ger_rec", "orig": "6007 · d. 127–143, 157–161 · 6008 · d. 3–8", "realiz": "Determinar tensões e correntes num circuito; selecionar componentes.", "obj": ["Aplicar U = E − r·I a um gerador real.", "Associar geradores em série e em paralelo.", "Reconhecer recetores com f.c.e.m."], "arranque": '<p>Quando é que uma bateria deixa de ser gerador e passa a ser recetor?</p><p><span class="txt-muted">Pista: pense no carregador do telemóvel.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Gerador ou recetor?", "badge": null, "html": "<ul><li><b>Gerador</b>: gera/transforma energia elétrica e fornece-a ao circuito; a corrente <b>sai pelo polo positivo</b>.</li><li><b>Recetor</b>: recebe a energia fornecida; a corrente <b>entra pelo polo positivo</b> e sai pelo negativo.</li><li>Com duas fontes em oposição, a de <b>maior f.e.m.</b> funciona como gerador; a de menor f.e.m. (corrente a sair pelo −) funciona como recetor.</li></ul>", "figs": ["b_ger_rec"], "orig": "6008 · d. 3–4, 7" }, { "tipo": "slide", "titulo": "Força eletromotriz e resistência interna", "badge": null, "html": '<p>A <b>f.e.m.</b> cria e mantém a ddp aos terminais; mede-se em <b>vazio</b> (I = 0): U = E.</p><p>Em carga, a tensão aos terminais é menor, devido à <b>resistência interna r<sub>i</sub></b> (eletrólito, nas pilhas; enrolamentos, nos dínamos) — perdas por efeito Joule.</p><div class="formula">ΔU = r<sub>i</sub>·I     U = E − r<sub>i</sub>·I     I = E / (R + r<sub>i</sub>)</div>', "figs": ["b_gerador_modelo", "b_gerador_curva"], "orig": "6007 · d. 128–133 · 6008 · d. 6, 8" }, { "tipo": "ex", "titulo": "geradores reais", "enun": "<ol><li>Um gerador de <b>12 V</b> fornece <b>0,8 A</b> com <b>10,9 V</b> aos terminais. Qual a resistência interna?</li><li>Uma bateria de <b>12 V / 0,1 Ω</b> alimenta um recetor com <b>5 A</b>. a) Queda de tensão interna? b) Tensão aos terminais? c) Resistência do recetor? d) Que resistência daria 11 V aos terminais?</li></ol>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>r = (E − U) / I</td><td>(12 − 10,9) / 0,8</td><td><b>1,375 Ω</b></td></tr><tr><td>2a)</td><td>ΔU = r · I</td><td>0,1 × 5</td><td><b>0,5 V</b></td></tr><tr><td>2b)</td><td>U = E − ΔU</td><td>12 − 0,5</td><td><b>11,5 V</b></td></tr><tr><td>2c)</td><td>R = U / I</td><td>11,5 / 5</td><td><b>2,3 Ω</b></td></tr><tr><td>2d)</td><td>I = (E − U)/r; R = U/I</td><td>1 / 0,1 = 10 A; 11 / 10</td><td><b>1,1 Ω</b></td></tr></tbody></table></div>', "fig_q": "b_gerador_modelo", "fig": "b_gerador_modelo", "orig": "6007 · d. 134–135" }, { "tipo": "slide", "titulo": "Associação de geradores", "badge": null, "html": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th></th><th>Série</th><th>Paralelo (iguais)</th></tr></thead><tbody><tr><td>Ligação</td><td>+ de um ao − do seguinte</td><td>todos os + juntos; todos os − juntos</td></tr><tr><td>Corrente</td><td>I<sub>t</sub> = I<sub>1</sub> = I<sub>2</sub> = …</td><td>I<sub>t</sub> = I<sub>1</sub> + I<sub>2</sub> + … = n·I</td></tr><tr><td>F.e.m.</td><td>E<sub>t</sub> = E<sub>1</sub> + E<sub>2</sub> + … = n·E</td><td>E<sub>t</sub> = E</td></tr><tr><td>Resist. interna</td><td>r<sub>t</sub> = r<sub>1</sub> + r<sub>2</sub> + … = n·r</td><td>r<sub>t</sub> = r / n</td></tr><tr><td>Objetivo</td><td>tensão mais elevada</td><td>corrente mais elevada</td></tr></tbody></table></div><p>A associação <b>mista</b> permite obter f.e.m. e corrente superiores às de um só gerador.</p>', "figs": ["b_assoc_ger"], "orig": "6007 · d. 136–140" }, { "tipo": "ex", "titulo": "4 pilhas de 1,5 V / 0,1 Ω", "enun": "<p>Dispõe de quatro pilhas iguais de <b>1,5 V</b> e resistência interna <b>0,1 Ω</b>.</p><ul><li>a) F.e.m. e resistência interna da associação em série?</li><li>b) E em paralelo?</li><li>c) Tensão aos terminais da associação em série, com 0,3 A?</li><li>d) Tensão aos terminais da associação em paralelo, com 0,5 A?</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>E<sub>t</sub> = n·E; r<sub>t</sub> = n·r</td><td>4 × 1,5; 4 × 0,1</td><td><b>6 V; 0,4 Ω</b></td></tr><tr><td>b)</td><td>E<sub>t</sub> = E; r<sub>t</sub> = r/n</td><td>1,5; 0,1 / 4</td><td><b>1,5 V; 0,025 Ω</b></td></tr><tr><td>c)</td><td>U = E<sub>t</sub> − r<sub>t</sub>·I</td><td>6 − 0,4 × 0,3</td><td><b>5,88 V</b></td></tr><tr><td>d)</td><td>U = E<sub>t</sub> − r<sub>t</sub>·I</td><td>1,5 − 0,025 × 0,5</td><td><b>1,49 V</b></td></tr></tbody></table></div>', "fig_q": "b_assoc_ger", "fig": "b_assoc_ger", "orig": "6007 · d. 141" }, { "tipo": "slide", "titulo": "Recetores com força contraeletromotriz", "badge": null, "html": `<p>Motores e acumuladores (em carga) têm uma <b>f.c.e.m. E'</b>, de sentido contrário ao movimento das cargas: a tensão aplicada tem de ser superior.</p><div class="formula">U = E' + r'·I        I = (U − E') / r'</div><div class="caixa caixa-ex"><div class="caixa-rot">Exemplo · Bateria E = 12,5 V, r = 0,05 Ω, I = 6 A</div><p>como <b>gerador</b>: U = 12,5 − 0,05 × 6 = <b>12,2 V</b></p><p>como <b>acumulador</b> (a carregar): U = 12,5 + 0,05 × 6 = <b>12,8 V</b></p></div>`, "figs": ["b_carga_bat"], "orig": "6007 · d. 143, 157–159" }, { "tipo": "ex", "titulo": "carregar uma bateria", "enun": "<p>Uma bateria com <b>E′ = 10 V</b> e <b>r′ = 0,2 Ω</b> é carregada por uma fonte de <b>12 V</b>.</p><ul><li>a) Qual a corrente de carga?</li><li>b) Qual a queda de tensão interna?</li><li>c) Que resistência acrescentar para limitar a corrente a 4 A?</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>I = (U − E′) / r′</td><td>(12 − 10) / 0,2</td><td><b>10 A</b></td></tr><tr><td>b)</td><td>ΔU = r′ · I</td><td>0,2 × 10</td><td><b>2 V</b></td></tr><tr><td>c)</td><td>r′ + R = (U − E′) / I</td><td>2 / 4 = 0,5 Ω; 0,5 − 0,2</td><td><b>R = 0,3 Ω</b></td></tr></tbody></table></div>', "fig_q": "b_carga_bat_q", "fig": "b_carga_bat", "orig": "6007 · d. 160–161" }] }, { "id": "B4", "parte": "B", "uc": "UC01992", "cor": "#8e44ad", "titulo": "Lei de Ohm generalizada", "topicos": ["Gerador e recetor no mesmo circuito", "Balanço de potências", "Generalização: ΣE, ΣE', ΣR", "Exercício: dínamo e motor"], "fig": "b_og_circ", "orig": "6008 · d. 5, 9–19", "realiz": "Aplicar a lei de Ohm generalizada a um circuito elétrico.", "obj": ["Aplicar I = (ΣE − ΣE′)/ΣR.", "Fazer o balanço de potências de gerador e recetor."], "arranque": '<p>Uma bateria de 12 V ligada a outra de 11 V: qual «ganha» e qual carrega?</p><p><span class="txt-muted">Pista: compare as f.e.m.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Gerador e recetor no mesmo circuito", "badge": null, "html": `<p>Aplica-se a circuitos com f.e.m. (E), f.c.e.m. (E') e recetores térmicos em série — uma só corrente.</p><ul><li>Gerador: U = E − r·I</li><li>Recetor: U = E' + r'·I</li></ul><p>Igualando: E − r·I = E' + r'·I →</p><div class="formula">I = (E − E') / (r + r')</div><p>Com E = 12 V, E' = 11 V, r = r' = 0,1 Ω: I = 1 / 0,2 = <b>5 A</b>; U = 12 − 0,5 = 11 + 0,5 = <b>11,5 V</b>.</p>`, "figs": ["b_og_circ"], "orig": "6008 · d. 5, 9–10, 13" }, { "tipo": "slide", "titulo": "Balanço de potências", "badge": null, "html": `<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th></th><th>Gerador</th><th>Recetor</th></tr></thead><tbody><tr><td>Potência total</td><td>P<sub>t</sub> = E·I</td><td>P<sub>t</sub> = U·I</td></tr><tr><td>Potência útil</td><td>P<sub>u</sub> = U·I</td><td>P<sub>u</sub> = E'·I</td></tr><tr><td>Potência dissipada</td><td>P<sub>d</sub> = r·I²</td><td>P<sub>d</sub> = r'·I²</td></tr></tbody></table></div><div class="formula">P<sub>t</sub> = P<sub>u</sub> + P<sub>d</sub></div>`, "figs": ["b_balanco"], "orig": "6008 · d. 11–12" }, { "tipo": "slide", "titulo": "Lei de Ohm generalizada", "badge": null, "html": `<p>Para um circuito com várias f.e.m., várias f.c.e.m. e várias resistências em série: as f.e.m. somam-se, as f.c.e.m. somam-se e as resistências somam-se.</p><div class="formula">I = (ΣE − ΣE') / ΣR</div><div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Resumo</th><th>Expressão</th></tr></thead><tbody><tr><td>Gerador</td><td>U = E − r·I</td></tr><tr><td>Recetor com f.c.e.m.</td><td>U = E' + r'·I</td></tr><tr><td>Recetor térmico</td><td>U = R·I</td></tr><tr><td>Generalizada</td><td>I = (ΣE − ΣE') / ΣR</td></tr></tbody></table></div>`, "figs": ["b_og_circ"], "orig": "6008 · d. 14–17" }, { "tipo": "ex", "titulo": "dínamo e motor", "enun": "<p>Um dínamo (<b>E = 226 V</b>, <b>r = 0,7 Ω</b>) alimenta um motor CC (<b>E′ = 220 V</b>, <b>r′ = 0,5 Ω</b>).</p><ul><li>a) Corrente no circuito?</li><li>b) Queda de tensão no dínamo?</li><li>c) Queda de tensão no motor?</li><li>d) Leitura do voltímetro?</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>I = (E − E′) / (r + r′)</td><td>(226 − 220) / 1,2</td><td><b>5 A</b></td></tr><tr><td>b)</td><td>ΔU = r · I</td><td>0,7 × 5</td><td><b>3,5 V</b></td></tr><tr><td>c)</td><td>ΔU′ = r′ · I</td><td>0,5 × 5</td><td><b>2,5 V</b></td></tr><tr><td>d)</td><td>U = E − r·I = E′ + r′·I</td><td>226 − 3,5 = 220 + 2,5</td><td><b>222,5 V</b></td></tr></tbody></table></div>', "fig_q": "b_dinamo_q", "fig": "b_dinamo", "orig": "6008 · d. 18–19" }] }, { "id": "B5", "parte": "B", "uc": "UC01992", "cor": "#d3451b", "titulo": "Associação de resistências", "topicos": ["Recetores em série, em paralelo e mistos", "Associação em série e aplicações", "Associação em paralelo", "Associação mista", "Potências nas associações"], "fig": "b_assoc_lamp", "orig": "6007 · d. 144–156, 179–182", "realiz": "Associação de resistências — série, paralela e mista; determinar tensões e correntes.", "obj": ["Calcular R<sub>t</sub>, correntes e tensões em série, paralelo e misto.", "Comparar potências dissipadas em série e em paralelo."], "arranque": '<p>Porque é que, em casa, as lâmpadas estão em paralelo e não em série?</p><p><span class="txt-muted">Pista: o que acontece às outras se uma fundir?</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Recetores em série, em paralelo e mistos", "badge": null, "html": "<ul><li><b>Série</b>: percorridos pela <b>mesma corrente</b>; cada um fica com uma tensão inferior à total. Se uma lâmpada fundir, as outras apagam.</li><li><b>Paralelo</b>: submetidos à <b>mesma tensão</b> (a da rede).</li><li><b>Misto</b>: série e paralelo em simultâneo.</li></ul>", "figs": ["b_assoc_lamp"], "orig": "6007 · d. 144–145" }, { "tipo": "slide", "titulo": "Associação em série", "badge": null, "html": '<ul><li>A corrente é a <b>mesma</b> em todas as resistências.</li><li>A tensão total <b>divide-se</b> pelas resistências: U = U<sub>1</sub> + U<sub>2</sub> + …</li><li>R<sub>t</sub> = R<sub>1</sub> + R<sub>2</sub> + … ; U = R<sub>t</sub>·I</li><li>As tensões parciais são <b>proporcionais</b> às resistências.</li></ul><div class="caixa caixa-nota"><div class="caixa-rot">Atenção</div><p>O diapositivo original dizia «a tensão total aplicada é a mesma em todas as resistências» — gralha: é a <b>corrente</b> que é a mesma.</p></div>', "figs": ["b_serie"], "orig": "6007 · d. 146–147" }, { "tipo": "slide", "titulo": "Aplicações da associação em série", "badge": null, "html": '<ul><li><b>Extensão do campo de medida de um voltímetro</b>: uma resistência em série igual à resistência interna do voltímetro duplica o alcance (250 V → 500 V).</li><li><b>Divisores de tensão e potenciómetros</b>: obter uma tensão menor (12 V → 8 V + 4 V).</li></ul><div class="formula">U<sub>1</sub> = (R<sub>1</sub> / R<sub>t</sub>) · U       U<sub>2</sub> = (R<sub>2</sub> / R<sub>t</sub>) · U</div>', "figs": ["b_div_610"], "orig": "6007 · d. 148" }, { "tipo": "ex", "titulo": "associação em série", "enun": "<ol><li>Três resistências de <b>6 Ω</b>, <b>9 Ω</b> e <b>15 Ω</b> em série a <b>24 V</b>: R<sub>t</sub>, corrente e tensão em cada uma.</li><li>Quatro resistências iguais em série a <b>48 V</b> têm R<sub>t</sub> = <b>30 Ω</b>: valor de cada uma e tensão aos seus terminais.</li></ol>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>R<sub>t</sub> = ΣR</td><td>6 + 9 + 15</td><td><b>30 Ω</b></td></tr><tr><td>1</td><td>I = U / R<sub>t</sub></td><td>24 / 30</td><td><b>0,8 A</b></td></tr><tr><td>1</td><td>U<sub>i</sub> = R<sub>i</sub> · I</td><td>6·0,8; 9·0,8; 15·0,8</td><td><b>4,8 · 7,2 · 12 V</b></td></tr><tr><td>2</td><td>R = R<sub>t</sub> / n</td><td>30 / 4</td><td><b>7,5 Ω</b></td></tr><tr><td>2</td><td>U<sub>i</sub> = U / n</td><td>48 / 4</td><td><b>12 V</b></td></tr></tbody></table></div>', "fig_q": "b_serie_q", "fig": "b_serie", "orig": "6007 · d. 149–150" }, { "tipo": "slide", "titulo": "Associação em paralelo", "badge": null, "html": '<ul><li>A tensão é <b>igual</b> em todas as resistências (A e B são os <b>nós</b>; os percursos entre eles, os <b>ramos</b>).</li><li>A corrente total é a <b>soma</b>: I = I<sub>1</sub> + I<sub>2</sub> + … (divisor de corrente).</li><li>R<sub>t</sub> é sempre <b>menor</b> do que a menor das resistências.</li></ul><div class="formula">1/R<sub>t</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + …    duas: R<sub>t</sub> = R<sub>1</sub>R<sub>2</sub>/(R<sub>1</sub>+R<sub>2</sub>)    n iguais: R/n</div>', "figs": ["b_paralelo"], "orig": "6007 · d. 151–153" }, { "tipo": "ex", "titulo": "paralelo 20 Ω, 30 Ω e 60 Ω a 24 V", "enun": "<p>Três resistências de <b>20 Ω</b>, <b>30 Ω</b> e <b>60 Ω</b> estão ligadas em paralelo a <b>24 V</b>.</p><ul><li>a) Resistência equivalente?</li><li>b) Corrente em cada resistência?</li><li>c) Corrente total?</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>1/R<sub>t</sub> = Σ 1/R<sub>i</sub></td><td>1/20 + 1/30 + 1/60 = 6/60</td><td><b>10 Ω</b></td></tr><tr><td>b)</td><td>I<sub>i</sub> = U / R<sub>i</sub></td><td>24/20; 24/30; 24/60</td><td><b>1,2 · 0,8 · 0,4 A</b></td></tr><tr><td>c)</td><td>I = Σ I<sub>i</sub></td><td>1,2 + 0,8 + 0,4 (= 24/10 ✓)</td><td><b>2,4 A</b></td></tr></tbody></table></div>', "fig_q": "b_paralelo_q", "fig": "b_paralelo", "orig": "6007 · d. 154" }, { "tipo": "ex", "titulo": "associação mista", "enun": "<p>R1 = 8 Ω, R2 = 6 Ω, R3 = 4 Ω, R4 = 5 Ω, U = 20 V (ver esquema).</p><ul><li>a) Resistência equivalente?</li><li>b) Leitura do amperímetro?</li><li>c) Tensão em R1 e no paralelo (leitura do voltímetro)?</li><li>d) Correntes em R2, R3 e R4?</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>R<sub>s</sub> = R2 + R3; R<sub>p</sub> = R<sub>s</sub>//R4</td><td>6 + 4 = 10; 10·5/15</td><td><b>R<sub>t</sub> = 11,33 Ω</b></td></tr><tr><td>b)</td><td>I = U / R<sub>t</sub></td><td>20 / 11,33</td><td><b>1,76 A</b></td></tr><tr><td>c)</td><td>U<sub>1</sub> = R1·I; U<sub>p</sub> = U − U<sub>1</sub></td><td>8 × 1,76; 20 − 14,1</td><td><b>14,1 V; 5,9 V</b></td></tr><tr><td>d)</td><td>I = U<sub>p</sub> / R</td><td>5,9/10; 5,9/5</td><td><b>0,59 A; 1,18 A</b></td></tr></tbody></table></div>', "fig_q": "b_misto_q", "fig": "b_misto", "orig": "6007 · d. 155–156" }, { "tipo": "ex", "titulo": "potências em série e em paralelo", "enun": "<p>Duas resistências de <b>30 Ω</b> e <b>50 Ω</b> são ligadas a <b>24 V</b>, primeiro em <b>série</b> e depois em <b>paralelo</b>.</p><ul><li>a) Correntes em cada caso?</li><li>b) Potência em cada resistência e potência total?</li><li>c) Energia consumida em ¾ h?</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th></th><th>Série</th><th>Paralelo</th></tr></thead><tbody><tr><td>Correntes</td><td>I = 24/80 = <b>0,3 A</b></td><td>I<sub>1</sub> = <b>0,8 A</b>; I<sub>2</sub> = <b>0,48 A</b>; I = <b>1,28 A</b></td></tr><tr><td>P<sub>1</sub>; P<sub>2</sub></td><td><b>2,7 W; 4,5 W</b></td><td><b>19,2 W; 11,52 W</b></td></tr><tr><td>P total</td><td><b>7,2 W</b></td><td><b>30,72 W</b></td></tr><tr><td>Energia em ¾ h</td><td><b>5,4 Wh</b></td><td><b>23,04 Wh</b></td></tr></tbody></table></div><p>Em paralelo, cada resistência fica com os 24 V: dissipa-se muito mais potência.</p>', "fig_q": null, "fig": "b_pot_serpar", "orig": "6007 · d. 179–182" }] }, { "id": "B6", "parte": "B", "uc": "UC01992", "cor": "#b35e0b", "titulo": "Divisores de tensão e de corrente", "topicos": ["Divisor de tensão: equação geral", "Aplicação com LDR", "Divisor de tensão com carga: dimensionamento", "Valores normalizados", "O «rádio de pilha»", "Divisor de corrente"], "fig": "b_div_610", "orig": "6008 · d. 45–70 · 6007 · d. 148", "realiz": "Dimensionar um circuito com base em especificação fornecida.", "obj": ["Aplicar as equações dos divisores de tensão e de corrente.", "Dimensionar um divisor com carga e normalizar valores (E12/E24)."], "arranque": '<p>Como obter 6 V a partir de uma fonte de 10 V, só com resistências?</p><p><span class="txt-muted">Pista: a tensão divide-se pelas resistências em série.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Divisor de tensão", "badge": null, "html": '<p>Numa associação em série, a tensão da fonte <b>subdivide-se</b> pelas resistências, proporcionalmente ao valor de cada uma.</p><p>Serve para fornecer parte da tensão a um componente ou circuito — a <b>carga</b> (R<sub>L</sub>): p. ex. 6 V numa lâmpada a partir de 10 V.</p><p>V<sub>i</sub> = R<sub>i</sub>·I e I = V<sub>t</sub>/R<sub>eq</sub> →</p><div class="formula">V<sub>i</sub> = (R<sub>i</sub> / R<sub>eq</sub>) · V<sub>t</sub></div>', "figs": ["b_div_610"], "orig": "6008 · d. 46–50" }, { "tipo": "slide", "titulo": "Prática: 10 kΩ e 3,9 kΩ a 6 V", "badge": "exemplo", "html": '<div class="formula">V<sub>1</sub> = 6 × 10 000 / 13 900 = <b>4,32 V</b></div><div class="formula">V<sub>2</sub> = 6 × 3900 / 13 900 = <b>1,68 V</b></div><p>O Multisim confirma: 4,32 V + 1,68 V = 6 V.</p>', "figs": ["b_div_610"], "orig": "6008 · d. 51–52" }, { "tipo": "ex", "titulo": "divisor com 4 resistências", "enun": "<p>Aplicam-se <b>10 V</b> a quatro resistências em série: R1 = 18 Ω, R2 = 12 Ω, R3 = 36 Ω, R4 = 24 Ω. Calcule a tensão em cada uma pela equação do divisor.</p>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>R<sub>eq</sub> = ΣR</td><td>18 + 12 + 36 + 24</td><td><b>90 Ω</b></td></tr><tr><td>2</td><td>V<sub>i</sub> = (R<sub>i</sub>/R<sub>eq</sub>)·V</td><td>10·18/90; 10·12/90</td><td><b>2,00 V; 1,33 V</b></td></tr><tr><td>3</td><td>V<sub>i</sub> = (R<sub>i</sub>/R<sub>eq</sub>)·V</td><td>10·36/90; 10·24/90</td><td><b>4,00 V; 2,67 V</b></td></tr></tbody></table></div>', "fig_q": "b_div_4R_q", "fig": "b_div_4R", "orig": "6008 · d. 62" }, { "tipo": "slide", "titulo": "Aplicação: divisor com LDR", "badge": null, "html": "<p>Substituindo R2 por um <b>LDR</b> (500 Ω com luz; 200 kΩ na sombra), com R1 = 10 kΩ:</p><ul><li>Com luz: V<sub>out</sub> = V<sub>in</sub> × 0,5/10,5 = <b>0,048·V<sub>in</sub></b> (baixa)</li><li>Na sombra: V<sub>out</sub> = V<sub>in</sub> × 200/210 = <b>0,952·V<sub>in</sub></b> (alta)</li><li>Trocando R1 com o LDR, obtém-se o efeito contrário.</li></ul>", "figs": ["b_ldr", "b_ldr_graf"], "orig": "6008 · d. 53–54" }, { "tipo": "slide", "titulo": "Divisor de tensão com carga", "badge": "exemplo", "html": "<p>A carga fica sempre em <b>paralelo</b> com uma das resistências e altera a resistência total e as tensões: tem de ser considerada no cálculo.</p><p>Dados: tensão de entrada, tensão na carga e corrente de carga. Exemplo: lâmpada de <b>6 V – 0,5 W</b> a partir de <b>10 V</b>.</p>", "figs": ["b_div_lamp"], "orig": "6008 · d. 55–57" }, { "tipo": "slide", "titulo": "Divisor com carga — dimensionamento", "badge": "solucao", "html": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>I<sub>L</sub> = P / V</td><td>0,5 / 6</td><td><b>83,3 mA</b></td></tr><tr><td>2</td><td>I<sub>R2</sub> = 10 % de I<sub>L</sub>; R2 = V / I</td><td>6 / 0,00833</td><td><b>720 Ω</b> (750 Ω)</td></tr><tr><td>3</td><td>V<sub>R1</sub> = V − V<sub>L</sub></td><td>10 − 6</td><td>4 V</td></tr><tr><td>4</td><td>I<sub>R1</sub> = I<sub>R2</sub> + I<sub>L</sub>; R1 = V / I</td><td>4 / 0,0917</td><td><b>43,6 Ω</b> (44 Ω)</td></tr><tr><td>5</td><td>P<sub>R1</sub> = V · I</td><td>4 × 0,0917</td><td>0,37 W → <b>0,5 W</b></td></tr></tbody></table></div><p>O Multisim mede <b>5,99 V</b> na lâmpada.</p>', "figs": [], "orig": "6008 · d. 57–60" }, { "tipo": "slide", "titulo": "Padronização dos valores", "badge": null, "html": '<p>Os valores calculados raramente coincidem com os valores comerciais: escolhe-se o <b>valor normalizado mais próximo</b> e recalcula-se.</p><div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Série</th><th>Valores (× 10<sup>n</sup>)</th></tr></thead><tbody><tr><td>E12 (±10 %)</td><td>1,0 · 1,2 · 1,5 · 1,8 · 2,2 · 2,7 · 3,3 · 3,9 · 4,7 · 5,6 · 6,8 · 8,2</td></tr><tr><td>E24 (±5 %)</td><td>E12 + 1,1 · 1,3 · 1,6 · 2,0 · 2,4 · 3,0 · 3,6 · 4,3 · 5,1 · 6,2 · 7,5 · 9,1</td></tr></tbody></table></div>', "figs": [], "orig": "6008 · d. 61" }, { "tipo": "slide", "titulo": "Exemplo prático: o «rádio de pilha»", "badge": "exemplo", "html": "<p>Um rádio antigo funciona com uma pilha de 1,5 V e consome 10 mA. Só temos uma bateria de 9 V… e a final da Liga dos Campeões está a começar!</p><ol><li>Resistência do rádio: R = 1,5/0,010 = <b>150 Ω</b></li><li>R2: 1,5 V e corrente 10 vezes menor (1 mA) → R2 = <b>1500 Ω</b></li><li>R1: 7,5 V e 10 + 1 = 11 mA → R1 = 7,5/0,011 = <b>681,8 Ω</b> (680 Ω)</li></ol>", "figs": ["b_radio"], "orig": "6008 · d. 63–65" }, { "tipo": "slide", "titulo": "Divisor de corrente", "badge": null, "html": '<p>Associação em paralelo: a corrente total divide-se pelas resistências, <b>na razão inversa</b> do seu valor.</p><p>I<sub>i</sub> = E/R<sub>i</sub> e E = R<sub>eq</sub>·I →</p><div class="formula">I<sub>i</sub> = (R<sub>eq</sub> / R<sub>i</sub>) · I        duas: I<sub>1</sub> = I · R<sub>2</sub>/(R<sub>1</sub>+R<sub>2</sub>)</div><p>Prática (10 kΩ // 3,9 kΩ a 6 V): R<sub>eq</sub> = 2,81 kΩ; I = 6/2,81 = <b>2,14 mA</b>; I<sub>1</sub> = <b>0,6 mA</b>; I<sub>2</sub> = <b>1,54 mA</b>.</p>', "figs": ["b_div_cor"], "orig": "6008 · d. 66–69 (unidades corrigidas: mA)" }, { "tipo": "ex", "titulo": "divisor de corrente", "enun": "<p>Duas resistências em paralelo, <b>18 kΩ</b> e <b>36 kΩ</b>, são percorridas por uma corrente total de <b>600 mA</b>. Calcule a corrente em cada uma.</p>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>I<sub>1</sub> = I · R<sub>2</sub>/(R<sub>1</sub>+R<sub>2</sub>)</td><td>600 × 36/54</td><td><b>400 mA</b></td></tr><tr><td>2</td><td>I<sub>2</sub> = I · R<sub>1</sub>/(R<sub>1</sub>+R<sub>2</sub>)</td><td>600 × 18/54</td><td><b>200 mA</b></td></tr></tbody></table></div><p>A resistência menor leva a corrente maior (400 + 200 = 600 mA ✓).</p>', "fig_q": null, "fig": "b_div_cor", "orig": "6008 · d. 70 (solução acrescentada)" }] }, { "id": "B7", "parte": "B", "uc": "UC01992", "cor": "#00897b", "titulo": "Redes elétricas e leis de Kirchhoff", "topicos": ["Nós, ramos e malhas", "1.ª lei: lei dos nós (LKC)", "2.ª lei: lei das malhas (LKT)", "Procedimento de aplicação", "Exemplo e exercício resolvidos"], "fig": "b_rede", "orig": "6008 · d. 20–44", "realiz": "Aplicar as leis de Kirchhoff a um circuito para determinação de tensões e correntes.", "obj": ["Identificar nós, ramos e malhas.", "Escrever e resolver as equações de Kirchhoff.", "Interpretar uma corrente negativa."], "arranque": '<p>Numa rede com duas fontes, como saber o sentido da corrente em cada ramo?</p><p><span class="txt-muted">Pista: arbitra-se… e o sinal do resultado decide.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Redes elétricas", "badge": null, "html": "<p>Gustav Robert Kirchhoff (1824–1887), físico alemão. Redes: circuitos com várias malhas, em que há <b>mais do que uma corrente</b>.</p><ul><li><b>Nós</b>: pontos onde se ligam 3 ou mais condutores.</li><li><b>Ramos</b>: percursos entre dois nós — cada ramo tem a sua corrente.</li><li><b>Malhas</b>: percursos fechados formados por ramos.</li></ul><p>Métodos de análise: <b>leis de Kirchhoff</b>, <b>teorema da sobreposição</b>, <b>teorema de Thévenin</b>.</p>", "figs": ["b_rede"], "orig": "6008 · d. 21–24" }, { "tipo": "slide", "titulo": "As duas leis de Kirchhoff", "badge": null, "html": '<div class="caixa caixa-chave"><div class="caixa-rot">Ideia-chave · 1.ª lei — lei dos nós (LKC)</div><p>A soma das correntes que <b>convergem</b> num nó é igual à soma das que dele <b>divergem</b>.</p><div class="formula">ΣI<sub>entram</sub> = ΣI<sub>saem</sub></div></div><div class="caixa caixa-chave"><div class="caixa-rot">Ideia-chave · 2.ª lei — lei das malhas (LKT)</div><p>Ao longo de uma malha, a soma algébrica das f.e.m. é igual à soma algébrica das quedas de tensão.</p><div class="formula">ΣE = Σ(R·I)</div></div>', "figs": ["b_nos"], "orig": "6008 · d. 26–27" }, { "tipo": "slide", "titulo": "Procedimento de aplicação", "badge": null, "html": "<ol><li>Arbitrar o sentido de cada corrente e assinalá-lo com uma seta.</li><li>Marcar as polaridades nas resistências de acordo com a corrente (+ por onde entra).</li><li>Marcar (+) e (−) nas f.e.m., pelos polos dos geradores.</li><li>Arbitrar um sentido de circulação em cada malha (horário ou anti-horário).</li><li>Equações: pela lei dos nós, <b>n.º de nós − 1</b>; as restantes pela lei das malhas (malhas com pelo menos um ramo próprio).</li><li>Resolver o sistema. Um valor <b>negativo</b> (p. ex. −0,062 A) significa apenas que o sentido real é o contrário do arbitrado.</li></ol>", "figs": ["b_kir_fluxo"], "orig": "6008 · d. 28–33" }, { "tipo": "slide", "titulo": "Exemplo: 3 correntes, 3 equações", "badge": "exemplo", "html": '<p>E1 = 12 V, E2 = 20 V, R1 = 30 Ω, R2 = 100 Ω, R3 = 50 Ω. Dois nós → 1 equação de nós; duas malhas → 2 equações.</p><div class="formula">I<sub>2</sub> = I<sub>1</sub> + I<sub>3</sub></div><div class="formula">M1: 50·I<sub>3</sub> − 30·I<sub>1</sub> = 12</div><div class="formula">M2: 100·I<sub>2</sub> + 50·I<sub>3</sub> = 20</div>', "figs": ["b_kir1"], "orig": "6008 · d. 31–35" }, { "tipo": "slide", "titulo": "Resolução: 3 correntes, 3 equações", "badge": "solucao", "html": `<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>I<sub>2</sub> = I<sub>1</sub> + I<sub>3</sub> em M2</td><td>100·(I<sub>1</sub> + I<sub>3</sub>) + 50·I<sub>3</sub> = 20</td><td>100·I<sub>1</sub> + 150·I<sub>3</sub> = 20</td></tr><tr><td>2</td><td>Isolar I<sub>1</sub> em M1</td><td>−30·I<sub>1</sub> + 50·I<sub>3</sub> = 12</td><td>I<sub>1</sub> = (50·I<sub>3</sub> − 12)/30</td></tr><tr><td>3</td><td>Substituir (×30)</td><td>100·(50·I<sub>3</sub> − 12) + 4500·I<sub>3</sub> = 600 → 5000·I<sub>3</sub> − 1200 + 4500·I<sub>3</sub> = 600</td><td>9500·I<sub>3</sub> = 1800</td></tr><tr><td>4</td><td>I<sub>3</sub> = 1800 / 9500</td><td>—</td><td><b>I<sub>3</sub> = 0,189 A</b></td></tr><tr><td>5</td><td>I<sub>1</sub> = (50·I<sub>3</sub> − 12)/30</td><td>(50 × 0,189 − 12) ÷ 30 = (9,47 − 12) ÷ 30</td><td><b>I<sub>1</sub> = −0,084 A</b></td></tr><tr><td>6</td><td>I<sub>2</sub> = I<sub>1</sub> + I<sub>3</sub></td><td>−0,084 + 0,189</td><td><b>I<sub>2</sub> = 0,105 A</b></td></tr><tr><td>7</td><td>Verificação: V<sub>AB</sub> = R3·I<sub>3</sub> = E1 + R1·I<sub>1</sub></td><td>50 × 0,189 = 9,47 V; 12 + 30 × (−0,084) = 9,47 V</td><td>✓</td></tr></tbody></table></div><p class='small mt-2'>I<sub>1</sub> negativa: o sentido real da corrente em E1 é o contrário do arbitrado (E1 está a receber energia).</p>`, "figs": ["b_kir1"], "orig": "6008 · d. 36–39 (valores calculados)" }, { "tipo": "slide", "titulo": "Exercício: rede com 4 fontes", "badge": "exercicio", "html": '<p>V1 = 10 V, V2 = 3,5 V, V3 = 13 V, V4 = 14 V; R1 = 2 Ω, R2 = 3 Ω, R3 = 4 Ω, R4 = 1 Ω.</p><div class="formula">(I) I<sub>1</sub> = I<sub>2</sub> + I<sub>3</sub></div><div class="formula">(II) ABCDA: 2·I<sub>1</sub> + 3·I<sub>2</sub> + 3 = 0</div><div class="formula">(III) BEFCB: 5·I<sub>3</sub> − 3·I<sub>2</sub> − 23,5 = 0</div>', "figs": ["b_kir2"], "orig": "6008 · d. 40" }, { "tipo": "slide", "titulo": "Resolução: rede com 4 fontes", "badge": "solucao", "html": `<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>(I) em (II): 2·(I<sub>2</sub> + I<sub>3</sub>) + 3·I<sub>2</sub> + 3 = 0</td><td>2·I<sub>2</sub> + 2·I<sub>3</sub> + 3·I<sub>2</sub> + 3 = 0</td><td>5·I<sub>2</sub> + 2·I<sub>3</sub> + 3 = 0 (II′)</td></tr><tr><td>2</td><td>(II′) × 3</td><td>15·I<sub>2</sub> + 6·I<sub>3</sub> + 9 = 0</td><td>—</td></tr><tr><td>3</td><td>(III) × 5</td><td>−15·I<sub>2</sub> + 25·I<sub>3</sub> − 117,5 = 0</td><td>—</td></tr><tr><td>4</td><td>Somar (2) + (3)</td><td>31·I<sub>3</sub> − 108,5 = 0 → I<sub>3</sub> = 108,5 ÷ 31</td><td><b>I<sub>3</sub> = 3,5 A</b></td></tr><tr><td>5</td><td>Em (III): 5·I<sub>3</sub> − 3·I<sub>2</sub> − 23,5 = 0</td><td>17,5 − 3·I<sub>2</sub> − 23,5 = 0 → −3·I<sub>2</sub> = 6</td><td><b>I<sub>2</sub> = −2 A</b></td></tr><tr><td>6</td><td>Em (I): I<sub>1</sub> = I<sub>2</sub> + I<sub>3</sub></td><td>−2 + 3,5</td><td><b>I<sub>1</sub> = 1,5 A</b></td></tr></tbody></table></div><p class='small mt-2'>I<sub>2</sub> negativa: sentido contrário ao arbitrado. O Multisim confirma 1,5 A · −2 A · 3,5 A (Parte C).</p>`, "figs": ["c_kir2_sim"], "orig": "6008 · d. 41–44" }] }, { "id": "B8", "parte": "B", "uc": "UC01992", "cor": "#6a4c93", "titulo": "Teorema da sobreposição", "topicos": ["Enunciado", "Aplicação: malha com dois geradores", "Comparação com Kirchhoff", "Exercícios"], "fig": "b_sob_passos", "orig": "6008 · d. 71–82", "realiz": "Aplicar o teorema da sobreposição a um circuito para determinação de tensões e correntes.", "obj": ["Enunciar o teorema da sobreposição.", "Resolver uma malha com dois geradores e comparar com Kirchhoff."], "arranque": '<p>Se duas fontes atuam no mesmo circuito, podemos estudar cada uma separadamente?</p><p><span class="txt-muted">Pista: e depois somar os efeitos?</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Teorema da sobreposição", "badge": null, "html": '<div class="caixa caixa-chave"><div class="caixa-rot">Ideia-chave</div><p>«Numa rede elétrica com vários geradores de tensão, a corrente em qualquer ramo é igual à <b>soma algébrica</b> das correntes produzidas por cada gerador a funcionar <b>isoladamente</b>, substituindo os restantes pelas suas <b>resistências internas</b>.»</p></div><p>Nas redes simples evita-se resolver um sistema de equações.</p>', "figs": ["b_sob_passos"], "orig": "6008 · d. 72" }, { "tipo": "slide", "titulo": "Aplicação: dois geradores em oposição", "badge": "exemplo", "html": `<p>E1 = 9 V, E2 = 6 V, R1 = 1 kΩ, r<sub>i1</sub> = r<sub>i2</sub> = 1 Ω. Cada gerador atua sozinho (o outro fica só com a resistência interna); as correntes têm sentidos contrários e subtraem-se.</p><div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>Só E1: I<sub>1</sub> = E1 / (r<sub>i1</sub> + R1 + r<sub>i2</sub>)</td><td>9 ÷ (1 + 1000 + 1) = 9 ÷ 1002</td><td><b>8,98 mA</b></td></tr><tr><td>2</td><td>Só E2: I<sub>2</sub> = E2 / (r<sub>i1</sub> + R1 + r<sub>i2</sub>)</td><td>6 ÷ 1002</td><td><b>5,99 mA</b></td></tr><tr><td>3</td><td>Sobreposição: I<sub>R1</sub> = I<sub>1</sub> − I<sub>2</sub></td><td>8,98 − 5,99</td><td><b>2,99 mA</b></td></tr><tr><td>4</td><td>Verificação (Ohm generalizada): I = (E1 − E2)/ΣR</td><td>3 ÷ 1002</td><td>2,99 mA ✓</td></tr></tbody></table></div><div class='caixa caixa-nota'><div class='caixa-rot'>Atenção</div><p>O original indicava I<sub>2</sub> = 6,45 mA e I<sub>R1</sub> = 2,53 mA — corrigido (6/1002 = 5,99 mA).</p></div>`, "figs": ["b_sob1"], "orig": "6008 · d. 73–75" }, { "tipo": "ex", "titulo": "12 V e 9 V em oposição", "enun": "<p>E1 = 12 V; E2 = 9 V; r<sub>i1</sub> = 0,3 Ω; r<sub>i2</sub> = 0,2 Ω; R1 = 6 Ω (geradores em oposição).</p><ul><li>a) Corrente na malha, pela 2.ª lei de Kirchhoff.</li><li>b) Tensões U<sub>1</sub>, U<sub>2</sub> e U<sub>3</sub>.</li><li>c) Confirme a corrente pelo teorema da sobreposição.</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>I = (E1 − E2) / ΣR</td><td>3 / 6,5</td><td><b>0,462 A</b></td></tr><tr><td>b)</td><td>U<sub>1</sub> = E1 − r<sub>i1</sub>·I</td><td>12 − 0,3 × 0,462</td><td><b>11,86 V</b></td></tr><tr><td>b)</td><td>U<sub>2</sub> = E2 + r<sub>i2</sub>·I</td><td>9 + 0,2 × 0,462</td><td><b>9,09 V</b></td></tr><tr><td>b)</td><td>U<sub>3</sub> = R1·I</td><td>6 × 0,462</td><td><b>2,77 V</b></td></tr><tr><td>c)</td><td>I = I<sub>1</sub> − I<sub>2</sub></td><td>12/6,5 − 9/6,5</td><td><b>0,462 A</b> ✓</td></tr></tbody></table></div>', "fig_q": "b_sob2_q", "fig": "b_sob2", "orig": "6008 · d. 76–79" }, { "tipo": "ex", "titulo": "6 V e 4,5 V no mesmo sentido", "enun": "<p>E1 = 6 V; E2 = 4,5 V; r<sub>1</sub> = 0,2 Ω; r<sub>2</sub> = 0,1 Ω; R3 = 5 Ω; R4 = 6 Ω. As duas fontes atuam no <b>mesmo sentido</b>.</p><ul><li>a) Corrente pela sobreposição.</li><li>b) Tensões em R3 e R4.</li><li>c) Tensões aos terminais das fontes.</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>I = E1/ΣR + E2/ΣR</td><td>6/11,3 + 4,5/11,3</td><td><b>0,929 A</b></td></tr><tr><td>b)</td><td>U = R · I</td><td>5 × 0,929; 6 × 0,929</td><td><b>4,65 V; 5,58 V</b></td></tr><tr><td>c)</td><td>U = E − r · I</td><td>6 − 0,186; 4,5 − 0,093</td><td><b>5,81 V; 4,41 V</b></td></tr></tbody></table></div><p>Valores iguais aos do Multisim (929 mA; 4,646 V; 5,575 V; 5,814 V; 4,407 V).</p>', "fig_q": "b_sob3_q", "fig": "b_sob3", "orig": "6008 · d. 80–82" }] }, { "id": "B9", "parte": "B", "uc": "UC01992", "cor": "#d1495b", "titulo": "Teorema de Thévenin", "topicos": ["Enunciado e gerador equivalente", "Os quatro passos", "Exemplo resolvido"], "fig": "b_thev_conceito", "orig": "6008 · d. 83–93", "realiz": "Aplicar o teorema de Thévenin a um circuito para determinação de tensões e correntes.", "obj": ["Determinar E<sub>TH</sub> e R<sub>TH</sub> entre dois terminais.", "Calcular a corrente num ramo pelo equivalente de Thévenin."], "arranque": '<p>Como «simplificar» um circuito complicado visto a partir de dois terminais?</p><p><span class="txt-muted">Pista: qualquer circuito linear parece uma pilha com resistência interna.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Teorema de Thévenin", "badge": null, "html": '<p>Usa-se para obter a corrente ou a tensão <b>num só componente</b>, sem calcular os restantes.</p><div class="caixa caixa-chave"><div class="caixa-rot">Ideia-chave</div><p>«Removendo uma parte de um circuito a partir de dois terminais A e B, o que resta equivale a um <b>gerador</b> cuja f.e.m. E<sub>TH</sub> é a tensão entre A e B (abertos) e cuja resistência interna R<sub>TH</sub> é a resistência entre A e B com os geradores substituídos pelas suas resistências internas.»</p></div>', "figs": ["b_thev_conceito"], "orig": "6008 · d. 84–87" }, { "tipo": "slide", "titulo": "Os quatro passos", "badge": null, "html": "<ol><li>Determinar a <b>resistência equivalente de Thévenin</b> (R<sub>TH</sub>).</li><li>Determinar a <b>tensão equivalente de Thévenin</b> (E<sub>TH</sub>).</li><li>Calcular a corrente na resistência de interesse (R<sub>L</sub>) pela lei de Ohm.</li><li>Calcular a potência dissipada nessa resistência.</li></ol>", "figs": ["b_thev_conceito"], "orig": "6008 · d. 88" }, { "tipo": "slide", "titulo": "Exemplo: calcular I2", "badge": "exemplo", "html": "<p>«Abre-se» o circuito entre A e B (o ramo de R2 é desligado), obtém-se E<sub>TH</sub> e R<sub>TH</sub> e volta a ligar-se o ramo ao gerador equivalente.</p>", "figs": ["b_thev_orig", "b_thev_eth"], "orig": "6008 · d. 89–91" }, { "tipo": "slide", "titulo": "Resolução: calcular I2", "badge": "solucao", "html": '<p>Circuito: E1 = 10 V; resistências de 5 Ω e 1 Ω em série até A; R3 = 10 Ω entre A e B; ramo de R2 = 2 Ω, 1 Ω e E2 = 5 V entre A e B.</p><div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>Retirar o ramo de R2; corrente na malha de E1: I = E1 / (5 + 1 + R3)</td><td>10 ÷ (5 + 1 + 10) = 10 ÷ 16</td><td>0,625 A</td></tr><tr><td>2</td><td>E<sub>TH</sub> = U<sub>AB</sub> = R3 · I</td><td>10 × 0,625</td><td><b>E<sub>TH</sub> = 6,25 V</b></td></tr><tr><td>3</td><td>E1 em curto: R<sub>TH</sub> = R3 // (5 + 1)</td><td>10 × 6 ÷ (10 + 6) = 60 ÷ 16</td><td><b>R<sub>TH</sub> = 3,75 Ω</b></td></tr><tr><td>4</td><td>Malha do equivalente com o ramo de R2: I<sub>2</sub> = (E<sub>TH</sub> − E2) / (R<sub>TH</sub> + R2 + 1)</td><td>(6,25 − 5) ÷ (3,75 + 2 + 1) = 1,25 ÷ 6,75</td><td><b>I<sub>2</sub> = 0,185 A</b></td></tr></tbody></table></div>', "figs": ["b_thev_rth", "b_thev_eq"], "orig": "6008 · d. 92–93" }] }, { "id": "B10", "parte": "B", "uc": "UC01992", "cor": "#31854f", "titulo": "Condensador em corrente contínua", "topicos": ["Constituição e capacidade", "Tensão nominal e simbologia", "Carga e descarga", "Constante de tempo τ = R·C", "Associação em série e em paralelo", "Exercícios"], "fig": "b_tau", "orig": "6008 · d. 94–118", "realiz": "Verificar o comportamento do condensador num circuito de corrente contínua.", "obj": ["Relacionar C, Q e U e calcular τ = R·C.", "Descrever a carga e a descarga.", "Associar condensadores em série e em paralelo."], "arranque": '<p>Porque é que um condensador «bloqueia» a corrente contínua depois de carregado?</p><p><span class="txt-muted">Pista: o dielétrico é um isolante.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Constituição e capacidade", "badge": null, "html": "<p>Componente que <b>armazena cargas elétricas</b>: duas superfícies condutoras (<b>armaduras</b>) separadas por um isolante (<b>dielétrico</b>).</p><p>A <b>capacidade</b> é o quociente entre a carga acumulada e a tensão aplicada. Unidade: <b>farad (F)</b> — muito grande; usam-se µF, nF e pF.</p>", "figs": ["b_cond_estrutura"], "orig": "6008 · d. 95–97" }, { "tipo": "slide", "titulo": "Tensão nominal e simbologia", "badge": null, "html": "<p><b>Tensão nominal U<sub>n</sub></b>: tensão máxima de trabalho — não deve ser ultrapassada.</p><p>No eletrolítico do exemplo: <b>220 µF</b>, <b>25 V</b>. Os eletrolíticos são polarizados: respeitar o + e o −.</p>", "figs": ["b_eletrolitico", "b_cond_simb"], "orig": "6008 · d. 98–99" }, { "tipo": "slide", "titulo": "Carga e descarga", "badge": null, "html": "<ul><li><b>Carga</b>: ligado a um gerador CC, os eletrões passam de uma armadura (fica +) para a outra (fica −). U<sub>C</sub> sobe até à tensão do gerador; a corrente começa elevada e cai até zero.</li><li><b>Descarga</b>: retirando a fonte e ligando as armaduras, os eletrões em excesso voltam à armadura positiva; corrente e U<sub>C</sub> decrescem até zero.</li><li>Descarregado, o condensador tem as armaduras <b>neutras</b>.</li></ul>", "figs": ["b_rc_circ", "b_carga_desc"], "orig": "6008 · d. 100–103" }, { "tipo": "slide", "titulo": "Velocidade de carga: constante de tempo", "badge": null, "html": '<p>O tempo de carga ou descarga depende da <b>resistência R</b> em série e da <b>capacidade C</b>: quanto maiores, mais lento.</p><div class="formula">τ = R · C     (63,2 % da carga)      ≈ 100 % ao fim de 5τ</div><p>Exemplo: R = 100 kΩ, C = 1 µF → τ = 100×10<sup>3</sup> × 10<sup>−6</sup> = <b>0,1 s</b>; carga completa em 5τ = <b>0,5 s</b>.</p>', "figs": ["b_rc_r1r2", "b_tau"], "orig": "6008 · d. 104–107" }, { "tipo": "slide", "titulo": "Associação de condensadores", "badge": null, "html": '<ul><li><b>Série</b>: para obter capacidades menores ou tensões de trabalho maiores. 1/C = 1/C<sub>1</sub> + 1/C<sub>2</sub> + … (todos com a mesma carga Q).</li><li><b>Paralelo</b>: para obter capacidades maiores. C = C<sub>1</sub> + C<sub>2</sub> + … ; a tensão máxima é a do condensador com <b>menor</b> tensão de trabalho.</li></ul><div class="caixa caixa-nota"><div class="caixa-rot">Atenção</div><p>As regras são as <b>inversas</b> das das resistências.</p></div>', "figs": ["b_cond_serie", "b_cond_paralelo"], "orig": "6008 · d. 108–112" }, { "tipo": "ex", "titulo": "10 µF e 15 µF em série a 220 V", "enun": "<p>Dois condensadores de <b>10 µF</b> e <b>15 µF</b>, ambos com tensão nominal <b>U<sub>n</sub> = 150 V</b>, são ligados em série a <b>220 V</b>.</p><ul><li>a) Capacidade equivalente?</li><li>b) Carga de cada condensador?</li><li>c) Tensão em cada um?</li><li>d) Podem ser usados nesta ligação?</li></ul>", "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>a)</td><td>C = C<sub>1</sub>C<sub>2</sub>/(C<sub>1</sub>+C<sub>2</sub>)</td><td>10 × 15 / 25</td><td><b>6 µF</b></td></tr><tr><td>b)</td><td>Q = C · U</td><td>6 µF × 220 V</td><td><b>1320 µC</b></td></tr><tr><td>c)</td><td>U<sub>i</sub> = Q / C<sub>i</sub></td><td>1320/10; 1320/15</td><td><b>132 V; 88 V</b></td></tr><tr><td>d)</td><td>U<sub>i</sub> &lt; U<sub>n</sub>?</td><td>132 &lt; 150; 88 &lt; 150</td><td><b>Sim</b></td></tr></tbody></table></div>', "fig_q": "b_cond_serie", "fig": "b_cond_serie", "orig": "6008 · d. 114–116" }, { "tipo": "ex", "titulo": "condensadores em série (propostos)", "enun": '<ol><li>Três condensadores de <b>4 µF</b>, <b>12 µF</b> e <b>6 µF</b> em série a <b>9 V</b>: capacidade equivalente, carga e tensão em cada um.</li><li>Quatro condensadores de <b>32</b>, <b>96</b>, <b>16</b> e <b>48 µF</b> em série a <b>24 V</b>: capacidade equivalente, carga e tensões.</li></ol><p><span class="txt-muted">Os originais indicavam as capacidades em F; usam-se µF (valores realistas).</span></p>', "resol": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>1</td><td>1/C = Σ 1/C<sub>i</sub></td><td>1/4 + 1/12 + 1/6 = 1/2</td><td><b>2 µF</b></td></tr><tr><td>1</td><td>Q = C · U</td><td>2 × 9</td><td><b>18 µC</b></td></tr><tr><td>1</td><td>U<sub>i</sub> = Q / C<sub>i</sub></td><td>18/4; 18/12; 18/6</td><td><b>4,5 · 1,5 · 3 V</b></td></tr><tr><td>2</td><td>1/C = Σ 1/C<sub>i</sub></td><td>(3 + 1 + 6 + 2)/96 = 12/96</td><td><b>8 µF</b></td></tr><tr><td>2</td><td>Q = C · U</td><td>8 × 24</td><td><b>192 µC</b></td></tr><tr><td>2</td><td>U<sub>i</sub> = Q / C<sub>i</sub></td><td>192/32; /96; /16; /48</td><td><b>6 · 2 · 12 · 4 V</b> (Σ = 24 ✓)</td></tr></tbody></table></div>', "fig_q": "b_cond_serie", "fig": "b_cond_serie", "orig": "6008 · d. 117–118 (soluções acrescentadas)" }, { "tipo": "cartao", "subtipo": "chave", "titulo": "Síntese da Parte B", "html": "<ul><li>Gerador real: <b>U = E − r·I</b>; recetor: <b>U = E′ + r′·I</b>; generalizada: <b>I = (ΣE − ΣE′)/ΣR</b>.</li><li>Série: mesma <b>corrente</b>, tensões somam-se. Paralelo: mesma <b>tensão</b>, correntes somam-se.</li><li>Divisores: V<sub>i</sub> = (R<sub>i</sub>/R<sub>eq</sub>)·V; I<sub>i</sub> = (R<sub>eq</sub>/R<sub>i</sub>)·I.</li><li>Redes: <b>Kirchhoff</b> (nós e malhas), <b>sobreposição</b>, <b>Thévenin</b> — os três dão o mesmo resultado.</li><li>Condensador: <b>C = Q/U</b>, τ = R·C; regras de associação <b>inversas</b> das resistências.</li></ul>" }] }, { "id": "C1", "parte": "C", "uc": "UC03116", "cor": "#5b5ea6", "titulo": "Simbologia dos elementos do circuito", "topicos": ["Símbolos IEC 60617 usados nas Partes A e B", "Símbolos dos condensadores", "IEC vs ANSI"], "fig": "b_cond_simb", "orig": "6007 · d. 93–94 · 6008 · d. 99", "realiz": "Identificar a simbologia eletrotécnica; aplicar a norma IEC 60617.", "obj": ["Identificar os símbolos IEC 60617 dos elementos usados.", "Distinguir a simbologia IEC da ANSI nos simuladores."], "arranque": '<p>Porque é que um técnico em Lisboa e outro em Berlim conseguem ler o mesmo esquema?</p><p><span class="txt-muted">Pista: existe uma norma internacional de símbolos.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Símbolos IEC 60617 (1/2)", "badge": null, "html": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Elemento</th><th>Função no circuito</th></tr></thead><tbody><tr><td>Resistência</td><td>recetor térmico; limitar corrente</td></tr><tr><td>Resistência variável / reóstato</td><td>regulação</td></tr><tr><td>Potenciómetro</td><td>divisor de tensão ajustável</td></tr><tr><td>LDR</td><td>resistência que varia com a luz</td></tr><tr><td>Condensador</td><td>armazenar carga</td></tr><tr><td>Condensador polarizado</td><td>eletrolítico: respeitar + e −</td></tr><tr><td>Bobina</td><td>carga indutiva</td></tr></tbody></table></div>', "figs": ["c_s_resistencia", "c_s_resistencia_var", "c_s_potenciometro", "c_s_ldr", "c_s_condensador", "c_s_cond_polarizado", "c_s_bobina"], "orig": "Simbologia normalizada (complemento UC03116)" }, { "tipo": "slide", "titulo": "Símbolos IEC 60617 (2/2)", "badge": null, "html": '<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Elemento</th><th>Função no circuito</th></tr></thead><tbody><tr><td>Fonte de tensão</td><td>gerador ideal (indicar polaridade e valor)</td></tr><tr><td>Pilha / bateria</td><td>gerador eletroquímico (traço longo = +)</td></tr><tr><td>Massa</td><td>referência de 0 V</td></tr><tr><td>Fusível</td><td>proteção contra sobreintensidades</td></tr><tr><td>Interruptor</td><td>comando (posição de repouso)</td></tr><tr><td>Lâmpada</td><td>recetor de iluminação</td></tr><tr><td>Voltímetro / amperímetro</td><td>medida (paralelo / série)</td></tr></tbody></table></div>', "figs": ["c_s_fonte_tensao", "c_s_pilha", "c_s_fusivel", "c_s_interruptor", "c_s_lampada", "c_s_voltimetro", "c_s_amperimetro"], "orig": "Simbologia normalizada (complemento UC03116)" }, { "tipo": "slide", "titulo": "Símbolos dos condensadores", "badge": null, "html": '<p>Não polarizado · polarizado (eletrolítico) · variável · ajustável (trimmer).</p><div class="caixa caixa-nota"><div class="caixa-rot">Atenção · IEC vs ANSI</div><p>Muitos simuladores mostram a resistência em zigue-zague (ANSI). A norma europeia (IEC 60617) usa o retângulo — configurar a aplicação para IEC sempre que possível.</p></div>', "figs": ["b_cond_simb"], "orig": "6008 · d. 99" }] }, { "id": "C2", "parte": "C", "uc": "UC03116", "cor": "#3f51b5", "titulo": "Representação de circuitos", "topicos": ["Do circuito real ao esquema", "Esquema com todos os elementos", "Regras de boa representação"], "fig": "b_elementos", "orig": "6007 · d. 89–94", "realiz": "Executar esquemas de circuitos elétricos e eletrónicos em ferramenta digital.", "obj": ["Passar de um circuito real ao esquema.", "Aplicar as regras de boa representação."], "arranque": '<p>Num esquema, dois fios que se cruzam estão ligados?</p><p><span class="txt-muted">Pista: procure o ponto de junção.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Do circuito real ao esquema", "badge": null, "html": "<p>O esquema representa cada elemento pelo seu símbolo, com <b>designação</b> e <b>valor</b>; as ligações são linhas horizontais e verticais.</p>", "figs": ["b_hidraulico"], "orig": "6007 · d. 89, 94" }, { "tipo": "slide", "titulo": "Regras de boa representação", "badge": "comp", "html": "<ul><li>Sinal da esquerda para a direita; alimentação positiva em cima, massa em baixo.</li><li>Junções marcadas com <b>ponto</b>; um cruzamento sem ponto <b>não</b> é ligação.</li><li>Cada componente com designação (R1, C1, E1…) e valor com unidade (10 kΩ; 220 µF/25 V).</li><li>Polaridades das fontes e sentido arbitrado das correntes sempre indicados (essencial em Kirchhoff).</li><li>Legenda da folha: título, autor, data, revisão.</li></ul>", "figs": ["b_kir2"], "orig": "Complemento UC03116" }] }, { "id": "C3", "parte": "C", "uc": "UC03116", "cor": "#7e57c2", "titulo": "Verificação em simulação (Multisim)", "topicos": ["Porquê simular?", "Leituras do Multisim nas apresentações", "Fluxo de trabalho"], "fig": "c_kir2_sim", "orig": "6008 · d. 44, 51–52, 60, 62, 79, 82", "realiz": "Simular o funcionamento de circuitos; verificar, em simulação, os valores dimensionados.", "obj": ["Montar e simular no Multisim ou no Tinkercad.", "Comparar a simulação com o cálculo e explicar diferenças."], "arranque": '<p>Se o simulador dá um valor diferente do cálculo, quem tem razão?</p><p><span class="txt-muted">Pista: modelos dos componentes, arredondamentos… ou um erro de ligação.</span></p>', "blocos": [{ "tipo": "slide", "titulo": "Verificar os cálculos no Multisim", "badge": "sim", "html": '<p>As apresentações já usavam o <b>NI Multisim</b> para confirmar os resultados. Reunidas:</p><div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Circuito</th><th>Cálculo</th><th>Multisim</th><th>Secção</th></tr></thead><tbody><tr><td>Kirchhoff, 4 fontes</td><td>1,5 A · −2 A · 3,5 A</td><td>1,5 A · −2 A · 3,5 A</td><td>B7</td></tr><tr><td>Divisor 10 k / 3,9 k a 6 V</td><td>4,32 V · 1,68 V</td><td>4,32 V · 1,68 V</td><td>B6</td></tr><tr><td>Divisor 18/12/36/24 Ω a 10 V</td><td>2 · 1,33 · 4 · 2,67 V</td><td>2,00 · 1,33 · 4,00 · 2,67 V</td><td>B6</td></tr><tr><td>Divisor com lâmpada 6 V/0,5 W</td><td>6 V</td><td>5,989 V</td><td>B6</td></tr><tr><td>Malha 12 V / 9 V</td><td>11,86 · 9,09 · 2,77 V</td><td>11,862 · 9,092 · 2,769 V</td><td>B8</td></tr><tr><td>Malha 6 V / 4,5 V</td><td>0,929 A</td><td>929 mA</td><td>B8</td></tr></tbody></table></div>', "figs": [], "orig": "6008 · d. 44, 51–52, 60, 62, 79, 82" }, { "tipo": "slide", "titulo": "Leitura dos amperímetros no Multisim", "badge": "sim", "html": "<p>Um valor negativo num amperímetro indica que a corrente circula no sentido contrário ao da ligação do instrumento — tal como o sinal negativo no cálculo de Kirchhoff.</p>", "figs": ["c_kir2_sim"], "orig": "6008 · d. 44" }, { "tipo": "slide", "titulo": "Fluxo de trabalho na simulação", "badge": "sim", "html": '<ol><li>Calcular primeiro no caderno.</li><li>Colocar os componentes e a <b>massa</b> (referência 0 V).</li><li>Ligar e atribuir designações e valores.</li><li>Inserir instrumentos (voltímetro, amperímetro, multímetro, osciloscópio).</li><li>Simular e registar as leituras.</li><li>Comparar com o cálculo e explicar as diferenças.</li></ol><div class="caixa caixa-sim"><div class="caixa-rot">Simulação · Alternativa no navegador</div><p><b>Tinkercad Circuits</b>: montagem em breadboard virtual, com multímetro, gerador, osciloscópio e fonte.</p></div>', "figs": ["c_fluxo_multisim", "c_fluxo_tinkercad"], "orig": "Complemento UC03116" }, { "tipo": "cartao", "subtipo": "chave", "titulo": "Síntese da Parte C", "html": "<ul><li>Os esquemas usam a simbologia <b>IEC 60617</b>: resistência = retângulo.</li><li>Cada componente tem <b>designação</b> e <b>valor com unidade</b>; junções marcadas com ponto.</li><li>Indicar sempre polaridades das fontes e sentidos arbitrados das correntes.</li><li>Fluxo: <b>calcular → desenhar → simular → comparar → explicar</b> as diferenças.</li><li>Multisim (instalado ou Live) e Tinkercad Circuits (navegador) — o objetivo é verificar, não substituir o cálculo.</li></ul>" }] }] };

  // data/banco.js
  var banco_default = { "exercicios": { "UC01988": [{ "id": "A1", "nivel": 1, "enun": "Converta: 0,0001 A em mA; 1 mA em A; 2,5 µA em A; 2 kΩ em Ω; 12 000 A em kA; 0,03 mA em A.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>0,0001 A → mA</td><td>1 A = 1000 mA</td><td>0,0001 × 1000</td><td><b>0,1 mA</b></td></tr><tr><td>1 mA → A</td><td>1 mA = 10<sup>−3</sup> A</td><td>1 ÷ 1000</td><td><b>0,001 A</b></td></tr><tr><td>2,5 µA → A</td><td>1 µA = 10<sup>−6</sup> A</td><td>2,5 × 10<sup>−6</sup></td><td><b>2,5×10<sup>−6</sup> A</b></td></tr><tr><td>2 kΩ → Ω</td><td>1 kΩ = 1000 Ω</td><td>2 × 1000</td><td><b>2000 Ω</b></td></tr><tr><td>12 000 A → kA</td><td>1 kA = 1000 A</td><td>12 000 ÷ 1000</td><td><b>12 kA</b></td></tr><tr><td>0,03 mA → A</td><td>1 mA = 10<sup>−3</sup> A</td><td>0,03 × 10<sup>−3</sup></td><td><b>3×10<sup>−5</sup> A</b></td></tr></tbody></table></div>', "fonte": "Sumativa 6007; FT1" }, { "id": "A2", "nivel": 1, "enun": "Uma bateria carregou com 360 kC a 10 A constantes. Quanto tempo demorou? Que corrente acumula 20 C em 4 s? Que carga passa com 8 A durante 3 s?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Tempo de carga</td><td>t = Q / I</td><td>360 000 C ÷ 10 A = 36 000 s; 36 000 ÷ 3600</td><td><b>36 000 s = 10 h</b></td></tr><tr><td>Corrente</td><td>I = Q / t</td><td>20 C ÷ 4 s</td><td><b>5 A</b></td></tr><tr><td>Carga</td><td>Q = I · t</td><td>8 A × 3 s</td><td><b>24 C</b></td></tr></tbody></table></div>', "fonte": "FT1 (6007)" }, { "id": "A3", "nivel": 2, "enun": "Um isolador tem um excesso de 25×10<sup>18</sup> eletrões. Qual a sua carga?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Carga de n eletrões</td><td>Q = n · e</td><td>25×10<sup>18</sup> × 1,602×10<sup>−19</sup> C = 4,005 C</td><td><b>Q ≈ −4,0 C</b></td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> O sinal é negativo porque o corpo tem excesso de eletrões.</p>', "fonte": "FT1 (6007)" }, { "id": "A4", "nivel": 1, "enun": "Uma resistência linear é percorrida por 0,2 A com 13 V. Qual o seu valor? Se, com 12 V, absorve 5 A, que corrente absorve com 24 V?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Valor da resistência</td><td>R = U / I</td><td>13 V ÷ 0,2 A</td><td><b>65 Ω</b></td></tr><tr><td>Resistência do 2.º caso</td><td>R = U / I</td><td>12 V ÷ 5 A</td><td>2,4 Ω</td></tr><tr><td>Corrente com 24 V (R constante)</td><td>I = U / R</td><td>24 V ÷ 2,4 Ω</td><td><b>10 A</b></td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> Numa resistência linear R é constante: duplicando U, duplica I.</p>', "fonte": "Sumativa 6007" }, { "id": "A5", "nivel": 2, "enun": "Bobina de 600 m de fio de cobre (1,5 mm²): resistência a 20 °C e a 70 °C (α = 0,0039 /°C).", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Resistência a 20 °C</td><td>R<sub>20</sub> = ρ · L / S</td><td>0,0172 × 600 ÷ 1,5</td><td><b>6,88 Ω</b></td></tr><tr><td>Variação de temperatura</td><td>Δt = t<sub>2</sub> − t<sub>1</sub></td><td>70 − 20</td><td>50 °C</td></tr><tr><td>Resistência a 70 °C</td><td>R<sub>70</sub> = R<sub>20</sub> · (1 + α · Δt)</td><td>6,88 × (1 + 0,0039 × 50) = 6,88 × 1,195</td><td><b>8,22 Ω</b></td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> ρ do cobre = 0,0172 Ω·mm²/m (L em m, S em mm²).</p>', "fonte": "Sumativa 6007 + 3.12" }, { "id": "A6", "nivel": 1, "enun": "Que resistência limita a corrente de uma bateria de 12 V a 4 mA?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Resistência limitadora</td><td>R = U / I</td><td>12 V ÷ 0,004 A</td><td><b>3000 Ω = 3 kΩ</b></td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> Converter primeiro 4 mA = 0,004 A.</p>', "fonte": "Sumativa 6007" }, { "id": "A7", "nivel": 1, "enun": "Micro-ondas de 750 W ligado a 230 V: corrente? Energia consumida em 15 min por dia durante 30 dias?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Corrente</td><td>I = P / U</td><td>750 W ÷ 230 V</td><td><b>3,26 A</b></td></tr><tr><td>Tempo total</td><td>t = 15 min × 30 dias</td><td>450 min ÷ 60</td><td>7,5 h</td></tr><tr><td>Energia</td><td>W = P · t</td><td>0,75 kW × 7,5 h</td><td><b>5,63 kWh</b></td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> O enunciado original usava 220 V (I = 3,41 A). A energia não depende da tensão.</p>', "fonte": "Sumativa 6007 (alargado)" }, { "id": "A8", "nivel": 2, "enun": "Ferro de engomar de 1250 W ligado a 230 V: corrente e resistência.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Corrente</td><td>I = P / U</td><td>1250 W ÷ 230 V</td><td><b>5,43 A</b></td></tr><tr><td>Resistência</td><td>R = U² / P</td><td>230² ÷ 1250 = 52 900 ÷ 1250</td><td><b>42,3 Ω</b></td></tr><tr><td>Verificação</td><td>R = U / I</td><td>230 ÷ 5,43</td><td>42,4 Ω ✓</td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> O enunciado original indicava 3 A, o que implicaria U = P/I = 417 V (ver errata).</p>', "fonte": "Recuperação 6007 (corrigido)" }, { "id": "A9", "nivel": 2, "enun": "Um aquecedor transforma 1000 J de energia elétrica em calor por segundo, ligado a 230 V. Calcule a potência, a corrente e a resistência.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Potência</td><td>P = W / t</td><td>1000 J ÷ 1 s</td><td><b>1000 W</b></td></tr><tr><td>Corrente</td><td>I = P / U</td><td>1000 W ÷ 230 V</td><td><b>4,35 A</b></td></tr><tr><td>Resistência</td><td>R = U² / P</td><td>230² ÷ 1000 = 52 900 ÷ 1000</td><td><b>52,9 Ω</b></td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> O enunciado original usava 220 V (I = 4,55 A; R = 48,4 Ω).</p>', "fonte": "Recuperação 6007" }, { "id": "A10", "nivel": 2, "enun": "Gerador de 12 V fornece 0,8 A com 10,9 V aos terminais. Resistência interna?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Queda de tensão interna</td><td>ΔU = E − U</td><td>12 − 10,9</td><td>1,1 V</td></tr><tr><td>Resistência interna</td><td>r<sub>i</sub> = ΔU / I</td><td>1,1 V ÷ 0,8 A</td><td><b>1,375 Ω</b></td></tr></tbody></table></div>', "fonte": "PPT 6007" }, { "id": "A11", "nivel": 2, "enun": "Bateria 12 V / 0,1 Ω com 5 A: ΔU, U, R. Que R faria U = 11 V?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Queda de tensão interna</td><td>ΔU = r<sub>i</sub> · I</td><td>0,1 × 5</td><td><b>0,5 V</b></td></tr><tr><td>Tensão aos terminais</td><td>U = E − ΔU</td><td>12 − 0,5</td><td><b>11,5 V</b></td></tr><tr><td>Resistência do recetor</td><td>R = U / I</td><td>11,5 ÷ 5</td><td><b>2,3 Ω</b></td></tr><tr><td>Corrente para U = 11 V</td><td>I = (E − U) / r<sub>i</sub></td><td>(12 − 11) ÷ 0,1</td><td>10 A</td></tr><tr><td>Resistência para U = 11 V</td><td>R = U / I</td><td>11 ÷ 10</td><td><b>1,1 Ω</b></td></tr></tbody></table></div>', "fonte": "PPT 6007" }, { "id": "A12", "nivel": 2, "enun": "4 pilhas de 1,5 V / 0,1 Ω: E<sub>t</sub> e r<sub>t</sub> em série e em paralelo; U com 0,3 A (série) e 0,5 A (paralelo).", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Série: f.e.m.</td><td>E<sub>t</sub> = n · E</td><td>4 × 1,5</td><td><b>6 V</b></td></tr><tr><td>Série: resistência interna</td><td>r<sub>t</sub> = n · r</td><td>4 × 0,1</td><td><b>0,4 Ω</b></td></tr><tr><td>Série: tensão com 0,3 A</td><td>U = E<sub>t</sub> − r<sub>t</sub> · I</td><td>6 − 0,4 × 0,3</td><td><b>5,88 V</b></td></tr><tr><td>Paralelo: f.e.m.</td><td>E<sub>t</sub> = E</td><td>—</td><td><b>1,5 V</b></td></tr><tr><td>Paralelo: resistência interna</td><td>r<sub>t</sub> = r / n</td><td>0,1 ÷ 4</td><td><b>0,025 Ω</b></td></tr><tr><td>Paralelo: tensão com 0,5 A</td><td>U = E<sub>t</sub> − r<sub>t</sub> · I</td><td>1,5 − 0,025 × 0,5</td><td><b>1,49 V</b></td></tr></tbody></table></div>', "fonte": "PPT 6007" }, { "id": "A13", "nivel": 3, "enun": "Motor CC com E' = 90 V e r' = 5 Ω em 110 V: I, P<sub>útil</sub>, P<sub>total</sub>, perdas e rendimento.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Corrente</td><td>I = (U − E′) / r′</td><td>(110 − 90) ÷ 5</td><td><b>4 A</b></td></tr><tr><td>Potência útil</td><td>P<sub>u</sub> = E′ · I</td><td>90 × 4</td><td><b>360 W</b></td></tr><tr><td>Potência total absorvida</td><td>P<sub>t</sub> = U · I</td><td>110 × 4</td><td><b>440 W</b></td></tr><tr><td>Perdas (efeito Joule)</td><td>P<sub>p</sub> = r′ · I²</td><td>5 × 4² = 5 × 16</td><td><b>80 W</b> (= 440 − 360 ✓)</td></tr><tr><td>Rendimento</td><td>η = P<sub>u</sub> / P<sub>t</sub></td><td>360 ÷ 440 = 0,818</td><td><b>81,8 %</b></td></tr></tbody></table></div>', "fonte": "LAB_6008_3" }, { "id": "A14", "nivel": 2, "enun": "Osciloscópio: sinusoide com 2,5 div pico a pico a 5 V/div e ciclo de 5 div a 0,2 ms/div. V<sub>pp</sub>, V<sub>ef</sub>, f?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Tensão pico a pico</td><td>V<sub>pp</sub> = n.º div × V/div</td><td>2,5 × 5 V</td><td><b>12,5 V</b></td></tr><tr><td>Tensão de pico</td><td>V<sub>p</sub> = V<sub>pp</sub> / 2</td><td>12,5 ÷ 2</td><td>6,25 V</td></tr><tr><td>Valor eficaz</td><td>V<sub>ef</sub> = V<sub>p</sub> / √2</td><td>6,25 ÷ 1,414</td><td><b>4,42 V</b></td></tr><tr><td>Período</td><td>T = n.º div × tempo/div</td><td>5 × 0,2 ms</td><td>1 ms</td></tr><tr><td>Frequência</td><td>f = 1 / T</td><td>1 ÷ 0,001 s</td><td><b>1000 Hz = 1 kHz</b></td></tr></tbody></table></div>', "fonte": "Ficha B1" }, { "id": "A15", "nivel": 2, "enun": "Multímetro ±(1 % + 3 dígitos) lê 1,500 V na escala de 2 V. Incerteza?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Parcela percentual</td><td>1 % × leitura</td><td>0,01 × 1,500 V</td><td>0,015 V</td></tr><tr><td>Parcela de dígitos</td><td>3 × resolução (escala de 2 V → 0,001 V)</td><td>3 × 0,001 V</td><td>0,003 V</td></tr><tr><td>Incerteza absoluta</td><td>Δ = 0,015 + 0,003</td><td>—</td><td><b>±0,018 V</b></td></tr><tr><td>Incerteza relativa</td><td>ε = Δ / leitura × 100</td><td>0,018 ÷ 1,500 × 100</td><td><b>1,2 %</b></td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> Resultado: U = (1,500 ± 0,018) V.</p>', "fonte": "Ficha B1" }, { "id": "A16", "nivel": 3, "enun": "Divisor 2 × 1 MΩ a 10 V medido com voltímetro de 10 MΩ: leitura e erro.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Tensão sem voltímetro</td><td>V = E · R2 / (R1 + R2)</td><td>10 × 1 ÷ (1 + 1)</td><td>5,00 V</td></tr><tr><td>R2 em paralelo com o voltímetro</td><td>R<sub>p</sub> = R2 · R<sub>V</sub> / (R2 + R<sub>V</sub>)</td><td>1 × 10 ÷ (1 + 10) MΩ</td><td>0,909 MΩ</td></tr><tr><td>Leitura do voltímetro</td><td>V = E · R<sub>p</sub> / (R1 + R<sub>p</sub>)</td><td>10 × 0,909 ÷ 1,909</td><td><b>4,76 V</b></td></tr><tr><td>Erro relativo (efeito de carga)</td><td>ε = (V<sub>lido</sub> − V<sub>real</sub>) / V<sub>real</sub> × 100</td><td>(4,76 − 5) ÷ 5 × 100</td><td><b>−4,8 %</b></td></tr></tbody></table></div>', "fonte": "3.8" }], "UC01992": [{ "id": "B1", "nivel": 1, "enun": "6 Ω, 9 Ω e 15 Ω em série a 24 V: R<sub>t</sub>, I e tensões.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Resistência total</td><td>R<sub>t</sub> = R1 + R2 + R3</td><td>6 + 9 + 15</td><td><b>30 Ω</b></td></tr><tr><td>Corrente</td><td>I = U / R<sub>t</sub></td><td>24 ÷ 30</td><td><b>0,8 A</b></td></tr><tr><td>Tensões</td><td>U<sub>i</sub> = R<sub>i</sub> · I</td><td>6 × 0,8; 9 × 0,8; 15 × 0,8</td><td><b>4,8 V; 7,2 V; 12 V</b></td></tr><tr><td>Verificação</td><td>U = ΣU<sub>i</sub></td><td>4,8 + 7,2 + 12</td><td>24 V ✓</td></tr></tbody></table></div>', "fonte": "PPT 6007" }, { "id": "B2", "nivel": 1, "enun": "20, 30 e 60 Ω em paralelo a 24 V: R<sub>t</sub>, correntes e corrente total.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Resistência total</td><td>1/R<sub>t</sub> = 1/R1 + 1/R2 + 1/R3</td><td>1/20 + 1/30 + 1/60 = (3 + 2 + 1)/60 = 6/60</td><td><b>R<sub>t</sub> = 10 Ω</b></td></tr><tr><td>Correntes</td><td>I<sub>i</sub> = U / R<sub>i</sub></td><td>24/20; 24/30; 24/60</td><td><b>1,2 A; 0,8 A; 0,4 A</b></td></tr><tr><td>Corrente total</td><td>I = ΣI<sub>i</sub></td><td>1,2 + 0,8 + 0,4</td><td><b>2,4 A</b></td></tr><tr><td>Verificação</td><td>I = U / R<sub>t</sub></td><td>24 ÷ 10</td><td>2,4 A ✓</td></tr></tbody></table></div>', "fonte": "PPT 6007" }, { "id": "B3", "nivel": 1, "enun": "15, 30 e 60 Ω em paralelo a 24 V: corrente na 1.ª e R<sub>eq</sub>.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Corrente na resistência de 15 Ω</td><td>I<sub>1</sub> = U / R1</td><td>24 ÷ 15</td><td><b>1,6 A</b></td></tr><tr><td>Resistência equivalente</td><td>1/R<sub>eq</sub> = 1/15 + 1/30 + 1/60</td><td>(4 + 2 + 1)/60 = 7/60 → 60/7</td><td><b>8,57 Ω</b></td></tr><tr><td>Corrente total</td><td>I<sub>T</sub> = U / R<sub>eq</sub></td><td>24 ÷ 8,57</td><td><b>2,8 A</b></td></tr></tbody></table></div>', "fonte": "Sumativa 6007" }, { "id": "B4", "nivel": 2, "enun": "R1 = 3 Ω, R2 = 2·R1, R3 = 3·R2, R4 = 1,5·R3 em série com 500 mA: valores, R<sub>t</sub> e tensões.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Valores</td><td>R2 = 2·R1; R3 = 3·R2; R4 = 1,5·R3</td><td>2 × 3; 3 × 6; 1,5 × 18</td><td><b>R2 = 6 Ω; R3 = 18 Ω; R4 = 27 Ω</b></td></tr><tr><td>Resistência total</td><td>R<sub>t</sub> = ΣR</td><td>3 + 6 + 18 + 27</td><td><b>54 Ω</b></td></tr><tr><td>Tensões (I = 0,5 A)</td><td>U<sub>i</sub> = R<sub>i</sub> · I</td><td>3·0,5; 6·0,5; 18·0,5; 27·0,5</td><td><b>1,5 V; 3 V; 9 V; 13,5 V</b></td></tr><tr><td>Tensão total</td><td>U = R<sub>t</sub> · I</td><td>54 × 0,5</td><td>27 V (= Σ ✓)</td></tr></tbody></table></div>', "fonte": "Sumativa 6007" }, { "id": "B5", "nivel": 2, "enun": "Misto: R1 = 8 Ω em série com [(R2 = 6 Ω + R3 = 4 Ω) // R4 = 5 Ω], U = 20 V.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Ramo R2 + R3</td><td>R<sub>23</sub> = R2 + R3</td><td>6 + 4</td><td>10 Ω</td></tr><tr><td>Paralelo com R4</td><td>R<sub>p</sub> = R<sub>23</sub>·R4 / (R<sub>23</sub> + R4)</td><td>10 × 5 ÷ 15</td><td>3,33 Ω</td></tr><tr><td>Resistência total</td><td>R<sub>t</sub> = R1 + R<sub>p</sub></td><td>8 + 3,33</td><td><b>11,33 Ω</b></td></tr><tr><td>Corrente total</td><td>I = U / R<sub>t</sub></td><td>20 ÷ 11,33</td><td><b>1,76 A</b></td></tr><tr><td>Tensão em R1</td><td>U<sub>1</sub> = R1 · I</td><td>8 × 1,765</td><td><b>14,1 V</b></td></tr><tr><td>Tensão no paralelo</td><td>U<sub>p</sub> = U − U<sub>1</sub></td><td>20 − 14,1</td><td><b>5,9 V</b></td></tr><tr><td>Correntes nos ramos</td><td>I = U<sub>p</sub> / R</td><td>5,9 ÷ 10; 5,9 ÷ 5</td><td><b>I<sub>23</sub> = 0,59 A; I<sub>4</sub> = 1,18 A</b></td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> Verificação: 0,59 + 1,18 = 1,77 A ≈ I total ✓.</p>', "fonte": "PPT 6007" }, { "id": "B6", "nivel": 1, "enun": "LED vermelho (1,8 V; 20 mA) alimentado a 5 V: R e valor E24.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Tensão na resistência</td><td>U<sub>R</sub> = U − V<sub>f</sub></td><td>5 − 1,8</td><td>3,2 V</td></tr><tr><td>Resistência</td><td>R = U<sub>R</sub> / I</td><td>3,2 ÷ 0,02</td><td><b>160 Ω</b> (existe na E24)</td></tr><tr><td>Com 150 Ω (E12)</td><td>I = U<sub>R</sub> / R</td><td>3,2 ÷ 150</td><td><b>21,3 mA</b></td></tr></tbody></table></div>', "fonte": "4.16" }, { "id": "B7", "nivel": 2, "enun": "3 LED de 2,12 V / 20 mA em série a 9 V: R calculada, valor E12 seguro e corrente real.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Tensão na resistência</td><td>U<sub>R</sub> = U − n · V<sub>f</sub></td><td>9 − 3 × 2,12</td><td>2,64 V</td></tr><tr><td>Resistência calculada</td><td>R = U<sub>R</sub> / I</td><td>2,64 ÷ 0,02</td><td><b>132 Ω</b></td></tr><tr><td>Valor E12 seguro (acima)</td><td>—</td><td>—</td><td><b>150 Ω</b></td></tr><tr><td>Corrente real</td><td>I = U<sub>R</sub> / R</td><td>2,64 ÷ 150</td><td><b>17,6 mA</b> (&lt; 20 mA ✓)</td></tr></tbody></table></div>', "fonte": "LAB_6007_3; Recup. 6007" }, { "id": "B8", "nivel": 3, "enun": "Fita a 12 V / 2 A com LED de 1,8 V / 20 mA e só resistências de 330 Ω: LED por ramo e máximo de LED.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Queda na resistência de 330 Ω</td><td>U<sub>R</sub> = R · I</td><td>330 × 0,02</td><td>6,6 V</td></tr><tr><td>Tensão para os LED</td><td>U<sub>LED</sub> = U − U<sub>R</sub></td><td>12 − 6,6</td><td>5,4 V</td></tr><tr><td>LED por ramo</td><td>n = U<sub>LED</sub> / V<sub>f</sub></td><td>5,4 ÷ 1,8</td><td><b>3 LED</b></td></tr><tr><td>Número de ramos</td><td>N = I<sub>fonte</sub> / I<sub>ramo</sub></td><td>2 A ÷ 0,02 A</td><td><b>100 ramos</b></td></tr><tr><td>Total de LED</td><td>N · n</td><td>100 × 3</td><td><b>300 LED</b></td></tr></tbody></table></div>', "fonte": "LAB_6007_3.1" }, { "id": "B9", "nivel": 1, "enun": "Divisor 24 V → 18 V em vazio com R1 + R2 = 6 kΩ.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Equação do divisor</td><td>V<sub>2</sub> = V<sub>in</sub> · R2 / (R1 + R2)</td><td>18 = 24 · R2 / 6000</td><td>—</td></tr><tr><td>R2</td><td>R2 = V<sub>2</sub> · (R1 + R2) / V<sub>in</sub></td><td>18 × 6000 ÷ 24</td><td><b>4,5 kΩ</b></td></tr><tr><td>R1</td><td>R1 = (R1 + R2) − R2</td><td>6000 − 4500</td><td><b>1,5 kΩ</b></td></tr></tbody></table></div>', "fonte": "LAB_6008_5.0" }, { "id": "B10", "nivel": 2, "enun": "Divisor 12 V → 5,47 V com 12 mA no divisor.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Resistência total</td><td>R<sub>T</sub> = U / I</td><td>12 ÷ 0,012</td><td><b>1 kΩ</b></td></tr><tr><td>R2 (saída)</td><td>R2 = V<sub>2</sub> / I</td><td>5,47 ÷ 0,012</td><td><b>455,8 Ω</b></td></tr><tr><td>R1</td><td>R1 = R<sub>T</sub> − R2</td><td>1000 − 455,8</td><td><b>544,2 Ω</b></td></tr></tbody></table></div>', "fonte": "LAB_6008_5.0" }, { "id": "B11", "nivel": 2, "enun": "Divisor 16 V com R1 = 4,7 kΩ, R2 = 3,3 kΩ e carga 3,3 kΩ: V1, V2, I<sub>L</sub>.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>R2 em paralelo com a carga</td><td>R<sub>p</sub> = R2·R<sub>L</sub> / (R2 + R<sub>L</sub>)</td><td>3,3 × 3,3 ÷ 6,6 kΩ</td><td>1,65 kΩ</td></tr><tr><td>Tensão na saída</td><td>V<sub>2</sub> = U · R<sub>p</sub> / (R1 + R<sub>p</sub>)</td><td>16 × 1,65 ÷ (4,7 + 1,65)</td><td><b>4,16 V</b></td></tr><tr><td>Tensão em R1</td><td>V<sub>1</sub> = U − V<sub>2</sub></td><td>16 − 4,16</td><td><b>11,84 V</b></td></tr><tr><td>Corrente na carga</td><td>I<sub>L</sub> = V<sub>2</sub> / R<sub>L</sub></td><td>4,16 V ÷ 3300 Ω</td><td><b>1,26 mA</b></td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> Sem carga, V2 seria 16 × 3,3 ÷ 8 = 6,6 V: a carga baixa a saída para 4,16 V.</p>', "fonte": "LAB_6008_5.0" }, { "id": "B12", "nivel": 3, "enun": "Dimensionar divisor de 12 V para carga de 4,5 V / 33 mW (regra dos 10 %).", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Corrente de carga</td><td>I<sub>L</sub> = P / V</td><td>0,033 W ÷ 4,5 V</td><td>7,33 mA</td></tr><tr><td>Corrente em R2 (10 %)</td><td>I<sub>R2</sub> = 0,1 · I<sub>L</sub></td><td>0,1 × 7,33 mA</td><td>0,733 mA</td></tr><tr><td>R2</td><td>R2 = V / I<sub>R2</sub></td><td>4,5 ÷ 0,000733</td><td><b>6,14 kΩ → 6,2 kΩ</b></td></tr><tr><td>Corrente em R1</td><td>I<sub>R1</sub> = I<sub>L</sub> + I<sub>R2</sub></td><td>7,33 + 0,733</td><td>8,07 mA</td></tr><tr><td>R1</td><td>R1 = (U − V) / I<sub>R1</sub></td><td>(12 − 4,5) ÷ 0,00807</td><td><b>930 Ω → 910 Ω</b></td></tr></tbody></table></div>', "fonte": "LAB_6008_5.0" }, { "id": "B13", "nivel": 2, "enun": "Divisor de corrente: I<sub>T</sub> = 2 A em R1 = 8 Ω // R2 = 2 Ω (i2?) e em 120 Ω // 40 Ω.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Corrente em R2</td><td>i<sub>2</sub> = I<sub>T</sub> · R1 / (R1 + R2)</td><td>2 × 8 ÷ (8 + 2)</td><td><b>1,6 A</b> (i<sub>1</sub> = 0,4 A)</td></tr><tr><td>Corrente em 120 Ω</td><td>I<sub>120</sub> = I<sub>T</sub> · 40 / (120 + 40)</td><td>2 × 40 ÷ 160</td><td><b>0,5 A</b></td></tr><tr><td>Corrente em 40 Ω</td><td>I<sub>40</sub> = I<sub>T</sub> · 120 / (120 + 40)</td><td>2 × 120 ÷ 160</td><td><b>1,5 A</b></td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> No divisor de corrente, a resistência menor leva a corrente maior.</p>', "fonte": "Recup. 6007; LAB_6008_5.0" }, { "id": "B14", "nivel": 2, "enun": "Gerador 130 V / 0,8 Ω, motor 120 V / 0,5 Ω, R3 = 1 kΩ, R4 = 220 Ω em série: I, ΔU<sub>G</sub>, ΔU<sub>M</sub>, U<sub>G</sub>.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Corrente (Ohm generalizada)</td><td>I = (E − E′) / ΣR</td><td>(130 − 120) ÷ (0,8 + 0,5 + 1000 + 220) = 10 ÷ 1221,3</td><td><b>8,19 mA</b></td></tr><tr><td>Queda no gerador</td><td>ΔU<sub>G</sub> = r<sub>G</sub> · I</td><td>0,8 × 0,00819</td><td><b>6,6 mV</b></td></tr><tr><td>Queda no motor</td><td>ΔU<sub>M</sub> = r<sub>M</sub> · I</td><td>0,5 × 0,00819</td><td><b>4,1 mV</b></td></tr><tr><td>Tensão aos terminais do gerador</td><td>U<sub>G</sub> = E − ΔU<sub>G</sub></td><td>130 − 0,0066</td><td><b>129,99 V</b></td></tr></tbody></table></div>', "fonte": "Sumativa 6008" }, { "id": "B15", "nivel": 1, "enun": "Lei dos nós com I1 − I2 − I3 + I4 = 0; i1 = 2 A, i2 = 6 A, i3 = −1 A.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Lei dos nós</td><td>i<sub>1</sub> − i<sub>2</sub> − i<sub>3</sub> + i<sub>4</sub> = 0</td><td>2 − 6 − (−1) + i<sub>4</sub> = 0 → −3 + i<sub>4</sub> = 0</td><td><b>i<sub>4</sub> = 3 A</b></td></tr></tbody></table></div>', "fonte": "Sumativa 6008" }, { "id": "B16", "nivel": 3, "enun": "Resolver: I1 = I2 + I3; 15·I1 + 5·I3 = 2; 10·I2 − 5·I3 = 14.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Substituir I1 na 2.ª equação</td><td>15·(I2 + I3) + 5·I3 = 2</td><td>15·I2 + 20·I3 = 2</td><td>(a)</td></tr><tr><td>Isolar I2 na 3.ª equação</td><td>10·I2 − 5·I3 = 14</td><td>I2 = 1,4 + 0,5·I3</td><td>(b)</td></tr><tr><td>(b) em (a)</td><td>15·(1,4 + 0,5·I3) + 20·I3 = 2</td><td>21 + 27,5·I3 = 2 → I3 = −19 ÷ 27,5</td><td><b>I3 = −0,691 A</b></td></tr><tr><td>I2</td><td>I2 = 1,4 + 0,5·I3</td><td>1,4 + 0,5 × (−0,691)</td><td><b>I2 = 1,055 A</b></td></tr><tr><td>I1</td><td>I1 = I2 + I3</td><td>1,055 − 0,691</td><td><b>I1 = 0,364 A</b></td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> I3 negativa: o sentido real é o contrário do arbitrado.</p>', "fonte": "LAB_6008_Revisões" }, { "id": "B17", "nivel": 3, "enun": "Circuito da Fig. 4.3 com E1 = 12 V, E2 = 20 V, R1 = 30 Ω, R2 = 50 Ω, R3 = 100 Ω (construir no Multisim).", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Nó A (Millman)</td><td>V<sub>A</sub> = (E1/R1 + E2/R2) / (1/R1 + 1/R2 + 1/R3)</td><td>(12/30 + 20/50) ÷ (1/30 + 1/50 + 1/100) = 0,8 ÷ 0,06333</td><td><b>12,63 V</b></td></tr><tr><td>I1</td><td>I1 = (E1 − V<sub>A</sub>) / R1</td><td>(12 − 12,63) ÷ 30</td><td><b>−21,1 mA</b></td></tr><tr><td>I2</td><td>I2 = (E2 − V<sub>A</sub>) / R2</td><td>(20 − 12,63) ÷ 50</td><td><b>147,4 mA</b></td></tr><tr><td>I3</td><td>I3 = V<sub>A</sub> / R3</td><td>12,63 ÷ 100</td><td><b>126,3 mA</b></td></tr><tr><td>Verificação (nó A)</td><td>I1 + I2 = I3</td><td>−21,1 + 147,4</td><td>126,3 mA ✓</td></tr></tbody></table></div><p class="small mt-2 mb-0"><b>Nota:</b> I1 negativa: E1 recebe corrente (sentido real de A para E1). Confirme no Multisim com três amperímetros.</p>', "fonte": "Recup. 6008 (topologia da Fig. 4.3)" }, { "id": "B18", "nivel": 2, "enun": "Circuito da Figura 4.3 do manual (E1 = 12 V, R1 = 1 kΩ, R2 = 2 kΩ, R3 = 3 kΩ entre A e B), mas com E2 = 12 V em vez de 6 V: calcule V<sub>A</sub> e as correntes; determine o equivalente de Thévenin visto por R3.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>V<sub>A</sub> (Millman, em kΩ e mA)</td><td>V<sub>A</sub> = (E1/R1 + E2/R2) / (1/R1 + 1/R2 + 1/R3)</td><td>(12/1 + 12/2) ÷ (1 + 0,5 + 0,333) = 18 ÷ 1,833</td><td><b>9,82 V</b></td></tr><tr><td>Correntes</td><td>I1 = (E1 − V<sub>A</sub>)/R1; I2 = (E2 − V<sub>A</sub>)/R2; I3 = V<sub>A</sub>/R3</td><td>2,18/1; 2,18/2; 9,82/3</td><td><b>2,18 mA; 1,09 mA; 3,27 mA</b></td></tr><tr><td>V<sub>Th</sub> (R3 retirada)</td><td>I = (E1 − E2)/(R1 + R2); V<sub>Th</sub> = E1 − R1·I</td><td>I = 0 → 12 − 0</td><td><b>12 V</b></td></tr><tr><td>R<sub>Th</sub> (fontes em curto)</td><td>R<sub>Th</sub> = R1·R2 / (R1 + R2)</td><td>1 × 2 ÷ 3</td><td><b>0,667 kΩ</b></td></tr><tr><td>Verificação</td><td>I3 = V<sub>Th</sub> / (R<sub>Th</sub> + R3)</td><td>12 ÷ 3,667</td><td>3,27 mA ✓</td></tr></tbody></table></div>', "fonte": "Ficha B2" }, { "id": "B19", "nivel": 3, "enun": "Circuito da Figura 4.3 do manual (E1 = 12 V, R1 = 1 kΩ, E2 = 6 V, R2 = 2 kΩ): determine o equivalente de Norton visto de A–B e a corrente numa carga R<sub>L</sub> = 3 kΩ.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Corrente de Norton (A–B em curto)</td><td>I<sub>N</sub> = E1/R1 + E2/R2</td><td>12/1 + 6/2 (mA)</td><td><b>15 mA</b></td></tr><tr><td>Resistência de Norton</td><td>R<sub>N</sub> = R1·R2 / (R1 + R2)</td><td>1 × 2 ÷ 3</td><td><b>0,667 kΩ</b></td></tr><tr><td>Corrente na carga (divisor de corrente)</td><td>I<sub>L</sub> = I<sub>N</sub> · R<sub>N</sub> / (R<sub>N</sub> + R<sub>L</sub>)</td><td>15 × 0,667 ÷ (0,667 + 3)</td><td><b>2,73 mA</b></td></tr><tr><td>Verificação</td><td>V<sub>Th</sub> = R<sub>N</sub>·I<sub>N</sub>; V<sub>AB</sub> = R<sub>L</sub>·I<sub>L</sub></td><td>0,667 × 15 = 10 V; 3 × 2,73</td><td>8,18 V ✓</td></tr></tbody></table></div>', "fonte": "4.20" }, { "id": "B20", "nivel": 1, "enun": "Valor de 222J, 471K, 393M, 103K, 682J.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Regra do código</td><td>2 algarismos × 10<sup>3.º algarismo</sup> (em pF); J = ±5 %, K = ±10 %, M = ±20 %</td><td>—</td><td>—</td></tr><tr><td>222J</td><td>22 × 10²</td><td>2200 pF</td><td><b>2,2 nF ±5 %</b></td></tr><tr><td>471K</td><td>47 × 10¹</td><td>470 pF</td><td><b>470 pF ±10 %</b></td></tr><tr><td>393M</td><td>39 × 10³</td><td>39 000 pF</td><td><b>39 nF ±20 %</b></td></tr><tr><td>103K</td><td>10 × 10³</td><td>10 000 pF</td><td><b>10 nF ±10 %</b></td></tr><tr><td>682J</td><td>68 × 10²</td><td>6800 pF</td><td><b>6,8 nF ±5 %</b></td></tr></tbody></table></div>', "fonte": "LAB_6028" }, { "id": "B21", "nivel": 2, "enun": "Código de cores de 560 Ω ±5 %, 2,7 kΩ ±5 %, 1,8 MΩ ±5 %, 5,1 MΩ ±5 %, 0,47 Ω ±5 %.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>560 Ω ±5 %</td><td>56 × 10¹</td><td>5 · 6 · ×10 · ±5 %</td><td><b>verde · azul · castanho · dourado</b></td></tr><tr><td>2,7 kΩ ±5 %</td><td>27 × 10²</td><td>2 · 7 · ×100 · ±5 %</td><td><b>vermelho · violeta · vermelho · dourado</b></td></tr><tr><td>1,8 MΩ ±5 %</td><td>18 × 10⁵</td><td>1 · 8 · ×10⁵ · ±5 %</td><td><b>castanho · cinzento · verde · dourado</b></td></tr><tr><td>5,1 MΩ ±5 %</td><td>51 × 10⁵</td><td>5 · 1 · ×10⁵ · ±5 %</td><td><b>verde · castanho · verde · dourado</b></td></tr><tr><td>0,47 Ω ±5 %</td><td>47 × 10⁻²</td><td>4 · 7 · ×0,01 · ±5 %</td><td><b>amarelo · violeta · prateado · dourado</b></td></tr></tbody></table></div>', "fonte": "LAB_6028 (corrigido)" }, { "id": "B22", "nivel": 2, "enun": "RC: R = 47 kΩ, C = 22 µF, E = 5 V: τ, tempo de carga prática, v<sub>C</sub>(τ).", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Constante de tempo</td><td>τ = R · C</td><td>47 000 Ω × 22×10<sup>−6</sup> F</td><td><b>1,03 s</b></td></tr><tr><td>Tempo de carga prática</td><td>t ≈ 5τ</td><td>5 × 1,034</td><td><b>5,2 s</b></td></tr><tr><td>Tensão ao fim de τ</td><td>v<sub>C</sub>(τ) = E · (1 − e<sup>−1</sup>)</td><td>5 × 0,632</td><td><b>3,16 V</b></td></tr></tbody></table></div>', "fonte": "Ficha B2" }], "UC03116": [{ "id": "C1", "nivel": 1, "enun": "Desenhe segundo a IEC 60617: resistência variável, condensador polarizado, fusível, LED, voltímetro.", "sol": "<p>Símbolos segundo a IEC 60617 (resistência sempre retangular):</p><ul><li><b>Resistência variável</b>: retângulo atravessado por uma seta oblíqua.</li><li><b>Condensador polarizado</b>: duas placas paralelas, uma delas a cheio (ou curva), com o sinal + junto à placa positiva.</li><li><b>Fusível</b>: retângulo com um traço longitudinal no interior.</li><li><b>LED</b>: símbolo do díodo (triângulo apontado para a barra) com duas setas a sair, que indicam emissão de luz.</li><li><b>Voltímetro</b>: círculo com a letra V.</li></ul><div class='d-flex flex-wrap gap-2'><figure class='text-center m-0'><img class='fig' style='width:120px;height:80px;object-fit:contain' src='img/fig/c_s_resistencia_var.webp' alt='Resistência variável'><figcaption class='small'>Resistência variável</figcaption></figure><figure class='text-center m-0'><img class='fig' style='width:120px;height:80px;object-fit:contain' src='img/fig/c_s_cond_polarizado.webp' alt='Condensador polarizado'><figcaption class='small'>Condensador polarizado</figcaption></figure><figure class='text-center m-0'><img class='fig' style='width:120px;height:80px;object-fit:contain' src='img/fig/c_s_fusivel.webp' alt='Fusível'><figcaption class='small'>Fusível</figcaption></figure><figure class='text-center m-0'><img class='fig' style='width:120px;height:80px;object-fit:contain' src='img/fig/c_s_voltimetro.webp' alt='Voltímetro'><figcaption class='small'>Voltímetro</figcaption></figure></div>", "fonte": "5.3" }, { "id": "C2", "nivel": 2, "enun": "Quantos condutores tem cada troço do circuito de iluminação simples (QE→caixa, caixa→interruptor, caixa→lâmpada)?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Quadro → caixa de derivação</td><td>fase (L) + neutro (N) + proteção (PE)</td><td>1 + 1 + 1</td><td><b>3 condutores</b></td></tr><tr><td>Caixa → interruptor</td><td>fase (L) + retorno</td><td>o interruptor corta a fase; não leva neutro</td><td><b>2 condutores</b></td></tr><tr><td>Caixa → lâmpada</td><td>retorno + neutro (N) + proteção (PE)</td><td>1 + 1 + 1</td><td><b>3 condutores</b></td></tr></tbody></table></div>', "fonte": "5.5" }, { "id": "C3", "nivel": 1, "enun": "Indique a tensão de cada cor de fio de uma fonte ATX.", "sol": "<div class='table-responsive'><table class='table table-sm tabela'><thead><tr><th>Cor do fio</th><th>Tensão / função</th></tr></thead><tbody><tr><td>Amarelo</td><td><b>+12 V</b></td></tr><tr><td>Vermelho</td><td><b>+5 V</b></td></tr><tr><td>Laranja</td><td><b>+3,3 V</b></td></tr><tr><td>Preto</td><td><b>0 V (massa, GND)</b></td></tr><tr><td>Azul</td><td><b>−12 V</b></td></tr><tr><td>Branco</td><td><b>−5 V (só em fontes antigas)</b></td></tr><tr><td>Roxo</td><td><b>+5 V de standby (5VSB)</b></td></tr><tr><td>Verde</td><td><b>PS_ON (ligar a 0 V liga a fonte)</b></td></tr><tr><td>Cinzento</td><td><b>PWR_OK (sinal de alimentação estável)</b></td></tr></tbody></table></div>", "fonte": "LAB_6007_FonteAlimentacao" }, { "id": "C4", "nivel": 2, "enun": "7805 em tensão fixa a alimentar um LED de 2,07 V / 20 mA: R?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Tensão na resistência</td><td>U<sub>R</sub> = V<sub>out</sub> − V<sub>LED</sub></td><td>5 − 2,07</td><td>2,93 V</td></tr><tr><td>Resistência</td><td>R = U<sub>R</sub> / I</td><td>2,93 ÷ 0,02</td><td><b>146,5 Ω → 150 Ω</b></td></tr><tr><td>Corrente real</td><td>I = U<sub>R</sub> / R</td><td>2,93 ÷ 150</td><td><b>19,5 mA</b></td></tr><tr><td>Potência na resistência</td><td>P = U<sub>R</sub> · I</td><td>2,93 × 0,0195</td><td>57 mW (0,25 W chega)</td></tr></tbody></table></div>', "fonte": "LAB_MedirTensaoLED" }, { "id": "C5", "nivel": 3, "enun": "7805 como fonte de corrente de 20 mA, com I<sub>Q</sub> = 4,5 mA: R?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Corrente da fonte de corrente</td><td>I = V<sub>out</sub> / R + I<sub>Q</sub></td><td>0,020 = 5/R + 0,0045</td><td>—</td></tr><tr><td>Resistência</td><td>R = V<sub>out</sub> / (I − I<sub>Q</sub>)</td><td>5 ÷ (0,020 − 0,0045) = 5 ÷ 0,0155</td><td><b>322,6 Ω → 330 Ω</b></td></tr><tr><td>Corrente real</td><td>I = 5/R + I<sub>Q</sub></td><td>5 ÷ 330 + 0,0045 = 0,0152 + 0,0045</td><td><b>19,7 mA</b></td></tr></tbody></table></div>', "fonte": "LAB_MedirTensaoLED" }, { "id": "C6", "nivel": 2, "enun": "Fonte linear 230/9 V, ponte, C = 1000 µF, 0,3 A: pico após a ponte e ondulação.", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Tensão de pico no secundário</td><td>V<sub>p</sub> = V<sub>ef</sub> · √2</td><td>9 × 1,414</td><td>12,73 V</td></tr><tr><td>Pico após a ponte (2 díodos a conduzir)</td><td>V<sub>p</sub> − 2 × 0,7 V</td><td>12,73 − 1,4</td><td><b>≈ 11,3 V</b></td></tr><tr><td>Ondulação (onda completa, 100 Hz)</td><td>ΔV = I / (2 · f · C)</td><td>0,3 ÷ (2 × 50 × 0,001)</td><td><b>≈ 3 V</b></td></tr></tbody></table></div>', "fonte": "Ficha B3" }, { "id": "C7", "nivel": 2, "enun": "Netlist SPICE de um divisor 12 V, 6,8 kΩ / 4,7 kΩ e resultado.", "sol": `<pre class='mb-2'>* Divisor de tensão
V1 in 0 DC 12
R1 in out 6.8k
R2 out 0 4.7k
.op
.end</pre><div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>V(out)</td><td>V<sub>out</sub> = V1 · R2 / (R1 + R2)</td><td>12 × 4,7 ÷ (6,8 + 4,7) = 12 × 0,4087</td><td><b>4,904 V</b></td></tr></tbody></table></div>`, "fonte": "5.9" }, { "id": "C8", "nivel": 1, "enun": "Análise SPICE para: nó em regime permanente; carga de C; filtro 10 Hz–100 kHz; curva U = f(I).", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Tensão num nó em regime permanente</td><td>ponto de funcionamento</td><td>—</td><td><b>.op</b></td></tr><tr><td>Carga de um condensador no tempo</td><td>análise no tempo (transitória)</td><td>—</td><td><b>.tran</b></td></tr><tr><td>Filtro de 10 Hz a 100 kHz</td><td>análise em frequência</td><td>—</td><td><b>.ac</b></td></tr><tr><td>Curva U = f(I)</td><td>varrimento de uma fonte DC</td><td>—</td><td><b>.dc</b></td></tr></tbody></table></div>', "fonte": "5.9" }, { "id": "C9", "nivel": 1, "enun": "Tinkercad: sinal de 50 Hz com 2 ms/div. Quantos ciclos se vêem? E com 4 ms/div?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Período do sinal</td><td>T = 1 / f</td><td>1 ÷ 50 Hz</td><td>20 ms</td></tr><tr><td>Janela com 2 ms/div</td><td>10 div × tempo/div</td><td>10 × 2 ms = 20 ms</td><td><b>1 ciclo</b></td></tr><tr><td>Janela com 4 ms/div</td><td>10 div × tempo/div</td><td>10 × 4 ms = 40 ms</td><td><b>2 ciclos</b></td></tr></tbody></table></div>', "fonte": "Aparelhos de Bancada" }, { "id": "C10", "nivel": 2, "enun": "Multisim: que instrumento usar para medir a potência numa resistência? E para ver duas formas de onda?", "sol": '<div class="table-responsive"><table class="table table-sm tabela tab-res"><thead><tr><th>Passo</th><th>Fórmula</th><th>Cálculo</th><th>Resultado</th></tr></thead><tbody><tr><td>Potência numa resistência</td><td>P = U · I (mede U e I ao mesmo tempo)</td><td>—</td><td><b>Wattímetro (XWM)</b></td></tr><tr><td>Duas formas de onda</td><td>dois canais no mesmo ecrã</td><td>—</td><td><b>Osciloscópio de 2 canais (XSC1)</b></td></tr></tbody></table></div>', "fonte": "5.12" }] }, "quiz_manual": { "UC01988": [{ "q": "A unidade SI de intensidade de corrente é…", "ops": ["volt", "ampere", "coulomb", "ohm"], "ok": 1, "exp": "O ampere (A) é a unidade SI de intensidade de corrente: 1 A = 1 C/s." }, { "q": "O sentido convencional da corrente no circuito exterior é…", "ops": ["do − para o +", "do + para o −", "dos protões para os neutrões", "indiferente"], "ok": 1, "exp": "Por convenção, no circuito exterior a corrente vai do polo + para o polo − (os eletrões andam ao contrário)." }, { "q": "Para medir corrente, o amperímetro liga-se…", "ops": ["em paralelo", "em série", "aos terminais da fonte", "com o circuito desligado"], "ok": 1, "exp": "O amperímetro mede a corrente que o atravessa: abre-se o circuito e liga-se em série." }, { "q": "Uma resistência de 220 Ω a 12 V dissipa cerca de…", "ops": ["0,05 W", "0,25 W", "0,65 W", "2,6 W"], "ok": 2, "exp": "P = U²/R = 12² ÷ 220 = 144 ÷ 220 = 0,65 W." }, { "q": "Uma sinusoide com V<sub>p</sub> = 10 V tem V<sub>ef</sub> de…", "ops": ["5 V", "7,07 V", "10 V", "14,1 V"], "ok": 1, "exp": "V<sub>ef</sub> = V<sub>p</sub>/√2 = 10 ÷ 1,414 = 7,07 V." }, { "q": "No osciloscópio, 4 divisões a 0,5 ms/div correspondem a f =", "ops": ["250 Hz", "500 Hz", "2 kHz", "4 kHz"], "ok": 1, "exp": "T = 4 div × 0,5 ms = 2 ms → f = 1/T = 1 ÷ 0,002 = 500 Hz." }, { "q": "O erro de paralaxe é um erro imputável…", "ops": ["ao meio ambiente", "ao instrumento", "ao operador", "à escolha da escala"], "ok": 2, "exp": "A paralaxe resulta de ler o ponteiro de lado: é um erro do operador." }, { "q": "Um gerador de 12 V e r<sub>i</sub> = 0,5 Ω a fornecer 4 A tem aos terminais…", "ops": ["12 V", "10 V", "8 V", "2 V"], "ok": 1, "exp": "U = E − r<sub>i</sub>·I = 12 − 0,5 × 4 = 10 V." }, { "q": "A f.e.m. de um gerador mede-se…", "ops": ["em curto-circuito", "em vazio", "com carga nominal", "com o amperímetro"], "ok": 1, "exp": "Em vazio I = 0, logo U = E − r<sub>i</sub>·0 = E." }, { "q": "1 kWh corresponde a…", "ops": ["1000 J", "3600 J", "3,6 MJ", "60 kJ"], "ok": 2, "exp": "1 kWh = 1000 W × 3600 s = 3,6×10<sup>6</sup> J = 3,6 MJ." }, { "q": "A resistência de um condutor de cobre, com o aumento da temperatura…", "ops": ["diminui", "aumenta", "não varia", "anula-se"], "ok": 1, "exp": "R<sub>2</sub> = R<sub>1</sub>(1 + α·Δt), com α &gt; 0 no cobre: a resistência aumenta." }, { "q": "Acima de cerca de 30 mA através do corpo humano há risco de…", "ops": ["apenas perceção", "contração e dificuldade respiratória", "nenhum efeito", "carregamento estático"], "ok": 1, "exp": "Acima de cerca de 30 mA há contração muscular e dificuldade respiratória (limiar do diferencial de 30 mA)." }], "UC01992": [{ "q": "Em série, a resistência equivalente é…", "ops": ["menor que a menor", "a soma das resistências", "o inverso da soma", "a média"], "ok": 1, "exp": "Em série: R<sub>t</sub> = R1 + R2 + …" }, { "q": "Duas resistências de 100 Ω em paralelo equivalem a…", "ops": ["200 Ω", "100 Ω", "50 Ω", "25 Ω"], "ok": 2, "exp": "R<sub>eq</sub> = R1·R2/(R1 + R2) = 100 × 100 ÷ 200 = 50 Ω." }, { "q": "Num divisor 12 V com R1 = R2, a tensão em vazio na saída é…", "ops": ["3 V", "6 V", "9 V", "12 V"], "ok": 1, "exp": "V<sub>out</sub> = U · R2/(R1 + R2) = 12 × 1/2 = 6 V." }, { "q": "Ao ligar uma carga ao divisor, a tensão de saída…", "ops": ["aumenta", "diminui", "mantém-se", "inverte-se"], "ok": 1, "exp": "A carga fica em paralelo com R2: R2 // R<sub>L</sub> &lt; R2, logo a tensão de saída diminui." }, { "q": "A lei dos nós traduz a conservação…", "ops": ["da energia", "da carga", "da potência", "da resistência"], "ok": 1, "exp": "ΣI<sub>entram</sub> = ΣI<sub>saem</sub>: a carga não se acumula num nó." }, { "q": "Uma corrente negativa no resultado de Kirchhoff significa…", "ops": ["erro de cálculo", "sentido real oposto ao arbitrado", "curto-circuito", "corrente nula"], "ok": 1, "exp": "O sinal negativo indica apenas que o sentido real é o oposto do arbitrado." }, { "q": "No teorema da sobreposição, as fontes de tensão anuladas substituem-se por…", "ops": ["circuito aberto", "curto-circuito", "resistência de 1 Ω", "fonte de corrente"], "ok": 1, "exp": "Uma fonte de tensão anulada fica com 0 V: substitui-se por um curto-circuito (com a sua resistência interna)." }, { "q": "A potência transferida para a carga é máxima quando R<sub>L</sub> =", "ops": ["0", "R<sub>Th</sub>", "2·R<sub>Th</sub>", "∞"], "ok": 1, "exp": "P<sub>L</sub> é máxima quando R<sub>L</sub> = R<sub>Th</sub> (teorema da máxima transferência de potência)." }, { "q": "Para um LED de 2 V / 20 mA a 9 V, a resistência é de cerca de…", "ops": ["100 Ω", "350 Ω", "450 Ω", "1 kΩ"], "ok": 1, "exp": "R = (U − V<sub>f</sub>)/I = (9 − 2) ÷ 0,02 = 350 Ω." }, { "q": "O código 104 num condensador cerâmico corresponde a…", "ops": ["104 pF", "10 nF", "100 nF", "1 µF"], "ok": 2, "exp": "104 = 10 × 10<sup>4</sup> pF = 100 000 pF = 100 nF." }, { "q": "Em CC e em regime permanente, um condensador comporta-se como…", "ops": ["curto-circuito", "circuito aberto", "resistência", "fonte"], "ok": 1, "exp": "Depois de carregado, I = 0: o condensador comporta-se como circuito aberto." }, { "q": "Com R = 10 kΩ e C = 100 µF, a constante de tempo é…", "ops": ["0,1 s", "1 s", "10 s", "100 s"], "ok": 1, "exp": "τ = R·C = 10 000 × 100×10<sup>−6</sup> = 1 s." }], "UC03116": [{ "q": "A norma de símbolos gráficos para esquemas é a…", "ops": ["IEC 60617", "ISO 9001", "IEC 60063", "EN 50160"], "ok": 0, "exp": "A IEC 60617 define os símbolos gráficos para esquemas elétricos." }, { "q": "Num esquema, um cruzamento de fios <b>sem</b> ponto significa…", "ops": ["ligação", "ausência de ligação", "massa", "fusível"], "ok": 1, "exp": "Sem ponto de junção, os condutores cruzam-se sem ligação." }, { "q": "O esquema que representa vários condutores por um só traço é o…", "ops": ["multifilar", "unifilar", "de blocos", "de implantação"], "ok": 1, "exp": "No esquema unifilar, um só traço representa vários condutores (indica-se o número com traços oblíquos)." }, { "q": "O interruptor de um circuito de iluminação deve cortar…", "ops": ["o neutro", "a fase", "a terra", "o retorno e o neutro"], "ok": 1, "exp": "Cortar a fase garante que, com o interruptor aberto, o casquilho fica sem tensão." }, { "q": "Numa fonte linear, o bloco que reduz a ondulação é…", "ops": ["o transformador", "a ponte", "o condensador de filtragem", "a carga"], "ok": 2, "exp": "O condensador carrega nos picos e fornece energia entre eles, reduzindo a ondulação." }, { "q": "A fonte ATX de um computador é uma fonte…", "ops": ["linear", "comutada", "de corrente", "de pilhas"], "ok": 1, "exp": "A fonte ATX é comutada: retifica a rede e comuta a alta frequência, com transformador pequeno." }, { "q": "Na ATX, o fio amarelo fornece…", "ops": ["+3,3 V", "+5 V", "+12 V", "−12 V"], "ok": 2, "exp": "Amarelo = +12 V; vermelho = +5 V; laranja = +3,3 V; azul = −12 V." }, { "q": "Para ver a carga de um condensador no tempo usa-se a análise…", "ops": [".op", ".dc", ".tran", ".ac"], "ok": 2, "exp": "A análise .tran calcula as grandezas ao longo do tempo (carga do condensador)." }, { "q": "Em SPICE, «1M» numa resistência significa…", "ops": ["1 megaohm", "1 miliohm", "1 microhm", "1 kΩ"], "ok": 1, "exp": "Em SPICE, M = mili (10<sup>−3</sup>); mega escreve-se MEG." }, { "q": "No Tinkercad, o osciloscópio permite ajustar…", "ops": ["V/div", "tempo por divisão", "trigger", "FFT"], "ok": 1, "exp": "O osciloscópio do Tinkercad só permite ajustar o tempo por divisão." }, { "q": "No Multisim, o instrumento XWM é o…", "ops": ["multímetro", "osciloscópio", "wattímetro", "gerador"], "ok": 2, "exp": "XWM é o wattímetro do Multisim (mede tensão e corrente e calcula P)." }, { "q": "Sem o símbolo de massa no Multisim…", "ops": ["simula normalmente", "não há referência e a simulação falha", "as correntes duplicam", "aparece ANSI"], "ok": 1, "exp": "O símbolo de massa define o nó de 0 V; sem referência o simulador não resolve o circuito." }] }, "mini_quiz": { "A": [{ "q": "Um átomo que <b>ganha</b> eletrões fica…", "ops": ["neutro", "ião positivo", "ião negativo"], "ok": 2, "exp": "Ganha cargas negativas." }, { "q": "O voltímetro liga-se…", "ops": ["em série", "em paralelo", "com o circuito sem tensão"], "ok": 1, "exp": "Mede a ddp entre dois pontos." }, { "q": "Duplicando o comprimento de um fio, a resistência…", "ops": ["duplica", "reduz-se a metade", "não muda"], "ok": 0, "exp": "R = ρ·L/S: R é proporcional a L." }, { "q": "230 V aplicados a 46 Ω dão uma corrente de…", "ops": ["0,2 A", "5 A", "10 580 A"], "ok": 1, "exp": "I = U/R = 230/46 = 5 A." }, { "q": "1 kWh corresponde a…", "ops": ["3600 J", "3,6 × 10<sup>6</sup> J", "1000 J"], "ok": 1, "exp": "1000 W × 3600 s." }, { "q": "Um motor absorve 1000 W e fornece 800 W. O rendimento é…", "ops": ["80 %", "125 %", "20 %"], "ok": 0, "exp": "η = P<sub>u</sub>/P<sub>a</sub>; nunca passa de 100 %." }], "B": [{ "q": "Anéis castanho · preto · vermelho:", "ops": ["100 Ω", "1 kΩ", "10 kΩ"], "ok": 1, "exp": "10 × 10² = 1000 Ω." }, { "q": "Numa associação em <b>série</b>, é igual em todas as resistências…", "ops": ["a tensão", "a corrente", "a potência"], "ok": 1, "exp": "Há um só percurso para a corrente." }, { "q": "Duas resistências de 10 Ω em paralelo equivalem a…", "ops": ["20 Ω", "10 Ω", "5 Ω"], "ok": 2, "exp": "n iguais: R/n." }, { "q": "Num nó entram 3 A e 2 A e sai uma só corrente. Vale…", "ops": ["1 A", "5 A", "6 A"], "ok": 1, "exp": "Lei dos nós: ΣI<sub>entram</sub> = ΣI<sub>saem</sub>." }, { "q": "Para calcular R<sub>TH</sub>, as fontes de tensão são…", "ops": ["mantidas ligadas", "substituídas pelas resistências internas", "trocadas de polaridade"], "ok": 1, "exp": "Sem fontes, vê-se só a resistência entre A e B." }, { "q": "R = 100 kΩ e C = 1 µF dão τ = …", "ops": ["0,1 s", "100 s", "1 µs"], "ok": 0, "exp": "τ = R·C = 10<sup>5</sup> × 10<sup>−6</sup>." }], "C": [{ "q": "Na norma IEC 60617, a resistência desenha-se como…", "ops": ["um zigue-zague", "um retângulo", "um círculo com R"], "ok": 1, "exp": "O zigue-zague é a norma ANSI (EUA)." }, { "q": "Dois condutores cruzam-se sem ponto de junção. Estão…", "ops": ["ligados", "não ligados", "em curto-circuito"], "ok": 1, "exp": "Só o ponto indica ligação." }, { "q": "No Multisim, um amperímetro indica −2 A. Significa que…", "ops": ["o instrumento avariou", "a corrente circula no sentido contrário ao da ligação", "a escala está errada"], "ok": 1, "exp": "Tal como o sinal negativo em Kirchhoff." }, { "q": "Antes de simular um circuito, deve-se…", "ops": ["calcular os valores esperados", "montá-lo na breadboard", "medi-lo com o osciloscópio"], "ok": 0, "exp": "A simulação serve para verificar o cálculo." }] } };

  // data/lab.js
  var EQUIPAMENTOS = [
    {
      id: "gds2102e",
      nome: "Osciloscópio digital GW Instek GDS-2102E",
      tipo: "Osciloscópio",
      icon: "osc",
      carac: ["2 canais", "100 MHz de largura de banda", "1 GSa/s em tempo real", "memória de 10 Mpts", "interfaces USB e LAN"],
      uso: "Caracterizar sinais (V<sub>pp</sub>, T, f), observar a carga e descarga de um RC com onda quadrada e comparar formas de onda.",
      ativ: ["1-2", "2-4"],
      passos: [
        "Ligar a ponta de prova ao CH1 e confirmar a atenuação (×1 ou ×10) no menu do canal.",
        "Ligar a pinça de massa à massa do circuito — nunca a outro ponto.",
        "Ajustar V/div e s/div até ver 2 a 3 ciclos a ocupar a maior parte do ecrã.",
        "Estabilizar a imagem com o nível de trigger; usar as medições automáticas para confirmar a contagem de divisões."
      ],
      cuidados: [
        "A massa da ponta está ligada à terra de proteção: ligá-la a um ponto com tensão provoca um curto-circuito.",
        "Não medir diretamente a tensão da rede."
      ],
      fonte: "https://www.transcat.com/gw-instek-gds-2102e-100mhz-1gs-s-2-channel-10mpts-with-usb-lan-vpo-digital-oscilloscope"
    },
    {
      id: "afg2225",
      nome: "Gerador de funções GW Instek AFG-2225",
      tipo: "Gerador de sinais",
      icon: "gen",
      carac: ["gerador de funções / arbitrário", "2 canais", "até 25 MHz", "sinais sinusoidal, quadrado, rampa, pulso, ruído e arbitrário"],
      uso: "Gerar sinais para o osciloscópio (Atividade 1.2) e a onda quadrada que carrega e descarrega o condensador (Atividade 2.4).",
      ativ: ["1-2", "2-4"],
      passos: [
        "Escolher a forma de onda e a frequência.",
        "Definir a amplitude (atenção: V<sub>pp</sub>) e o offset.",
        "Ativar a saída (Output ON) só depois de ligar o circuito."
      ],
      cuidados: ["Confirme a amplitude no osciloscópio: se o gerador estiver configurado para uma carga de 50 Ω e a carga real for alta, a amplitude medida pode ser diferente da indicada."],
      fonte: "https://gwinstek.com/en-GB/products/detail/AFG-2225"
    },
    {
      id: "spd3606",
      nome: "Fonte de alimentação GW Instek SPD-3606",
      tipo: "Fonte de alimentação CC",
      icon: "fonte",
      carac: ["3 saídas: CH1 e CH2 de 0–30 V / 0–6 A", "CH3 de 0,1–5 V / 3 A", "modos série (até 60 V) e paralelo", "potência total de 375 W"],
      uso: "Alimentar os circuitos CC. Os dois canais independentes permitem montar a rede com duas fontes (Kirchhoff, sobreposição).",
      ativ: ["1-1", "2-2", "2-3", "2-4", "2-5"],
      passos: [
        "Com a saída <b>OFF</b>, definir a tensão e o <b>limite de corrente</b> (p. ex. 100 mA).",
        "Ligar o circuito respeitando a polaridade.",
        "Ligar a saída (Output ON) e confirmar a tensão com o multímetro.",
        "No fim, desligar a saída antes de mexer no circuito."
      ],
      cuidados: [
        "Se o canal passar de CV para CC (limitação de corrente), há curto-circuito ou erro de dimensionamento: desligar a saída.",
        "Nunca ligar a saída a uma breadboard sem ter conferido o esquema."
      ],
      fonte: "https://www.datatec.eu/de/en/gw-instek-spd-3606"
    },
    {
      id: "fluke179",
      nome: "Multímetro digital Fluke 179 True-RMS",
      tipo: "Multímetro portátil",
      icon: "mult",
      carac: ["True-RMS", "tensão, corrente, resistência, continuidade, capacidade, frequência", "portátil"],
      uso: "Amperímetro (em série) ou voltímetro (em paralelo) nas atividades; medição de V<sub>ef</sub> de sinais na Atividade 1.2.",
      ativ: ["1-1", "1-2", "1-3", "2-2", "2-3"],
      passos: [
        "Escolher a função antes de ligar as pontas.",
        "Tensão: pontas em paralelo, bornes V e COM.",
        "Corrente: abrir o circuito e ligar em série, borne A (ou mA) e COM.",
        "Resistência: circuito sem tensão."
      ],
      cuidados: ["Depois de medir corrente, voltar a ponta vermelha ao borne V.", "Um amperímetro em paralelo provoca um curto-circuito e funde o fusível."],
      fonte: "https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-179"
    },
    {
      id: "ht62",
      nome: "Multímetro digital HT Instruments HT-62 (P/N HR000002)",
      tipo: "Multímetro portátil",
      icon: "mult",
      carac: ["True-RMS", "6000 contagens", "CAT IV", "gráfico de barras"],
      uso: "Segundo instrumento: medir U e I em simultâneo (Atividade 1.1) e comparar instrumentos (Atividade 1.3).",
      ativ: ["1-1", "1-3", "2-2", "2-3"],
      passos: ["Selecionar a grandeza no comutador.", "Ligar as pontas aos bornes corretos.", "Ler o valor e a unidade; registar com o número de algarismos indicado."],
      cuidados: ["Respeitar a categoria de medição e os limites de cada borne."],
      fonte: "https://www.datatec.eu/de/en/ht-1010320"
    },
    {
      id: "fluke8808a",
      nome: "Multímetro de bancada Fluke 8808A + FlukeView Forms Basic + cabo RS-232 RS43",
      tipo: "Multímetro de bancada",
      icon: "bancada",
      carac: ["5½ dígitos", "multímetro de bancada", "registo no PC com FlukeView Forms (FVF-SC5) através do cabo RS-232 (RS43)"],
      uso: "<b>Instrumento de referência</b> na análise de erros (Atividade 1.3) e registo automático de séries de medições, exportadas em CSV para este site.",
      ativ: ["1-3", "2-4"],
      passos: [
        "Ligar o cabo RS43 entre o 8808A e o PC.",
        "No FlukeView Forms, iniciar a aquisição e escolher o intervalo de amostragem.",
        "Exportar a tabela para CSV.",
        "Na ficha de bancada, usar «Importar CSV» para preencher as medições."
      ],
      cuidados: ["Deixar o aparelho aquecer alguns minutos antes de medições de precisão."],
      fonte: "https://www.fluke.com/en-us/product/precision-measurement/bench-instruments/fluke-8808a"
    },
    {
      id: "mt5110",
      nome: "Capacímetro digital Pro'sKit MT-5110",
      tipo: "Capacímetro",
      icon: "cap",
      carac: ["3½ dígitos (1999 contagens)", "várias escalas de capacidade (pF a mF)"],
      uso: "Medir a capacidade real de condensadores e comparar com a marcação e a tolerância (Atividades 2.1 e 2.4).",
      ativ: ["2-1", "2-4"],
      passos: [
        "<b>Descarregar</b> o condensador antes de o medir.",
        "Escolher a escala imediatamente acima do valor esperado.",
        "Nos eletrolíticos, respeitar a polaridade.",
        "Fazer o zero nas escalas mais baixas (capacidade das pontas)."
      ],
      cuidados: ["Nunca medir um condensador montado num circuito com tensão."],
      fonte: "https://abra-electronics.com/test-equipment-tools/test-instruments/lcr-emf-esr-ohm-insulation-meters/mt-5110-3-1-2-digit-capacitance-meter-1999-counts.html"
    }
  ];
  var SEGURANCA = [
    "Bancada arrumada: sem mochilas, casacos, comida ou bebida.",
    "Fonte de alimentação com a saída <b>OFF</b> e o <b>limite de corrente</b> definido antes de ligar o circuito.",
    "Esquema conferido (pelo grupo) antes de energizar.",
    "Multímetro na função e na escala adequadas; pontas nos bornes corretos.",
    "Nunca medir resistências com o circuito alimentado.",
    "Pinça de massa do osciloscópio ligada <b>apenas</b> à massa do circuito.",
    "Condensadores descarregados antes de manusear ou medir; eletrolíticos com a polaridade correta.",
    "Breadboard só para muito baixa tensão: nunca ligar a rede (230 V)."
  ];
  var BANCADA = [
    {
      id: "1-1",
      uc: "UC01988",
      secao: "A6",
      titulo: "Lei de Ohm experimental",
      objetivo: "Medir tensões e correntes e relacioná-las através da lei de Ohm.",
      equip: ["spd3606", "fluke179", "ht62"],
      material: "Resistências de 470 Ω e 1 kΩ (0,25 W), breadboard, fios.",
      passos: [
        "Montar o circuito com R = 1 kΩ, amperímetro (Fluke 179) em série e voltímetro (HT-62) em paralelo com R.",
        "Variar a tensão da fonte de 0 a 10 V em passos de 2 V; registar U e I.",
        "Repetir com R = 470 Ω (verificar previamente que P &lt; 0,25 W em todos os pontos).",
        "Traçar U = f(I); calcular o declive e compará-lo com o valor nominal.",
        "Comentar as diferenças à luz da tolerância das resistências e da exatidão dos aparelhos."
      ],
      previsoes: [
        { id: "I10", label: "Corrente prevista com 10 V em 1 kΩ", unid: "mA", sol: 10 },
        { id: "P470", label: "Potência em 470 Ω com 10 V", unid: "W", sol: 0.213 }
      ],
      tabela: { tipo: "ohm", linhas: [0, 2, 4, 6, 8, 10] },
      sim: "S1",
      perguntas: [
        "O gráfico U = f(I) é uma reta que passa na origem? O que isso indica?",
        "O declive coincide com o valor nominal dentro da tolerância? Justifique."
      ]
    },
    {
      id: "1-2",
      uc: "UC01988",
      secao: "A7",
      titulo: "Caracterização de sinais",
      objetivo: "Caracterizar sinais com o gerador e o osciloscópio e comparar com o multímetro TRMS.",
      equip: ["afg2225", "gds2102e", "fluke179"],
      material: "Cabos BNC, pontas de prova, resistências 2 × 1 kΩ, breadboard.",
      passos: [
        "Ligar o gerador diretamente ao CH1. Configurar sinusoide de 1 kHz e 4 V<sub>pp</sub>.",
        "Ajustar V/div e s/div para observar 2 a 3 ciclos; estabilizar com o trigger.",
        "Medir V<sub>pp</sub>, V<sub>p</sub>, T e f por contagem de divisões; confirmar com as medições automáticas.",
        "Medir o mesmo sinal com o multímetro em V~ e comparar com V<sub>p</sub>/√2.",
        "Repetir para onda quadrada e triangular; observar o acoplamento AC/DC com offset de 2 V.",
        "Montar um divisor 1 kΩ / 1 kΩ alimentado pelo gerador e medir o nó intermédio com o CH2."
      ],
      previsoes: [
        { id: "Vef", label: "V<sub>ef</sub> previsto de uma sinusoide de 4 V<sub>pp</sub>", unid: "V", sol: 1.414 },
        { id: "T", label: "Período de um sinal de 1 kHz", unid: "ms", sol: 1 }
      ],
      tabela: { tipo: "comparacao", grandezas: [["V<sub>pp</sub>", "V"], ["V<sub>p</sub>", "V"], ["T", "ms"], ["f", "Hz"], ["V<sub>ef</sub> (multímetro)", "V"]] },
      sim: "S4",
      perguntas: [
        "Porque é que o multímetro mostra 0,00 V em DC quando mede uma sinusoide sem offset?",
        "Que diferença observou entre os acoplamentos AC e DC com offset de 2 V?"
      ]
    },
    {
      id: "1-3",
      uc: "UC01988",
      secao: "A7",
      titulo: "Análise de erros de medida",
      objetivo: "Identificar e quantificar erros de medida, usando o Fluke 8808A como referência.",
      equip: ["fluke8808a", "fluke179", "ht62", "spd3606"],
      material: "Resistências 2 × 1 MΩ e 2 × 1 kΩ, uma resistência de valor desconhecido.",
      passos: [
        "Medir a mesma tensão (ex.: 9 V da fonte) com o 8808A (referência), o Fluke 179 e o HT-62; calcular o erro de cada um.",
        "Medir cinco vezes a mesma resistência, retirando e voltando a colocar as pontas; calcular a média e a dispersão.",
        "Reproduzir o efeito de carga com o divisor de 2 × 1 MΩ e depois com 2 × 1 kΩ; justificar a diferença.",
        "Classificar cada erro observado quanto ao tipo (sistemático, aleatório, grosseiro) e à origem."
      ],
      previsoes: [{ id: "Vcarga", label: "Leitura prevista no divisor 2 × 1 MΩ a 10 V com voltímetro de 10 MΩ", unid: "V", sol: 4.76 }],
      tabela: { tipo: "repeticoes", grandeza: "R", unid: "Ω", n: 5 },
      sim: "S3",
      perguntas: [
        "Qual dos três multímetros se afastou mais da referência? O erro é sistemático ou aleatório?",
        "Porque é que o efeito de carga é desprezável com 2 × 1 kΩ e importante com 2 × 1 MΩ?"
      ]
    },
    {
      id: "2-1",
      uc: "UC01992",
      secao: "B1",
      titulo: "Identificar e selecionar componentes",
      objetivo: "Ler a marcação de resistências e condensadores e verificar se o valor medido está dentro da tolerância.",
      equip: ["fluke179", "mt5110"],
      material: "Conjunto de 10 componentes: resistências de 4 e 5 anéis, SMD, condensadores cerâmicos, de poliéster e eletrolíticos.",
      passos: [
        "Identificar o tipo de cada componente.",
        "Ler a marcação (código de cores, código de 3 dígitos, marcação direta).",
        "Medir: resistências com o multímetro (função Ω) e condensadores com o MT-5110 (descarregados!).",
        "Verificar se o valor medido está dentro da tolerância."
      ],
      previsoes: [],
      tabela: { tipo: "componentes", n: 6 },
      sim: "S2",
      perguntas: ["Algum componente estava fora da tolerância? Que explicação encontra?"]
    },
    {
      id: "2-2",
      uc: "UC01992",
      secao: "B5",
      titulo: "Associações e divisores",
      objetivo: "Prever, montar e medir associações de resistências e divisores com e sem carga.",
      equip: ["spd3606", "fluke179", "ht62"],
      material: "R1 = 8,2 kΩ; R2 = 6,8 kΩ; R3 = 4,7 kΩ; R4 = 4,7 kΩ (ou o circuito indicado pelo professor); cargas de 47 kΩ, 10 kΩ e 4,7 kΩ.",
      passos: [
        "Calcular R<sub>eq</sub>, I, V<sub>R1</sub>, V<sub>R2</sub>, I<sub>2</sub> e I<sub>3</sub> do circuito misto.",
        "Montar em breadboard; medir R<sub>eq</sub> com a fonte desligada.",
        "Energizar a 12 V e medir tensões e correntes; preencher previsto / medido / desvio.",
        "Montar o divisor e medir V<sub>saída</sub> em vazio e com cargas de 47 kΩ, 10 kΩ e 4,7 kΩ.",
        "Concluir sobre a regra «R<sub>L</sub> ≥ 10 × R2»."
      ],
      previsoes: [],
      tabela: { tipo: "comparacao", grandezas: [["R<sub>eq</sub>", "kΩ"], ["I", "mA"], ["V<sub>R1</sub>", "V"], ["V<sub>R2</sub>", "V"], ["V<sub>saída</sub> em vazio", "V"], ["V<sub>saída</sub> com 10 kΩ", "V"]] },
      sim: "S6",
      perguntas: ["Como varia a tensão de saída do divisor à medida que a carga diminui?", "A regra R<sub>L</sub> ≥ 10 × R2 confirmou-se?"]
    },
    {
      id: "2-3",
      uc: "UC01992",
      secao: "B7",
      titulo: "Kirchhoff, sobreposição e Thévenin",
      objetivo: "Verificar experimentalmente as leis de Kirchhoff, o teorema da sobreposição e o de Thévenin no mesmo circuito.",
      equip: ["spd3606", "fluke179", "ht62"],
      material: "Circuito da Figura 4.3 do manual: E1 = 12 V (CH1), E2 = 20 V (CH2), R1 = 30 Ω, R2 = 50 Ω, R3 = 100 Ω (≥ 5 W) — ou valores ×100 (3 kΩ, 5 kΩ, 10 kΩ) para potências baixas.",
      passos: [
        "Montar o circuito com os dois canais independentes da SPD-3606.",
        "Medir I1, I2, I3 e V<sub>A</sub>; confirmar a lei dos nós e as leis das malhas.",
        "Sobreposição: <b>desligar</b> E2 e substituí-la por um fio; medir V<sub>A</sub>'; repetir para E1; somar.",
        "Thévenin: retirar R3, medir V<sub>AB</sub> em vazio (V<sub>Th</sub>); retirar as fontes, ligar os seus terminais em curto e medir R<sub>AB</sub> (R<sub>Th</sub>).",
        "Comparar os três resultados com o cálculo e com a simulação."
      ],
      previsoes: [
        { id: "VA", label: "V<sub>A</sub> calculado (valores da Figura 4.3)", unid: "V", sol: 12.63 },
        { id: "I3", label: "I3 calculada", unid: "mA", sol: 126.3 }
      ],
      tabela: { tipo: "comparacao", grandezas: [["I1", "mA"], ["I2", "mA"], ["I3", "mA"], ["V<sub>A</sub>", "V"], ["V<sub>Th</sub>", "V"], ["R<sub>Th</sub>", "Ω"]] },
      sim: "S7",
      perguntas: ["A soma das correntes no nó A é nula (com sinais)?", "Os três métodos deram o mesmo V<sub>A</sub>? Que desvios encontrou?"]
    },
    {
      id: "2-4",
      uc: "UC01992",
      secao: "B10",
      titulo: "O condensador em corrente contínua",
      objetivo: "Registar a carga de um condensador e determinar a constante de tempo experimental.",
      equip: ["spd3606", "fluke8808a", "mt5110", "gds2102e", "afg2225"],
      material: "R = 10 kΩ; C = 100 µF eletrolítico (respeitar a polaridade); interruptor.",
      passos: [
        "Medir C com o MT-5110 (descarregado) e R com o multímetro.",
        "Montar o circuito RC com 10 V; fechar o interruptor e registar v<sub>C</sub> de 1 em 1 s (ou com o FlukeView Forms).",
        "Traçar a curva e determinar τ experimental (instante em que v<sub>C</sub> = 63,2 % de E).",
        "Alternativa: onda quadrada de baixa frequência no AFG-2225 e observação no GDS-2102E.",
        "Explicar a diferença face a τ = R·C (tolerância do eletrolítico, resistência interna do voltímetro)."
      ],
      previsoes: [
        { id: "tau", label: "τ previsto com R = 10 kΩ e C = 100 µF", unid: "s", sol: 1 },
        { id: "v63", label: "v<sub>C</sub> ao fim de τ com E = 10 V", unid: "V", sol: 6.32 }
      ],
      tabela: { tipo: "rc", E: 10, linhas: 10 },
      sim: "S8",
      perguntas: ["O τ experimental coincide com R·C? Explique as diferenças.", "Porque é que o condensador «bloqueia» a CC depois de carregado?"]
    },
    {
      id: "2-5",
      uc: "UC01992",
      secao: "B6",
      titulo: "Mini-projeto: dimensionar a partir de uma especificação",
      objetivo: "A partir de uma bateria de 9 V, obter 3,3 V ± 3 % para uma entrada de 100 kΩ; corrente no divisor ≤ 1,5 mA; série E12; resistências de 0,25 W.",
      equip: ["spd3606", "fluke179", "ht62"],
      material: "Resistências da série E12 (0,25 W), breadboard; a fonte simula a bateria de 9 V.",
      passos: [
        "Dimensionar R1 e R2 (valores ideais e escolha E12).",
        "Verificar a tensão em vazio e em carga, a corrente e a potência de cada resistência.",
        "Simular o circuito e comparar com o cálculo.",
        "Montar, medir e comparar; justificar os desvios.",
        "Entregar: esquema, cálculos, simulação, tabela de medições e conclusão."
      ],
      previsoes: [{ id: "R1", label: "R1 escolhida (E12)", unid: "kΩ" }, { id: "R2", label: "R2 escolhida (E12)", unid: "kΩ" }],
      tabela: { tipo: "comparacao", grandezas: [["V<sub>saída</sub> em vazio", "V"], ["V<sub>saída</sub> com 100 kΩ", "V"], ["I no divisor", "mA"], ["P<sub>R1</sub>", "mW"]] },
      sim: "S6",
      perguntas: ["A especificação (3,3 V ± 3 %, I ≤ 1,5 mA) foi cumprida em carga?"]
    }
  ];
  var GUIADAS = [
    {
      id: "g-1-4",
      uc: "UC01988",
      secao: "A6",
      ferramenta: "Tinkercad",
      titulo: "Lei de Ohm com lâmpada",
      objetivo: "Pilha de 9 V e lâmpada de 12 V modelada com 48 Ω: acrescentar uma resistência para que a corrente desça para 60,2 mA.",
      passos: [
        "Montar o circuito com amperímetro em série e voltímetro na lâmpada.",
        "Acrescentar uma resistência em série para I = 60,2 mA.",
        "Medir a tensão na resistência e na lâmpada; verificar a lei das malhas."
      ],
      grandezas: [["I sem resistência", "mA", 187.5], ["R a acrescentar", "Ω", 101.5], ["V<sub>lâmpada</sub>", "V", 2.89], ["V<sub>R</sub>", "V", 6.11]]
    },
    {
      id: "g-1-5",
      uc: "UC01988",
      secao: "A6",
      ferramenta: "Tinkercad",
      titulo: "Circuito com LED, com e sem breadboard",
      objetivo: "2 pilhas AA (3 V), LED com V<sub>f</sub> ≈ 2,06 V e I<sub>f</sub> = 20 mA: calcular e verificar a resistência limitadora.",
      passos: [
        "Calcular R = (3 − 2,06) / 0,02.",
        "Circuito #1 sem breadboard; circuito #2 com breadboard.",
        "Medir V<sub>R</sub>, V<sub>LED</sub>, V<sub>bateria</sub> e I; verificar V<sub>R</sub> + V<sub>LED</sub> = V<sub>bateria</sub>.",
        "Prever e verificar: o que acontece com 3 pilhas (4,5 V)? E com R = 120 Ω?"
      ],
      grandezas: [["R calculada", "Ω", 47], ["I", "mA", 19.3], ["V<sub>LED</sub>", "V", 2.07], ["V<sub>R</sub>", "V", 0.91]]
    },
    {
      id: "g-3-3",
      uc: "UC03116",
      secao: "C3",
      ferramenta: "Multisim",
      titulo: "Simulação dos circuitos da Parte II",
      objetivo: "Desenhar e simular o circuito misto e os divisores, com e sem carga, e o circuito RC; comparar com o cálculo.",
      passos: [
        "Desenhar e simular (.op) o circuito misto e os divisores, com e sem carga.",
        "Usar um varrimento de R<sub>L</sub> e confirmar a máxima transferência de potência para R<sub>L</sub> = R<sub>Th</sub>.",
        "Simular (.tran) o circuito RC e medir τ com os cursores.",
        "Construir a tabela calculado | simulado."
      ],
      grandezas: [["R<sub>t</sub> do misto (8 + 10 // 5 Ω)", "Ω", 11.33], ["I total a 20 V", "A", 1.76], ["τ (10 kΩ, 100 µF)", "s", 1]]
    },
    {
      id: "g-3-5",
      uc: "UC03116",
      secao: "C3",
      ferramenta: "Multisim",
      titulo: "Primeiros passos no Multisim (Figura 4.3)",
      objetivo: "Desenhar o circuito com E1 = 12 V, E2 = 20 V, R1 = 30 Ω, R2 = 50 Ω, R3 = 100 Ω e medir as correntes e V<sub>A</sub>.",
      passos: [
        "Novo ficheiro; escolher a norma de símbolos IEC (quando disponível).",
        "Colocar as fontes, o símbolo de massa e R1, R2, R3.",
        "Ligar os fios e colocar rótulos de rede (A, B).",
        "Inserir três amperímetros (Indicators) e um voltímetro entre A e a massa.",
        "Simular e registar I1, I2, I3 e V<sub>A</sub>; confirmar com DC Operating Point.",
        "Guardar como .ms14 e entregar com a captura de ecrã."
      ],
      grandezas: [["V<sub>A</sub>", "V", 12.63], ["I1", "mA", -21.1], ["I2", "mA", 147.4], ["I3", "mA", 126.3]]
    }
  ];
  var SIMULADORES = [
    { id: "S1", nome: "Lei de Ohm", uc: "UC01988", secao: "A6", resumo: "Varie U e R, registe pontos e determine R pelo declive do gráfico U–I." },
    { id: "S2", nome: "Código de cores", uc: "UC01992", secao: "B1", resumo: "Leia resistências de 4 e 5 anéis geradas ao acaso." },
    { id: "S3", nome: "Multímetro virtual", uc: "UC01988", secao: "A7", resumo: "Meça tensão, corrente e resistência ligando as pontas no sítio certo." },
    { id: "S4", nome: "Gerador e osciloscópio", uc: "UC01988", secao: "A7", resumo: "Ajuste V/div e s/div e caracterize um sinal desconhecido." },
    { id: "S5", nome: "Associações de resistências", uc: "UC01992", secao: "B5", resumo: "Preveja R<sub>t</sub> e I em série, paralelo e misto." },
    { id: "S6", nome: "Divisor de tensão com carga", uc: "UC01992", secao: "B6", resumo: "Veja o efeito da carga e dimensione um divisor." },
    { id: "S7", nome: "Kirchhoff, sobreposição e Thévenin", uc: "UC01992", secao: "B7", resumo: "Calcule as correntes da rede e compare três métodos." },
    { id: "S8", nome: "Carga e descarga RC", uc: "UC01992", secao: "B10", resumo: "Meça τ no gráfico de u<sub>C</sub>(t)." },
    { id: "S9", nome: "Gerador real e recetor", uc: "UC01992", secao: "B3", resumo: "U = E − r·I, balanço de potências e rendimento." }
  ];
  var RUBRICA = [
    { id: "prep", nome: "Preparação (previsões e simulação)" },
    { id: "mont", nome: "Montagem e segurança" },
    { id: "med", nome: "Medição e registo" },
    { id: "anal", nome: "Análise e conclusões" }
  ];
  var NIVEIS = ["Insuficiente", "Suficiente", "Bom", "Muito bom"];

  // data/formulario.js
  var FORMULARIO = {
    UC01988: [
      ["Carga e corrente", "Q = n·e (e = 1,602×10<sup>−19</sup> C); I = Q/t"],
      ["ddp", "U = V<sub>A</sub> − V<sub>B</sub>"],
      ["Lei de Ohm", "U = R·I; I = U/R; R = U/I"],
      ["2.ª lei de Ohm", "R = ρ·L/S (ρ em Ω·mm²/m, L em m, S em mm²)"],
      ["Temperatura", "R<sub>2</sub> = R<sub>1</sub>[1 + α(t<sub>2</sub> − t<sub>1</sub>)]"],
      ["Potência", "P = U·I = R·I² = U²/R"],
      ["Energia e Joule", "W = P·t; W = R·I²·t; 1 Wh = 3600 J; 1 kWh = 3,6×10<sup>6</sup> J"],
      ["Rendimento", "η = P<sub>u</sub>/P<sub>a</sub>; P<sub>p</sub> = P<sub>a</sub> − P<sub>u</sub>"],
      ["Sinais", "f = 1/T; V<sub>pp</sub> = 2V<sub>p</sub>; V<sub>ef</sub> = V<sub>p</sub>/√2"],
      ["Erros", "Δ = |V<sub>m</sub> − V<sub>v</sub>|; ε = Δ/V<sub>v</sub> × 100 %"]
    ],
    UC01992: [
      ["Gerador", "U = E − r·I; I = E/(R + r)"],
      ["Recetor (f.c.e.m.)", "U = E′ + r′·I"],
      ["Ohm generalizada", "I = (ΣE − ΣE′)/ΣR"],
      ["Série", "R<sub>t</sub> = ΣR; U = ΣU<sub>i</sub>"],
      ["Paralelo", "1/R<sub>t</sub> = Σ1/R<sub>i</sub>; I = ΣI<sub>i</sub>; duas: R<sub>1</sub>R<sub>2</sub>/(R<sub>1</sub>+R<sub>2</sub>)"],
      ["Divisor de tensão", "V<sub>i</sub> = (R<sub>i</sub>/R<sub>eq</sub>)·V<sub>t</sub>"],
      ["Divisor de corrente", "I<sub>i</sub> = (R<sub>eq</sub>/R<sub>i</sub>)·I"],
      ["Kirchhoff", "ΣI<sub>entram</sub> = ΣI<sub>saem</sub>; ΣE = Σ(R·I)"],
      ["Thévenin", "E<sub>TH</sub> = U<sub>AB</sub> em vazio; R<sub>TH</sub> = R<sub>AB</sub> sem fontes"],
      ["LED", "R = (U − V<sub>f</sub>)/I<sub>f</sub>"],
      ["Condensador", "C = Q/U; τ = R·C; série 1/C = Σ1/C<sub>i</sub>; paralelo C = ΣC<sub>i</sub>"]
    ]
  };
  var ERRATA = [
    ["6007 · 28", "Rede 220 V/380 V", "230 V/400 V (valores atuais)"],
    ["6007 · 55", "Barra de ouro: «2,45·10<sup>−8</sup> Ω·m»", "resistência de 2,45·10<sup>−8</sup> Ω"],
    ["6007 · 72", "Vermelho/Verde/Vermelho/Ouro, «B: verde = 7»", "Vermelho/Violeta/Vermelho/Ouro (violeta = 7)"],
    ["6007 · 74", "«laranja, laranja, laranja, branco, preto, castanho»", "laranja, laranja, branco, preto, castanho (339 Ω)"],
    ["6007 · 83", "ρ<sub>2</sub> = 2,456·10<sup>−8</sup>", "2,459·10<sup>−8</sup> Ω·m"],
    ["6007 · 147", "«A tensão total é a mesma em todas as resistências» (série)", "A corrente é a mesma; a tensão divide-se"],
    ["6007 · 148", "Resistência «de igual valor» em série com o voltímetro", "de valor igual à resistência interna do voltímetro"],
    ["6007 · 156", "«U2 = 0,8 A; U3 = 0,4 A»", "restos de outro exercício (removidos)"],
    ["6007 · 173", "1 Wh = 3600 W/s", "1 Wh = 3600 W·s = 3600 J"],
    ["6007 · 174", "Preço 0,0930 €/kWh (2010)", "assinalado como histórico; usar o preço atual"],
    ["6007 · 116, 121, 175, 183", "Exercícios com rede de 220 V", "atualizados para 230 V (resultados recalculados)"],
    ["6008 · 19", "U = E′ + r·I", "U = E′ + r′·I"],
    ["6008 · 65", "0,010 mA + 0,001 mA = 11 mA", "0,010 A + 0,001 A = 11 mA"],
    ["6008 · 68–69", "I = 2,14 A; I<sub>1</sub> = 0,6 A; I<sub>2</sub> = 1,54 A", "2,14 mA; 0,6 mA; 1,54 mA (resistências em kΩ)"],
    ["6008 · 75", "I<sub>2</sub> = 6/1002 = 6,45 mA; I<sub>R1</sub> = 2,53 mA", "I<sub>2</sub> = 5,99 mA; I<sub>R1</sub> = 2,99 mA"],
    ["6008 · 58", "R2 = 723 Ω (arredondamento de 8,3 mA)", "R2 = 720 Ω (750 Ω normalizado)"],
    ["6008 · 118", "«Três (4) condensadores»", "Quatro condensadores"],
    ["6008 · 117–118", "Capacidades em F", "µF e µC (valores realistas)"]
  ];
  var GLOSSARIO = [
    ["Amperímetro", "Instrumento que mede a intensidade de corrente; liga-se em série."],
    ["Ampere (A)", "Unidade SI de intensidade de corrente: 1 A = 1 C/s."],
    ["Breadboard", "Placa de prototipagem sem soldadura, para muito baixa tensão."],
    ["Capacidade (C)", "Razão entre a carga acumulada e a tensão aplicada a um condensador; unidade farad (F)."],
    ["Condutor óhmico", "Condutor em que U/I é constante (verifica a lei de Ohm)."],
    ["Constante de tempo (τ)", "τ = R·C; tempo para o condensador atingir 63,2 % da carga."],
    ["Corrente alternada (CA)", "Corrente que muda periodicamente de sentido."],
    ["Corrente contínua (CC)", "Corrente com um só sentido e valor constante."],
    ["Curto-circuito", "Ligação acidental de resistência quase nula entre dois pontos com tensão."],
    ["Diferença de potencial (ddp)", "Tensão entre dois pontos: U = V<sub>A</sub> − V<sub>B</sub>; unidade volt (V)."],
    ["Divisor de tensão", "Associação em série que fornece uma fração da tensão de entrada."],
    ["Efeito de carga", "Alteração do circuito provocada pelo instrumento de medida."],
    ["Efeito Joule", "Transformação de energia elétrica em calor num condutor."],
    ["Força eletromotriz (E)", "Tensão que o gerador cria e mantém; mede-se em vazio."],
    ["Força contraeletromotriz (E′)", "Tensão de sentido contrário num recetor (motor, bateria a carregar)."],
    ["IEC 60617", "Norma internacional de símbolos gráficos para esquemas."],
    ["Malha", "Percurso fechado formado por ramos de uma rede."],
    ["Nó", "Ponto onde se ligam três ou mais condutores."],
    ["Ohmímetro", "Instrumento que mede resistência; usar sem tensão no circuito."],
    ["Osciloscópio", "Instrumento que mostra a forma de onda de uma tensão no tempo."],
    ["Potência (P)", "Energia por unidade de tempo; unidade watt (W)."],
    ["Ramo", "Percurso entre dois nós, percorrido por uma única corrente."],
    ["Rendimento (η)", "Razão entre a potência útil e a potência absorvida."],
    ["Resistividade (ρ)", "Característica do material que define a sua resistência."],
    ["Teorema de Thévenin", "Qualquer circuito linear visto de dois terminais equivale a uma fonte E<sub>TH</sub> em série com R<sub>TH</sub>."],
    ["Teorema da sobreposição", "A corrente num ramo é a soma algébrica das correntes produzidas por cada fonte isoladamente."],
    ["Tolerância", "Desvio máximo admitido em relação ao valor nominal (p. ex. ±5 %)."],
    ["True-RMS (TRMS)", "Multímetro que mede o valor eficaz verdadeiro de qualquer forma de onda."],
    ["Valor eficaz", "Valor de uma tensão alternada que produz o mesmo efeito térmico que a CC: V<sub>p</sub>/√2 na sinusoide."],
    ["Voltímetro", "Instrumento que mede tensão; liga-se em paralelo."]
  ];

  // assets/js/db.js
  var CFG = window.LAB_CONFIG || { modo: "local" };
  var CHAVE = "lab-ee-e3-v1";
  var uid = () => crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(16).slice(2);
  var agora = () => (/* @__PURE__ */ new Date()).toISOString();
  async function hash(txt) {
    try {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("lab-e3:" + txt));
      return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
    } catch {
      return "h:" + btoa(unescape(encodeURIComponent(txt)));
    }
  }
  function codigoTurma() {
    const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let s = "";
    for (let i = 0; i < 6; i++) s += a[Math.floor(Math.random() * a.length)];
    return s;
  }
  var LocalDB = class {
    constructor() {
      this.modo = "local";
      this.mem = null;
      this.user = null;
    }
    _vazio() {
      return {
        users: [],
        turmas: [],
        tentativas: [],
        submissoes: [],
        progresso: [],
        cfg: {},
        notas: [],
        perguntas: [],
        pesos: { ...CFG.pesos || { conhecimentos: 40, capacidades: 40, atitudes: 20 } },
        sessao: null
      };
    }
    _ler() {
      if (this.mem) return this.mem;
      try {
        this.mem = JSON.parse(localStorage.getItem(CHAVE)) || this._vazio();
      } catch {
        this.mem = this._vazio();
      }
      for (const [k, v2] of Object.entries(this._vazio())) if (!(k in this.mem)) this.mem[k] = v2;
      return this.mem;
    }
    _gravar() {
      try {
        localStorage.setItem(CHAVE, JSON.stringify(this.mem));
        return true;
      } catch (e) {
        console.warn("Armazenamento local indisponível ou cheio", e);
        return false;
      }
    }
    async init() {
      const d = this._ler();
      if (!d.turmas.length) d.turmas.push({ id: uid(), nome: "Turma de demonstração", ano_letivo: CFG.anoLetivo, codigo: "DEMO01" });
      if (d.sessao === "prof-local") this.user = { id: "prof-local", nome: "Professor(a)", papel: "professor" };
      else if (d.sessao) this.user = d.users.find((u) => u.id === d.sessao) || null;
      this._gravar();
      return this.user;
    }
    async registar({ nome, numero, codigo, email, pass }) {
      const d = this._ler();
      const t = d.turmas.find((t2) => t2.codigo.toUpperCase() === String(codigo || "").trim().toUpperCase());
      if (!t) throw new Error("Código de turma desconhecido. Peça o código ao professor.");
      if (d.users.some((u2) => String(u2.numero) === String(numero) && u2.turma_id === t.id))
        throw new Error("Já existe um registo com esse número nesta turma. Use «Entrar».");
      const u = {
        id: uid(),
        nome: nome.trim(),
        numero: String(numero).trim(),
        email: (email || "").trim(),
        turma_id: t.id,
        papel: "aluno",
        pass: await hash(pass),
        criado: agora()
      };
      d.users.push(u);
      d.sessao = u.id;
      this.user = u;
      this._gravar();
      return u;
    }
    async entrar({ numero, pass }) {
      const d = this._ler();
      const h = await hash(pass);
      const u = d.users.find((u2) => (String(u2.numero) === String(numero).trim() || u2.email && u2.email === String(numero).trim()) && u2.pass === h);
      if (!u) throw new Error("Número (ou email) ou palavra-passe incorretos.");
      d.sessao = u.id;
      this.user = u;
      this._gravar();
      return u;
    }
    async entrarProfessor({ pin }) {
      const ok = CFG.pinProfessorHash ? await hash(pin || "") === CFG.pinProfessorHash : CFG.pinProfessor && pin === CFG.pinProfessor;
      if (!ok) throw new Error("Código de professor incorreto.");
      const d = this._ler();
      d.sessao = "prof-local";
      this._gravar();
      this.user = { id: "prof-local", nome: "Professor(a)", papel: "professor" };
      return this.user;
    }
    async sair() {
      const d = this._ler();
      d.sessao = null;
      this.user = null;
      this._gravar();
    }
    async turmas() {
      return this._ler().turmas;
    }
    async criarTurma(nome, ano) {
      const d = this._ler();
      const t = { id: uid(), nome, ano_letivo: ano || CFG.anoLetivo, codigo: codigoTurma() };
      d.turmas.push(t);
      this._gravar();
      return t;
    }
    async alunos(turmaId) {
      return this._ler().users.filter((u) => u.papel === "aluno" && (!turmaId || u.turma_id === turmaId));
    }
    async progresso(alunoId) {
      return this._ler().progresso.filter((p) => p.aluno_id === (alunoId || this.user?.id));
    }
    async marcarProgresso(secao, estado = "estudada") {
      if (!this.user || this.user.papel !== "aluno") return;
      const d = this._ler();
      const p = d.progresso.find((p2) => p2.aluno_id === this.user.id && p2.secao === secao);
      if (p) {
        p.estado = estado;
        p.atualizado = agora();
      } else d.progresso.push({ aluno_id: this.user.id, secao, estado, atualizado: agora() });
      this._gravar();
    }
    async registarTentativa(t) {
      if (!this.user) throw new Error("Entre na sua conta para guardar o resultado.");
      const d = this._ler();
      const o = { id: uid(), aluno_id: this.user.id, fim: agora(), ...t };
      d.tentativas.push(o);
      this._gravar();
      return o;
    }
    async atualizarTentativa(id, patch) {
      const d = this._ler();
      const t = d.tentativas.find((x) => x.id === id);
      if (t) {
        Object.assign(t, patch);
        this._gravar();
      }
      return t;
    }
    async tentativas(f = {}) {
      let r = this._ler().tentativas;
      if (f.alunoId) r = r.filter((t) => t.aluno_id === f.alunoId);
      if (f.atividade) r = r.filter((t) => t.atividade === f.atividade);
      return r;
    }
    async guardarSubmissao(s) {
      if (!this.user) throw new Error("Entre na sua conta para guardar.");
      const d = this._ler();
      const ex = s.id && d.submissoes.find((x) => x.id === s.id);
      if (ex) Object.assign(ex, s, { atualizado: agora() });
      else {
        s = { id: uid(), aluno_id: this.user.id, estado: "rascunho", ...s, atualizado: agora() };
        d.submissoes.push(s);
      }
      if (!this._gravar()) throw new Error("Não foi possível guardar: o armazenamento do browser está cheio. Retire fotografias ou exporte o trabalho.");
      return ex || s;
    }
    async submissoes(f = {}) {
      let r = this._ler().submissoes;
      if (f.alunoId) r = r.filter((s) => s.aluno_id === f.alunoId);
      if (f.atividade) r = r.filter((s) => s.atividade === f.atividade);
      if (f.estado) r = r.filter((s) => s.estado === f.estado);
      return r;
    }
    async avaliarSubmissao(id, patch) {
      const d = this._ler();
      const s = d.submissoes.find((x) => x.id === id);
      if (!s) return;
      Object.assign(s, patch, { validado_por: this.user?.nome, validado_em: agora() });
      this._gravar();
      return s;
    }
    async cfgTurma(turmaId) {
      return this._ler().cfg[turmaId] || { fechadas: [], prazos: {}, solucoes: true };
    }
    async guardarCfgTurma(turmaId, c) {
      const d = this._ler();
      d.cfg[turmaId] = c;
      this._gravar();
    }
    async notas() {
      return this._ler().notas;
    }
    async guardarNota(alunoId, uc, patch) {
      const d = this._ler();
      let n = d.notas.find((n2) => n2.aluno_id === alunoId && n2.uc === uc);
      if (!n) {
        n = { aluno_id: alunoId, uc };
        d.notas.push(n);
      }
      Object.assign(n, patch);
      this._gravar();
    }
    async pesos() {
      return this._ler().pesos;
    }
    async guardarPesos(p) {
      this._ler().pesos = p;
      this._gravar();
    }
    async perguntasExtra() {
      return this._ler().perguntas;
    }
    async guardarPergunta(p) {
      const d = this._ler();
      p.id = p.id || uid();
      d.perguntas = d.perguntas.filter((x) => x.id !== p.id);
      d.perguntas.push(p);
      this._gravar();
      return p;
    }
    async apagarPergunta(id) {
      const d = this._ler();
      d.perguntas = d.perguntas.filter((x) => x.id !== id);
      this._gravar();
    }
    async ficheiro(file, { maxLado = 1e3 } = {}) {
      if (file.type.startsWith("image/")) {
        const url = await reduzirImagem(file, maxLado, 0.7);
        return { nome: file.name, tipo: "image/jpeg", tamanho: Math.round(url.length * 0.75), dataUrl: url };
      }
      return { nome: file.name, tipo: file.type || "application/octet-stream", tamanho: file.size, nota: "No modo local só se guarda o nome do ficheiro; entregue-o também no Teams." };
    }
    // pacote do aluno: tudo o que é seu, para entregar ao professor
    async pacoteAluno() {
      const d = this._ler();
      const u = this.user;
      return {
        formato: "lab-e3-pacote",
        versao: 1,
        exportado: agora(),
        aluno: { ...u, pass: void 0 },
        turma: d.turmas.find((t) => t.id === u.turma_id),
        tentativas: d.tentativas.filter((t) => t.aluno_id === u.id),
        submissoes: d.submissoes.filter((s) => s.aluno_id === u.id),
        progresso: d.progresso.filter((p) => p.aluno_id === u.id)
      };
    }
    async importarPacote(p) {
      if (!p || p.formato !== "lab-e3-pacote") throw new Error("Ficheiro inválido: não é um pacote de trabalho do site.");
      const d = this._ler();
      if (p.turma && !d.turmas.some((t) => t.id === p.turma.id)) d.turmas.push(p.turma);
      const ex = d.users.find((u) => u.id === p.aluno.id);
      if (!ex) d.users.push({ ...p.aluno, importado: agora() });
      const junta = (lista, novos, chave = "id") => {
        for (const n of novos || []) {
          const i = lista.findIndex((x) => x[chave] === n[chave]);
          if (i >= 0) lista[i] = { ...lista[i], ...n, estado: lista[i].validado_em ? lista[i].estado : n.estado };
          else lista.push(n);
        }
      };
      junta(d.tentativas, p.tentativas);
      junta(d.submissoes, p.submissoes);
      for (const pr of p.progresso || []) if (!d.progresso.some((x) => x.aluno_id === pr.aluno_id && x.secao === pr.secao)) d.progresso.push(pr);
      if (!this._gravar()) throw new Error("O armazenamento do browser está cheio.");
      return p.aluno.nome;
    }
    async backup() {
      const d = { ...this._ler() };
      delete d.sessao;
      return d;
    }
  };
  var SupabaseDB = class {
    constructor() {
      this.modo = "supabase";
      this.user = null;
    }
    async init() {
      if (!window.supabase) throw new Error("Biblioteca Supabase não carregada.");
      this.sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey);
      const { data } = await this.sb.auth.getSession();
      if (data.session) await this._carregarPerfil(data.session.user.id);
      return this.user;
    }
    async _carregarPerfil(id) {
      const { data, error } = await this.sb.from("perfis").select("*").eq("id", id).single();
      if (error) throw error;
      this.user = data;
      return data;
    }
    _ok({ data, error }) {
      if (error) throw new Error(error.message);
      return data;
    }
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
      if (u.papel !== "professor") {
        await this.sair();
        throw new Error("Esta conta não tem perfil de professor.");
      }
      return u;
    }
    async sair() {
      await this.sb.auth.signOut();
      this.user = null;
    }
    async turmas() {
      return this._ok(await this.sb.from("turmas").select("*").order("nome"));
    }
    async criarTurma(nome, ano) {
      return this._ok(await this.sb.from("turmas").insert({ nome, ano_letivo: ano || CFG.anoLetivo, codigo: codigoTurma(), professor_id: this.user.id }).select().single());
    }
    async alunos(turmaId) {
      let q = this.sb.from("perfis").select("*").eq("papel", "aluno");
      if (turmaId) q = q.eq("turma_id", turmaId);
      return this._ok(await q.order("nome"));
    }
    async progresso(alunoId) {
      return this._ok(await this.sb.from("progresso").select("*").eq("aluno_id", alunoId || this.user.id));
    }
    async marcarProgresso(secao, estado = "estudada") {
      if (!this.user || this.user.papel !== "aluno") return;
      await this.sb.from("progresso").upsert({ aluno_id: this.user.id, secao, estado, atualizado: agora() });
    }
    async registarTentativa(t) {
      return this._ok(await this.sb.from("tentativas").insert({ ...t, aluno_id: this.user.id }).select().single());
    }
    async atualizarTentativa(id, patch) {
      return this._ok(await this.sb.from("tentativas").update(patch).eq("id", id).select().single());
    }
    async tentativas(f = {}) {
      let q = this.sb.from("tentativas").select("*");
      if (f.alunoId) q = q.eq("aluno_id", f.alunoId);
      if (f.atividade) q = q.eq("atividade", f.atividade);
      return this._ok(await q.order("fim", { ascending: false }));
    }
    async guardarSubmissao(s) {
      const row = { ...s, aluno_id: s.aluno_id || this.user.id, atualizado: agora() };
      if (!row.id) delete row.id;
      return this._ok(await this.sb.from("submissoes").upsert(row).select().single());
    }
    async submissoes(f = {}) {
      let q = this.sb.from("submissoes").select("*");
      if (f.alunoId) q = q.eq("aluno_id", f.alunoId);
      if (f.atividade) q = q.eq("atividade", f.atividade);
      if (f.estado) q = q.eq("estado", f.estado);
      return this._ok(await q.order("atualizado", { ascending: false }));
    }
    async avaliarSubmissao(id, patch) {
      return this._ok(await this.sb.from("submissoes").update({ ...patch, validado_por: this.user.nome, validado_em: agora() }).eq("id", id).select().single());
    }
    async cfgTurma(turmaId) {
      const r = this._ok(await this.sb.from("config_turma").select("config").eq("turma_id", turmaId).maybeSingle());
      return r?.config || { fechadas: [], prazos: {}, solucoes: true };
    }
    async guardarCfgTurma(turmaId, config) {
      this._ok(await this.sb.from("config_turma").upsert({ turma_id: turmaId, config }));
    }
    async notas() {
      return this._ok(await this.sb.from("notas").select("*"));
    }
    async guardarNota(alunoId, uc, patch) {
      this._ok(await this.sb.from("notas").upsert({ aluno_id: alunoId, uc, ...patch }));
    }
    async pesos() {
      const r = this._ok(await this.sb.from("config_turma").select("config").eq("turma_id", "00000000-0000-0000-0000-000000000000").maybeSingle());
      return r?.config?.pesos || CFG.pesos;
    }
    async guardarPesos(p) {
      this._ok(await this.sb.from("config_turma").upsert({ turma_id: "00000000-0000-0000-0000-000000000000", config: { pesos: p } }));
    }
    async perguntasExtra() {
      return (this._ok(await this.sb.from("perguntas_extra").select("*")) || []).map((r) => ({ ...r.dados, id: r.id }));
    }
    async guardarPergunta(p) {
      const { id, ...dados } = p;
      const row = { uc: p.uc, dados, autor: this.user.id };
      if (id) row.id = id;
      return this._ok(await this.sb.from("perguntas_extra").upsert(row).select().single());
    }
    async apagarPergunta(id) {
      this._ok(await this.sb.from("perguntas_extra").delete().eq("id", id));
    }
    async ficheiro(file) {
      let corpo = file, tipo = file.type;
      if (file.type.startsWith("image/")) {
        const url = await reduzirImagem(file, 1400, 0.8);
        corpo = await (await fetch(url)).blob();
        tipo = "image/jpeg";
      }
      const caminho = `${this.user.id}/${uid()}-${file.name.replace(/[^\w.-]/g, "_")}`;
      const r = await this.sb.storage.from("submissoes").upload(caminho, corpo, { contentType: tipo });
      if (r.error) throw new Error(r.error.message);
      const s = await this.sb.storage.from("submissoes").createSignedUrl(caminho, 60 * 60 * 24 * 7);
      return { nome: file.name, tipo, tamanho: file.size, caminho, url: s.data?.signedUrl };
    }
    async urlFicheiro(caminho) {
      const s = await this.sb.storage.from("submissoes").createSignedUrl(caminho, 3600);
      return s.data?.signedUrl;
    }
    async pacoteAluno() {
      return {
        formato: "lab-e3-pacote",
        versao: 1,
        exportado: agora(),
        aluno: this.user,
        tentativas: await this.tentativas({ alunoId: this.user.id }),
        submissoes: await this.submissoes({ alunoId: this.user.id }),
        progresso: await this.progresso()
      };
    }
    async importarPacote() {
      throw new Error("No modo Supabase os trabalhos já estão na base de dados: não é preciso importar.");
    }
    async backup() {
      return { turmas: await this.turmas(), alunos: await this.alunos(), tentativas: await this.tentativas(), submissoes: await this.submissoes(), notas: await this.notas() };
    }
  };
  function reduzirImagem(file, maxLado, q) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => {
        const im = new Image();
        im.onload = () => {
          const k = Math.min(1, maxLado / Math.max(im.width, im.height));
          const c = document.createElement("canvas");
          c.width = Math.round(im.width * k);
          c.height = Math.round(im.height * k);
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          res(c.toDataURL("image/jpeg", q));
        };
        im.onerror = () => rej(new Error("Imagem inválida."));
        im.src = fr.result;
      };
      fr.onerror = () => rej(new Error("Não foi possível ler o ficheiro."));
      fr.readAsDataURL(file);
    });
  }
  async function criarDB() {
    if (CFG.modo === "supabase" && CFG.supabaseUrl && CFG.supabaseAnonKey) {
      try {
        const db2 = new SupabaseDB();
        await db2.init();
        return db2;
      } catch (e) {
        console.error("Supabase indisponível — a usar o modo local.", e);
      }
    }
    const db = new LocalDB();
    await db.init();
    return db;
  }

  // assets/js/ui.js
  var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var $ = (sel2, el = document) => el.querySelector(sel2);
  var $$ = (sel2, el = document) => [...el.querySelectorAll(sel2)];
  var P = {
    livro: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/>',
    sim: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M6 13l3-4 3 3 3-5 3 6"/><path d="M8 21h8M12 17v4"/>',
    bancada: '<path d="M3 10h18M5 10v10M19 10v10"/><rect x="6" y="4" width="6" height="6" rx="1"/><path d="M14 6h4v4"/>',
    osc: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M6 13c2-6 3-6 4 0s2 6 4 0 2-6 4 0"/>',
    gen: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M6 12h2l1-3 2 6 2-6 1 3h4"/>',
    fonte: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="15" r="1.6"/><circle cx="16" cy="15" r="1.6"/><path d="M7 9h4M15 9h2"/>',
    mult: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><rect x="8.5" y="5" width="7" height="4" rx=".5"/><circle cx="12" cy="14" r="2.6"/><path d="M12 14l1.6-1.6"/>',
    cap: '<path d="M4 12h6M14 12h6M10 6v12M14 6v12"/>',
    formula: '<path d="M7 4h10M7 20h10M8 4l6 8-6 8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    prof: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    lua: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    projetar: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>',
    seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    voltar: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    escudo: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',
    camara: '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    lixo: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    grafico: '<path d="M4 20V4M4 20h16"/><path d="M7 15l4-4 3 3 5-6"/>',
    copiar: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'
  };
  var icon = (n, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;
  function fmt(v2, dec = 3) {
    if (v2 === null || v2 === void 0 || v2 === "" || !isFinite(v2)) return "—";
    const a = Math.abs(v2);
    let d = dec;
    if (a !== 0 && a < 1) d = Math.max(dec, Math.ceil(-Math.log10(a)) + 2);
    return Number(v2).toLocaleString("pt-PT", { maximumFractionDigits: Math.min(d, 8), useGrouping: a >= 1e4 });
  }
  function num(txt) {
    if (txt === null || txt === void 0) return NaN;
    let s = String(txt).trim().replace(/\s/g, "").replace("−", "-");
    if (!s) return NaN;
    if (s.includes(",") && s.includes(".")) s = s.replace(/\./g, "");
    s = s.replace(",", ".");
    const m = s.match(/^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)\s*([a-zA-Zµ]*)$/i);
    if (!m) return NaN;
    let v2 = parseFloat(m[1]);
    const suf = m[2];
    const mult = { k: 1e3, K: 1e3, M: 1e6, m: 1e-3, u: 1e-6, "µ": 1e-6, n: 1e-9, p: 1e-12 };
    if (suf && suf.length === 1 && mult[suf]) v2 *= mult[suf];
    return v2;
  }
  var perto = (v2, alvo, tol = 0.02) => isFinite(v2) && (alvo === 0 ? Math.abs(v2) < 1e-9 : Math.abs(v2 - alvo) <= Math.abs(alvo) * tol + 1e-12);
  var nota20 = (p, m) => m ? Math.round(p / m * 200) / 10 : 0;
  var pct = (p, m) => m ? Math.round(p / m * 100) : 0;
  var UCNOME = { UC01988: "Analisar o funcionamento de circuitos", UC01992: "Implementar circuitos com componentes passivos", UC03116: "Desenho esquemático e simulação" };
  var toastBox;
  function aviso(msg, tipo = "ok") {
    if (!toastBox) {
      toastBox = document.createElement("div");
      toastBox.className = "toast-container position-fixed bottom-0 end-0 p-3";
      document.body.appendChild(toastBox);
    }
    const t = document.createElement("div");
    t.className = "toast align-items-center border-0 show";
    t.setAttribute("role", tipo === "erro" ? "alert" : "status");
    t.style.background = tipo === "erro" ? "var(--bad)" : tipo === "info" ? "var(--accent)" : "var(--ok)";
    t.style.color = "#fff";
    t.innerHTML = `<div class="d-flex"><div class="toast-body">${msg}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" aria-label="Fechar"></button></div>`;
    t.querySelector("button").onclick = () => t.remove();
    toastBox.appendChild(t);
    setTimeout(() => t.remove(), tipo === "erro" ? 7e3 : 3500);
  }
  function janela({ titulo, corpo, botoes = [], grande = false }) {
    const m = document.createElement("div");
    m.className = "modal fade";
    m.tabIndex = -1;
    m.innerHTML = `<div class="modal-dialog ${grande ? "modal-xl" : "modal-lg"} modal-dialog-scrollable"><div class="modal-content">
    <div class="modal-header"><h2 class="modal-title h4">${titulo}</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button></div>
    <div class="modal-body">${corpo}</div>
    <div class="modal-footer">${botoes.map((b, i) => `<button type="button" class="btn ${b.classe || "btn-outline-secondary"}" data-i="${i}">${b.texto}</button>`).join("")}
      <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Fechar</button></div></div></div>`;
    document.body.appendChild(m);
    const md = new bootstrap.Modal(m);
    m.querySelectorAll("[data-i]").forEach((b) => b.onclick = () => botoes[+b.dataset.i].acao?.(m, md));
    m.addEventListener("hidden.bs.modal", () => m.remove());
    md.show();
    return { el: m, md };
  }
  function guardarFicheiro(nome, conteudo, mime = "text/plain") {
    try {
      const b = new Blob([conteudo], { type: mime + ";charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = nome;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 1500);
    } catch (e) {
      console.warn(e);
    }
    const curto = conteudo.length < 4e5;
    janela({
      titulo: "Ficheiro «" + esc(nome) + "»",
      corpo: `<p>Se o ficheiro não foi descarregado (alguns visualizadores bloqueiam transferências), copie o conteúdo abaixo e guarde-o num ficheiro com o nome <code>${esc(nome)}</code>.</p>
      ${curto ? `<textarea class="form-control mono" rows="10" readonly id="txt-ficheiro">${esc(conteudo)}</textarea>` : "<p>O conteúdo é demasiado grande para mostrar aqui.</p>"}`,
      botoes: curto ? [{ texto: icon("copiar", 18) + " Copiar", classe: "btn-primary", acao: async (m) => {
        const ta = m.querySelector("#txt-ficheiro");
        try {
          await navigator.clipboard.writeText(ta.value);
          aviso("Copiado.");
        } catch {
          ta.focus();
          ta.select();
          aviso("Selecionado: use Ctrl+C.", "info");
        }
      } }] : []
    });
  }
  function csv(linhas) {
    return "\uFEFF" + linhas.map((l) => l.map((c) => {
      const s = String(c ?? "");
      return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(";")).join("\r\n");
  }
  function lerFicheiroTexto(file) {
    return new Promise((res, rej) => {
      const f = new FileReader();
      f.onload = () => res(f.result);
      f.onerror = rej;
      f.readAsText(file);
    });
  }
  var baralhar = (a) => {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  };
  var sorteio = (a) => a[Math.floor(Math.random() * a.length)];
  var dataPt = (iso) => iso ? new Date(iso).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short" }) : "—";
  function cssVar(n) {
    return getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  }

  // assets/js/quiz.js
  var CORES = [
    ["preto", "#111111"],
    ["castanho", "#7A4A23"],
    ["vermelho", "#D0312D"],
    ["laranja", "#F07F13"],
    ["amarelo", "#F6D21E"],
    ["verde", "#2E9D4A"],
    ["azul", "#2F5FD0"],
    ["violeta", "#8A3FC4"],
    ["cinzento", "#8E8E8E"],
    ["branco", "#F4F4F4"]
  ];
  var OURO = ["dourado", "#C9A227"];
  var PRATA = ["prateado", "#BFC5CC"];
  var TOL = { 1: ["castanho", "#7A4A23"], 2: ["vermelho", "#D0312D"], 5: OURO, 10: PRATA };
  var E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
  var E24 = [1, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2, 2.2, 2.4, 2.7, 3, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1];
  function ohms(v2) {
    if (v2 >= 1e6) return fmt(v2 / 1e6, 3) + " MΩ";
    if (v2 >= 1e3) return fmt(v2 / 1e3, 3) + " kΩ";
    return fmt(v2, 3) + " Ω";
  }
  function resistenciaAleatoria(cincoAneis = false) {
    if (!cincoAneis) {
      const base = sorteio(E24), exp2 = Math.floor(Math.random() * 6);
      const d1 = Math.floor(base), d2 = Math.round(base * 10 % 10);
      const valor2 = (d1 * 10 + d2) * 10 ** exp2;
      const tol2 = sorteio([5, 5, 10]);
      return { valor: valor2, tol: tol2, faixas: [CORES[d1], CORES[d2], CORES[exp2], TOL[tol2]] };
    }
    const d = [1 + Math.floor(Math.random() * 9), Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)];
    const exp = Math.floor(Math.random() * 4);
    const valor = (d[0] * 100 + d[1] * 10 + d[2]) * 10 ** exp;
    const tol = sorteio([1, 2]);
    return { valor, tol, faixas: [CORES[d[0]], CORES[d[1]], CORES[d[2]], CORES[exp], TOL[tol]] };
  }
  function svgResistencia(faixas, w = 320) {
    const n = faixas.length, xs = n === 4 ? [92, 122, 152, 222] : [86, 112, 138, 164, 226];
    return `<svg viewBox="0 0 320 100" width="${w}" role="img" aria-label="Resistência com anéis ${faixas.map((f) => f[0]).join(", ")}">
    <line x1="0" y1="50" x2="320" y2="50" stroke="#8A8F94" stroke-width="5"/>
    <rect x="62" y="22" width="196" height="56" rx="24" fill="#E8D3A8" stroke="#8C7550" stroke-width="2"/>
    ${faixas.map((f, i) => `<rect x="${xs[i]}" y="22" width="14" height="56" fill="${f[1]}" stroke="rgba(0,0,0,.25)"/>`).join("")}
  </svg><div class="small txt-muted">Anéis: ${faixas.map((f) => f[0]).join(" · ")}</div>`;
  }
  var rnd = (v2, d = 3) => Number(v2.toPrecision(d));
  var GERADORES = {
    ohmI: () => {
      const U = sorteio([4.5, 9, 12, 24]), R = sorteio(E12) * sorteio([100, 1e3]);
      return { enunciado: `Uma resistência de <b>${ohms(R)}</b> está ligada a <b>${fmt(U)} V</b>. Que corrente a percorre?`, resp: U / R * 1e3, unid: "mA", exp: `I = U / R = ${fmt(U)} / ${fmt(R)} = ${fmt(U / R * 1e3)} mA` };
    },
    ohmRrede: () => {
      const P2 = sorteio([500, 1e3, 1500, 2e3, 2200, 3e3]);
      return { enunciado: `Um aquecedor de <b>${P2} W</b> funciona na rede de <b>230 V</b>. Qual a sua resistência?`, resp: 230 * 230 / P2, unid: "Ω", exp: `R = U² / P = 230² / ${P2} = ${fmt(230 * 230 / P2)} Ω` };
    },
    energia: () => {
      const P2 = sorteio([60, 100, 750, 1200, 2e3]), h = sorteio([0.5, 1, 2, 3]), d = 30;
      return { enunciado: `Um recetor de <b>${P2} W</b> funciona <b>${fmt(h)} h</b> por dia durante <b>${d} dias</b>. Que energia consome?`, resp: P2 * h * d / 1e3, unid: "kWh", exp: `W = P · t = ${P2 / 1e3} kW × ${fmt(h * d)} h = ${fmt(P2 * h * d / 1e3)} kWh` };
    },
    carga: () => {
      const I = sorteio([0.5, 2, 5, 10]), t = sorteio([10, 30, 60, 120]);
      return { enunciado: `Uma corrente constante de <b>${fmt(I)} A</b> circula durante <b>${t} s</b>. Que carga atravessa o condutor?`, resp: I * t, unid: "C", exp: `Q = I · t = ${fmt(I)} × ${t} = ${fmt(I * t)} C` };
    },
    vef: () => {
      const Vp = sorteio([5, 10, 12, 17, 325]);
      return { enunciado: `Uma tensão sinusoidal tem valor de pico <b>${Vp} V</b>. Qual o valor eficaz?`, resp: Vp / Math.SQRT2, unid: "V", exp: `V<sub>ef</sub> = V<sub>p</sub> / √2 = ${Vp} / 1,414 = ${fmt(Vp / Math.SQRT2)} V` };
    },
    freq: () => {
      const dv = sorteio([4, 5, 8]), sd = sorteio([0.1, 0.2, 0.5, 1]);
      return { enunciado: `No osciloscópio, um período ocupa <b>${dv} divisões</b> com a base de tempo em <b>${fmt(sd)} ms/div</b>. Qual a frequência?`, resp: 1e3 / (dv * sd), unid: "Hz", exp: `T = ${dv} × ${fmt(sd)} ms = ${fmt(dv * sd)} ms → f = 1/T = ${fmt(1e3 / (dv * sd))} Hz` };
    },
    resistividade: () => {
      const L = sorteio([10, 50, 100, 600]), S10 = sorteio([1.5, 2.5, 4]);
      return { enunciado: `Fio de cobre (ρ = 0,0172 Ω·mm²/m) com <b>${L} m</b> e <b>${fmt(S10)} mm²</b>. Qual a resistência a 20 °C?`, resp: 0.0172 * L / S10, unid: "Ω", exp: `R = ρ · L / S = 0,0172 × ${L} / ${fmt(S10)} = ${fmt(0.0172 * L / S10)} Ω` };
    },
    rendimento: () => {
      const Pa = sorteio([500, 800, 1150, 2e3]), e = sorteio([0.7, 0.75, 0.8, 0.85, 0.9]);
      const Pu = Pa * e;
      return { enunciado: `Um motor absorve <b>${Pa} W</b> e fornece <b>${fmt(Pu)} W</b> de potência útil. Qual o rendimento?`, resp: e * 100, unid: "%", exp: `η = P<sub>u</sub> / P<sub>a</sub> = ${fmt(Pu)} / ${Pa} = ${fmt(e * 100)} %` };
    },
    gerador: () => {
      const E = sorteio([4.5, 9, 12]), ri = sorteio([0.1, 0.2, 0.5, 1]), I = sorteio([0.5, 1, 2, 4]);
      return { enunciado: `Um gerador com <b>E = ${fmt(E)} V</b> e <b>r<sub>i</sub> = ${fmt(ri)} Ω</b> fornece <b>${fmt(I)} A</b>. Qual a tensão aos terminais?`, resp: E - ri * I, unid: "V", exp: `U = E − r<sub>i</sub>·I = ${fmt(E)} − ${fmt(ri)} × ${fmt(I)} = ${fmt(E - ri * I)} V` };
    },
    serie: () => {
      const R = [sorteio(E12) * 10, sorteio(E12) * 10, sorteio(E12) * 100].map((v2) => rnd(v2)), U = sorteio([12, 24]);
      const Rt = R.reduce((a, b) => a + b);
      return { enunciado: `Três resistências de <b>${R.map(ohms).join("</b>, <b>")}</b> estão em série a <b>${U} V</b>. Qual a corrente?`, resp: U / Rt * 1e3, unid: "mA", exp: `R<sub>t</sub> = ${fmt(Rt)} Ω; I = ${U} / ${fmt(Rt)} = ${fmt(U / Rt * 1e3)} mA` };
    },
    paralelo: () => {
      const a = rnd(sorteio(E12) * 100), b = rnd(sorteio(E12) * 100);
      return { enunciado: `Qual a resistência equivalente de <b>${ohms(a)}</b> em paralelo com <b>${ohms(b)}</b>?`, resp: a * b / (a + b), unid: "Ω", exp: `R<sub>eq</sub> = R1·R2 / (R1 + R2) = ${fmt(a * b / (a + b))} Ω` };
    },
    divisor: () => {
      const V = sorteio([5, 9, 12, 24]), a = rnd(sorteio(E12) * 1e3), b = rnd(sorteio(E12) * 1e3);
      return { enunciado: `Divisor de tensão em vazio: <b>V<sub>in</sub> = ${V} V</b>, <b>R1 = ${ohms(a)}</b> (em cima), <b>R2 = ${ohms(b)}</b> (em baixo). Qual a tensão de saída em R2?`, resp: V * b / (a + b), unid: "V", exp: `V<sub>out</sub> = V<sub>in</sub> · R2 / (R1 + R2) = ${fmt(V * b / (a + b))} V` };
    },
    led: () => {
      const U = sorteio([5, 9, 12]), [cor, Vf] = sorteio([["vermelho", 1.8], ["verde", 2.1], ["azul", 3.1]]);
      return { enunciado: `Um LED ${cor} (V<sub>f</sub> = ${fmt(Vf)} V; I<sub>f</sub> = 20 mA) é alimentado a <b>${U} V</b>. Que resistência limitadora é necessária (valor calculado)?`, resp: (U - Vf) / 0.02, unid: "Ω", exp: `R = (U − V<sub>f</sub>) / I = (${U} − ${fmt(Vf)}) / 0,02 = ${fmt((U - Vf) / 0.02)} Ω` };
    },
    tau: () => {
      const R = sorteio([1, 4.7, 10, 47, 100]), C = sorteio([1, 10, 22, 47, 100]);
      return { enunciado: `Um circuito RC tem <b>R = ${fmt(R)} kΩ</b> e <b>C = ${C} µF</b>. Qual a constante de tempo?`, resp: R * 1e3 * C * 1e-6, unid: "s", exp: `τ = R·C = ${fmt(R * 1e3)} × ${C}×10<sup>−6</sup> = ${fmt(R * C / 1e3)} s` };
    },
    condSerie: () => {
      const a = sorteio([4, 6, 10, 12, 22]), b = sorteio([4, 6, 12, 15, 47]);
      return { enunciado: `Dois condensadores de <b>${a} µF</b> e <b>${b} µF</b> estão em série. Qual a capacidade equivalente?`, resp: a * b / (a + b), unid: "µF", exp: `C = C1·C2 / (C1 + C2) = ${fmt(a * b / (a + b))} µF` };
    },
    ohmGen: () => {
      const E = sorteio([12, 24]), Ep = sorteio([6, 9, 10]), rr = sorteio([0.5, 1, 2]);
      return { enunciado: `Um gerador de <b>${E} V</b> carrega uma bateria de <b>E′ = ${Ep} V</b>; a resistência total do circuito é <b>${fmt(rr)} Ω</b>. Qual a corrente?`, resp: (E - Ep) / rr, unid: "A", exp: `I = (E − E′) / ΣR = (${E} − ${Ep}) / ${fmt(rr)} = ${fmt((E - Ep) / rr)} A` };
    },
    no: () => {
      const a = sorteio([2, 3, 5]), b = sorteio([1, 4, 6]), c = sorteio([1, 2]);
      return { enunciado: `Num nó entram <b>${a} A</b> e <b>${b} A</b>; sai uma corrente de <b>${c} A</b> e outra desconhecida. Qual o valor da desconhecida?`, resp: a + b - c, unid: "A", exp: `ΣI<sub>entram</sub> = ΣI<sub>saem</sub> → ${a} + ${b} = ${c} + I → I = ${a + b - c} A` };
    }
  };
  function numerica(g, pref) {
    const q = GERADORES[g]();
    return { id: (pref || "num") + "-" + g, tipo: "num", tol: 0.02, ...q };
  }
  var mcBanco = (lista, pref) => (lista || []).map((q, i) => ({ id: `${pref}-${i + 1}`, tipo: "mc", enunciado: q.q, ops: q.ops, ok: q.ok, exp: q.exp || "" }));
  var MA = mcBanco(banco_default.mini_quiz.A, "MA");
  var MB = mcBanco(banco_default.mini_quiz.B, "MB");
  var MC = mcBanco(banco_default.mini_quiz.C, "MC");
  var Q1 = mcBanco(banco_default.quiz_manual.UC01988, "Q1");
  var Q2 = mcBanco(banco_default.quiz_manual.UC01992, "Q2");
  var Q3 = mcBanco(banco_default.quiz_manual.UC03116, "Q3");
  var VF_DIAG = [
    ["Um relâmpago é um fenómeno elétrico.", true],
    ["A corrente elétrica é o movimento desordenado de neutrões.", false],
    ["O corpo humano é bom condutor de eletricidade.", true],
    ["Uma barra de plástico friccionada em lã atrai pedaços de papel.", true],
    ["Com o interruptor fechado, num circuito bem montado, há corrente.", true],
    ["As pilhas são recetores.", false],
    ["A corrente elétrica mede-se em volt.", false],
    ["A corrente alternada muda periodicamente de sentido.", true],
    ["A água destilada é boa condutora.", false],
    ["Mais eletrões por segundo numa secção significa maior corrente.", true]
  ].map(([t, v2], i) => ({ id: "DG-" + (i + 1), tipo: "vf", enunciado: t, ok: v2, exp: "" }));
  var SIMBOLOS = {
    id: "C-simb",
    tipo: "corr",
    enunciado: "Faça corresponder cada símbolo IEC 60617 ao nome do componente.",
    pares: [
      ["c_s_resistencia", "Resistência"],
      ["c_s_condensador", "Condensador"],
      ["c_s_cond_polarizado", "Condensador polarizado (eletrolítico)"],
      ["c_s_ldr", "LDR"],
      ["c_s_fusivel", "Fusível"],
      ["c_s_pilha", "Pilha / bateria"]
    ],
    exp: "Tabela de símbolos IEC 60617 (secção C1)."
  };
  var ORDEM_K = {
    id: "B-kirch-ordem",
    tipo: "ordem",
    enunciado: "Ordene os passos do procedimento de aplicação das leis de Kirchhoff.",
    itens: [
      "Arbitrar o sentido de cada corrente",
      "Marcar as polaridades nas resistências",
      "Marcar as polaridades das f.e.m.",
      "Arbitrar o sentido de circulação em cada malha",
      "Escrever as equações (nós − 1 pela LKC; restantes pela LKT)",
      "Resolver o sistema e interpretar os sinais"
    ],
    exp: "Secção B7 — procedimento de aplicação."
  };
  var ORDEM_MULT = {
    id: "A-mult-ordem",
    tipo: "ordem",
    enunciado: "Ordene os passos para medir a corrente num circuito com o multímetro.",
    itens: [
      "Desligar a alimentação do circuito",
      "Escolher a função de corrente e a escala mais alta",
      "Ligar a ponta vermelha ao borne A (ou mA)",
      "Abrir o circuito e ligar o multímetro em série",
      "Ligar a alimentação e ler o valor",
      "Desligar e voltar a ponta vermelha ao borne V"
    ],
    exp: "Secção A7 e ficha do multímetro."
  };
  var ABERTA = {
    UC01988: { id: "A-aberta", tipo: "aberta", enunciado: "Explique, por palavras suas, porque é que o voltímetro tem de ter uma resistência interna muito elevada e o amperímetro muito baixa.", max: 2 },
    UC01992: { id: "B-aberta", tipo: "aberta", enunciado: "Num divisor de tensão com carga, porque se escolhe a corrente em R2 igual a cerca de 10 % da corrente de carga? Justifique.", max: 2 },
    UC03116: { id: "C-aberta", tipo: "aberta", enunciado: "A simulação de um divisor deu 4,90 V e a medição em bancada deu 4,78 V. Indique três razões possíveis para a diferença.", max: 2 }
  };
  var QUIZZES = [
    { id: "QA", titulo: "Mini-quiz da Parte A", uc: "UC01988", modo: "formativo", desc: "6 perguntas de síntese (manual-apresentação).", gerar: () => baralhar(MA) },
    { id: "Q1", titulo: "Quiz Q1 — grandezas, medição, geradores", uc: "UC01988", modo: "formativo", desc: "12 perguntas do banco do manual.", gerar: () => baralhar(Q1) },
    { id: "N1", titulo: "Cálculo — UC01988 (valores sorteados)", uc: "UC01988", modo: "formativo", desc: "8 cálculos com valores diferentes em cada tentativa.", gerar: () => baralhar(["ohmI", "ohmRrede", "energia", "carga", "vef", "freq", "resistividade", "rendimento"]).map((g) => numerica(g, "N1")) },
    { id: "DG1", titulo: "Diagnóstico — fenómenos e circuitos", uc: "UC01988", modo: "formativo", desc: "Verdadeiro / falso (ficha diagnóstica da escola).", gerar: () => baralhar(VF_DIAG) },
    { id: "QB", titulo: "Mini-quiz da Parte B", uc: "UC01992", modo: "formativo", desc: "6 perguntas de síntese (manual-apresentação).", gerar: () => baralhar(MB) },
    { id: "Q2", titulo: "Quiz Q2 — componentes e análise de circuitos", uc: "UC01992", modo: "formativo", desc: "12 perguntas do banco do manual.", gerar: () => baralhar(Q2) },
    { id: "N2", titulo: "Cálculo — UC01992 (valores sorteados)", uc: "UC01992", modo: "formativo", desc: "8 cálculos com valores diferentes em cada tentativa.", gerar: () => baralhar(["gerador", "serie", "paralelo", "divisor", "led", "tau", "condSerie", "ohmGen", "no"]).slice(0, 8).map((g) => numerica(g, "N2")) },
    { id: "CC", titulo: "Código de cores", uc: "UC01992", modo: "formativo", desc: "Leia 6 resistências geradas ao acaso.", gerar: () => Array.from({ length: 6 }, (_, i) => {
      const x = resistenciaAleatoria(i >= 4);
      return { id: "CC-" + (i >= 4 ? "5" : "4"), tipo: "cores", faixas: x.faixas, enunciado: "Qual o valor nominal desta resistência?", resp: x.valor, unid: "Ω", tol: 5e-3, exp: `${x.faixas.map((f) => f[0]).join(" · ")} → ${ohms(x.valor)} ± ${x.tol} %` };
    }) },
    { id: "QC", titulo: "Mini-quiz da Parte C", uc: "UC03116", modo: "formativo", desc: "4 perguntas de síntese + símbolos IEC.", gerar: () => [...baralhar(MC), SIMBOLOS] },
    { id: "Q3", titulo: "Quiz Q3 — representação e simulação", uc: "UC03116", modo: "formativo", desc: "12 perguntas do banco do manual.", gerar: () => baralhar(Q3) },
    { id: "T1", titulo: "Teste — UC01988", uc: "UC01988", modo: "teste", tempo: 30, desc: "12 itens, 30 min, uma tentativa.", gerar: (extra) => [...baralhar([...Q1, ...MA]).slice(0, 6), ...baralhar(["ohmI", "energia", "vef", "rendimento", "resistividade"]).slice(0, 4).map((g) => numerica(g, "T1")), ORDEM_MULT, ABERTA.UC01988, ...extra] },
    { id: "T2", titulo: "Teste — UC01992", uc: "UC01992", modo: "teste", tempo: 30, desc: "12 itens, 30 min, uma tentativa.", gerar: (extra) => [...baralhar([...Q2, ...MB]).slice(0, 6), ...baralhar(["serie", "paralelo", "divisor", "led", "tau", "no"]).slice(0, 4).map((g) => numerica(g, "T2")), ORDEM_K, ABERTA.UC01992, ...extra] },
    { id: "T3", titulo: "Teste — UC03116", uc: "UC03116", modo: "teste", tempo: 25, desc: "10 itens, 25 min, uma tentativa.", gerar: (extra) => [...baralhar([...Q3, ...MC]).slice(0, 8), SIMBOLOS, ABERTA.UC03116, ...extra] }
  ];
  function htmlPergunta(q, i, modo) {
    const nome = `q${i}`;
    let corpo = "";
    if (q.tipo === "mc") {
      const ordem = q._ordem || (q._ordem = baralhar(q.ops.map((_, k) => k)));
      corpo = `<div class="d-grid gap-2">${ordem.map((k) => `<label class="opcao" data-k="${k}"><input class="form-check-input" type="radio" name="${nome}" value="${k}"> <span>${q.ops[k]}</span></label>`).join("")}</div>`;
    } else if (q.tipo === "vf") {
      corpo = `<div class="d-flex gap-2 flex-wrap">${[["true", "Verdadeiro"], ["false", "Falso"]].map(([v2, t]) => `<label class="opcao" data-k="${v2}"><input class="form-check-input" type="radio" name="${nome}" value="${v2}"> <span>${t}</span></label>`).join("")}</div>`;
    } else if (q.tipo === "num" || q.tipo === "cores") {
      corpo = `${q.tipo === "cores" ? `<div class="my-2">${svgResistencia(q.faixas)}</div>` : ""}
      <div class="input-group" style="max-width:320px"><input class="form-control mono" inputmode="decimal" name="${nome}" aria-label="Resposta" placeholder="ex.: 4,7"><span class="input-group-text">${q.unid}</span></div>
      <div class="form-text">Use vírgula decimal. ${q.tipo === "cores" ? "Pode escrever 4,7k ou 4700." : "Tolerância aceite: ±" + Math.round(q.tol * 100) + " %."}</div>`;
    } else if (q.tipo === "corr") {
      const nomes = q._nomes || (q._nomes = baralhar(q.pares.map((p) => p[1])));
      corpo = `<div class="row g-2">${q.pares.map((p, k) => `<div class="col-sm-6 col-lg-4"><div class="painel p-2 d-flex gap-2 align-items-center">
      <img src="img/fig/${p[0]}.webp" alt="Símbolo ${k + 1}" style="width:96px;height:64px;object-fit:contain;background:#fff;border-radius:6px">
      <select class="form-select form-select-sm" name="${nome}-${k}" aria-label="Nome do símbolo ${k + 1}"><option value="">— escolha —</option>${nomes.map((n) => `<option>${esc(n)}</option>`).join("")}</select></div></div>`).join("")}</div>`;
    } else if (q.tipo === "ordem") {
      const ord = q._ord || (q._ord = baralhar(q.itens));
      corpo = `<ol class="list-group list-group-numbered" data-ordem="${nome}">${ord.map((t) => `<li class="list-group-item d-flex justify-content-between align-items-center gap-2" style="background:var(--surface);color:var(--ink)" data-t="${esc(t)}"><span class="me-auto">${esc(t)}</span>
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
    if (q.tipo === "mc") {
      const e = raiz.querySelector(`input[name="${nome}"]:checked`);
      return e ? +e.value : null;
    }
    if (q.tipo === "vf") {
      const e = raiz.querySelector(`input[name="${nome}"]:checked`);
      return e ? e.value === "true" : null;
    }
    if (q.tipo === "num" || q.tipo === "cores") {
      const t = raiz.querySelector(`input[name="${nome}"]`).value;
      return t.trim() ? t : null;
    }
    if (q.tipo === "corr") return q.pares.map((_, k) => raiz.querySelector(`select[name="${nome}-${k}"]`).value);
    if (q.tipo === "ordem") return [...raiz.querySelectorAll(`[data-ordem="${nome}"] li`)].map((li) => li.dataset.t);
    if (q.tipo === "aberta") return raiz.querySelector(`textarea[name="${nome}"]`).value.trim();
  }
  function corrigir(q, resp) {
    if (resp === null || resp === void 0 || resp === "") return { certo: false, pontos: 0, max: q.tipo === "aberta" ? q.max || 2 : 1 };
    switch (q.tipo) {
      case "mc":
        return { certo: resp === q.ok, pontos: resp === q.ok ? 1 : 0, max: 1 };
      case "vf":
        return { certo: resp === q.ok, pontos: resp === q.ok ? 1 : 0, max: 1 };
      case "num":
      case "cores": {
        const v2 = num(resp);
        const ok = perto(v2, q.resp, q.tol);
        return { certo: ok, pontos: ok ? 1 : 0, max: 1, valor: v2 };
      }
      case "corr": {
        const n = q.pares.filter((p, k) => resp[k] === p[1]).length;
        return { certo: n === q.pares.length, pontos: Math.round(n / q.pares.length * 100) / 100, max: 1 };
      }
      case "ordem": {
        const ok = resp.every((t, k) => t === q.itens[k]);
        const n = resp.filter((t, k) => t === q.itens[k]).length;
        return { certo: ok, pontos: ok ? 1 : Math.round(n / q.itens.length * 50) / 100, max: 1 };
      }
      case "aberta":
        return { certo: null, pontos: 0, max: q.max || 2, pendente: true };
    }
  }
  function respostaCerta(q) {
    if (q.tipo === "mc") return q.ops[q.ok];
    if (q.tipo === "vf") return q.ok ? "Verdadeiro" : "Falso";
    if (q.tipo === "num" || q.tipo === "cores") return `${fmt(q.resp, 4)} ${q.unid}`;
    if (q.tipo === "corr") return q.pares.map((p) => p[1]).join(" · ");
    if (q.tipo === "ordem") return q.itens.map((t, k) => `${k + 1}. ${t}`).join("<br>");
    return "";
  }
  function mostrarFeedback(q, i, raiz, c) {
    const card = raiz.querySelector(`#card-q${i}`), box = card.querySelector(".fb-box");
    if (q.tipo === "mc" || q.tipo === "vf") {
      card.querySelectorAll(".opcao").forEach((o) => {
        o.classList.remove("certa", "errada");
        const k = q.tipo === "mc" ? +o.dataset.k : o.dataset.k === "true";
        if (k === q.ok) o.classList.add("certa");
        else if (o.querySelector("input").checked) o.classList.add("errada");
      });
    }
    if (q.tipo === "aberta") {
      box.innerHTML = `<div class="fb" style="background:var(--surface-2)">Resposta registada para correção do professor.</div>`;
      return;
    }
    box.innerHTML = `<div class="fb ${c.certo ? "fb-ok" : "fb-no"}"><b>${c.certo ? "Certo." : c.pontos > 0 ? "Parcialmente certo." : "Ainda não."}</b>
    ${c.certo ? "" : `<div>Resposta certa: <b>${respostaCerta(q)}</b></div>`}${q.exp ? `<div class="exp small mt-1">${q.exp}</div>` : ""}</div>`;
  }
  async function executarQuiz(el, quiz, { db, user, cfg, extra = [], aoTerminar }) {
    const qs = quiz.gerar(extra);
    const inicio = (/* @__PURE__ */ new Date()).toISOString();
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
      if (mv) {
        const li = mv.closest("li"), d = +mv.dataset.mv;
        if (d < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling);
        if (d > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li);
        return;
      }
      const vb = ev.target.closest("[data-verificar]");
      if (vb) {
        const i = +vb.dataset.verificar;
        const c = corrigir(qs[i], lerResposta(qs[i], i, form));
        mostrarFeedback(qs[i], i, form, c);
      }
    });
    let terminado = false, timer;
    const terminar = async () => {
      if (terminado) return;
      terminado = true;
      clearInterval(timer);
      const respostas = qs.map((q, i) => {
        const resp = lerResposta(q, i, form);
        const c = corrigir(q, resp);
        return { id: q.id, tipo: q.tipo, enunciado: q.tipo === "aberta" ? q.enunciado : void 0, resposta: resp, ...c };
      });
      const pontos = respostas.reduce((a, r) => a + r.pontos, 0), max = respostas.reduce((a, r) => a + r.max, 0);
      const mostrar = !teste || cfg?.solucoes !== false;
      if (mostrar) qs.forEach((q, i) => mostrarFeedback(q, i, form, respostas[i]));
      form.querySelectorAll("input,select,textarea,button").forEach((x) => x.disabled = true);
      const pend = respostas.some((r) => r.pendente);
      let guardado = false;
      if (user) {
        try {
          await db.registarTentativa({ atividade: "quiz-" + quiz.id, tipo: teste ? "teste" : "quiz", uc: quiz.uc, respostas, pontuacao: pontos, maximo: max, inicio });
          guardado = true;
        } catch (e) {
          aviso(e.message, "erro");
        }
      }
      el.querySelector("#res-quiz").innerHTML = `<div class="painel painel-p d-flex flex-wrap gap-4 align-items-center">
      <div><div class="eyebrow">Resultado</div><div class="resultado-grande">${nota20(pontos, max).toLocaleString("pt-PT")}<small class="fs-5"> /20</small></div></div>
      <div><div>${fmt(pontos, 2)} de ${max} pontos (${pct(pontos, max)} %)${pend ? " — falta a correção da resposta aberta" : ""}.</div>
      <div class="small txt-muted">${guardado ? "Resultado guardado no seu painel." : "Entre na sua conta para guardar os resultados."}</div>
      <div class="mt-2 d-flex gap-2 flex-wrap">${!teste ? `<a class="btn btn-outline-primary" href="#quiz-${quiz.id}" data-repetir>Repetir</a>` : ""}<a class="btn btn-outline-secondary" href="#quizzes">Outros quizzes</a></div></div></div>`;
      el.querySelector("[data-repetir]")?.addEventListener("click", (e) => {
        e.preventDefault();
        executarQuiz(el, quiz, { db, user, cfg, extra, aoTerminar });
        window.scrollTo(0, 0);
      });
      el.querySelector("#res-quiz").scrollIntoView({ behavior: "smooth", block: "center" });
      aoTerminar?.();
    };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      terminar();
    });
    if (teste) {
      const fim = Date.now() + quiz.tempo * 6e4, rel = el.querySelector("#relogio");
      timer = setInterval(() => {
        const s = Math.max(0, Math.round((fim - Date.now()) / 1e3));
        rel.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
        if (s <= 60) rel.style.color = "var(--bad)";
        if (!s) terminar();
      }, 1e3);
      return () => clearInterval(timer);
    }
    return () => {
    };
  }

  // assets/js/sims.js
  function cores() {
    return {
      ink: cssVar("--ink"),
      muted: cssVar("--muted"),
      line: cssVar("--line"),
      surface: cssVar("--surface"),
      s2: cssVar("--surface-2"),
      acc: cssVar("--accent"),
      uc1: cssVar("--uc1"),
      uc2: cssVar("--uc2"),
      uc3: cssVar("--uc3"),
      ok: cssVar("--ok"),
      bad: cssVar("--bad"),
      warn: cssVar("--warn")
    };
  }
  var D = {
    wire(p, ...pts) {
      for (let i = 0; i < pts.length - 2; i += 2) p.line(pts[i], pts[i + 1], pts[i + 2], pts[i + 3]);
    },
    res(p, x1, y1, x2, y2, txt, C, cor) {
      const L = Math.hypot(x2 - x1, y2 - y1), bl = Math.min(54, L * 0.55), bw = 16, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      p.stroke(cor || C.ink);
      p.line(x1, y1, mx - ux * bl / 2, my - uy * bl / 2);
      p.line(mx + ux * bl / 2, my + uy * bl / 2, x2, y2);
      p.push();
      p.translate(mx, my);
      p.rotate(Math.atan2(uy, ux));
      p.fill(C.surface);
      p.rect(-bl / 2, -bw / 2, bl, bw);
      p.pop();
      if (txt) {
        p.noStroke();
        p.fill(cor || C.ink);
        p.textSize(15);
        const v2 = Math.abs(uy) > 0.5;
        p.textAlign(v2 ? p.LEFT : p.CENTER, v2 ? p.CENTER : p.BOTTOM);
        p.text(txt, mx + (v2 ? 14 : 0), my + (v2 ? 0 : -12));
        p.stroke(C.ink);
      }
    },
    src(p, x, y1, y2, txt, C, cor = C.bad) {
      const my = (y1 + y2) / 2, r = 17;
      p.stroke(cor);
      p.line(x, y1, x, my - r);
      p.line(x, my + r, x, y2);
      p.fill(C.surface);
      p.circle(x, my, 2 * r);
      p.noStroke();
      p.fill(cor);
      p.textAlign(p.CENTER, p.CENTER);
      p.textSize(16);
      p.text("+", x, my - 8);
      p.text("−", x, my + 8);
      if (txt) {
        p.textAlign(p.RIGHT, p.CENTER);
        p.textSize(15);
        p.text(txt, x - r - 6, my);
      }
      p.stroke(C.ink);
    },
    meter(p, x1, y1, x2, y2, letra, C, cor = C.acc, txt) {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, r = 15, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      p.stroke(cor);
      p.line(x1, y1, mx - ux * r, my - uy * r);
      p.line(mx + ux * r, my + uy * r, x2, y2);
      p.fill(C.surface);
      p.circle(mx, my, 2 * r);
      p.noStroke();
      p.fill(cor);
      p.textAlign(p.CENTER, p.CENTER);
      p.textSize(16);
      p.text(letra, mx, my + 1);
      if (txt) {
        const v2 = Math.abs(uy) > 0.5;
        p.textAlign(v2 ? p.LEFT : p.CENTER, v2 ? p.CENTER : p.BOTTOM);
        p.textSize(15);
        p.text(txt, mx + (v2 ? r + 6 : 0), my - (v2 ? 0 : r + 4));
      }
      p.stroke(C.ink);
    },
    dot(p, x, y, C, lab) {
      p.noStroke();
      p.fill(C.ink);
      p.circle(x, y, 7);
      if (lab) {
        p.textSize(16);
        p.textStyle(p.BOLD);
        p.textAlign(p.CENTER, p.BOTTOM);
        p.text(lab, x, y - 6);
        p.textStyle(p.NORMAL);
      }
      p.stroke(C.ink);
    },
    txt(p, s, x, y, C, al = "left", tam = 15, cor) {
      p.noStroke();
      p.fill(cor || C.ink);
      p.textSize(tam);
      p.textAlign(al === "left" ? p.LEFT : al === "right" ? p.RIGHT : p.CENTER, p.CENTER);
      p.text(s, x, y);
      p.stroke(C.ink);
    },
    // eixos de gráfico: devolve funções de mapeamento
    eixos(p, x, y, w, h, xmin, xmax, ymin, ymax, C, rx, ry, log = false) {
      p.stroke(C.line);
      p.strokeWeight(1);
      p.noFill();
      p.rect(x, y, w, h);
      const X = (v2) => log ? x + (Math.log10(v2) - Math.log10(xmin)) / (Math.log10(xmax) - Math.log10(xmin)) * w : x + (v2 - xmin) / (xmax - xmin) * w;
      const Y = (v2) => y + h - (v2 - ymin) / (ymax - ymin) * h;
      p.textSize(13);
      p.noStroke();
      p.fill(C.muted);
      const tx = log ? [xmin, xmin * 10, xmin * 100, xmin * 1e3, xmax].filter((v2) => v2 <= xmax) : [0, 0.25, 0.5, 0.75, 1].map((f) => xmin + f * (xmax - xmin));
      tx.forEach((v2) => {
        p.textAlign(p.CENTER, p.TOP);
        p.text(fmtC(v2), X(v2), y + h + 3);
        p.stroke(C.line);
        p.line(X(v2), y, X(v2), y + h);
        p.noStroke();
      });
      [0, 0.25, 0.5, 0.75, 1].map((f) => ymin + f * (ymax - ymin)).forEach((v2) => {
        p.textAlign(p.RIGHT, p.CENTER);
        p.text(fmtC(v2), x - 4, Y(v2));
        p.stroke(C.line);
        p.line(x, Y(v2), x + w, Y(v2));
        p.noStroke();
      });
      p.fill(C.ink);
      p.textAlign(p.CENTER, p.TOP);
      p.text(rx, x + w / 2, y + h + 16);
      p.push();
      p.translate(x - 34, y + h / 2);
      p.rotate(-Math.PI / 2);
      p.textAlign(p.CENTER, p.BOTTOM);
      p.text(ry, 0, 0);
      p.pop();
      p.stroke(C.ink);
      p.strokeWeight(2);
      return { X, Y };
    }
  };
  var fmtC = (v2) => {
    const a = Math.abs(v2);
    if (a >= 1e6) return fmt(v2 / 1e6, 2) + "M";
    if (a >= 1e3) return fmt(v2 / 1e3, 2) + "k";
    return fmt(v2, 2);
  };
  function criarP5(caixa, alt, desenhar, extra = {}) {
    let inst;
    const sk = (p) => {
      p.setup = () => {
        const w = Math.max(320, caixa.clientWidth - 2);
        p.createCanvas(w, Math.round(w * alt)).parent(caixa);
        p.pixelDensity(Math.min(2, window.devicePixelRatio || 1));
        p.textFont("sans-serif");
        p.noLoop();
      };
      p.draw = () => {
        p.clear();
        p.strokeWeight(2);
        desenhar(p, cores());
      };
      p.windowResized = () => {
        const w = Math.max(320, caixa.clientWidth - 2);
        p.resizeCanvas(w, Math.round(w * alt));
        p.redraw();
      };
      Object.assign(p, extra.handlers ? extra.handlers(p) : {});
    };
    inst = new p5(sk);
    const obs = new MutationObserver(() => inst.redraw());
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-bs-theme"] });
    return { p: inst, redraw: () => inst.redraw(), remove: () => {
      obs.disconnect();
      inst.remove();
    } };
  }
  function estrutura(el, { objetivo, controlos, tarefa, leituras = "" }) {
    el.innerHTML = `<div class="sim-layout">
    <div class="d-grid gap-2"><div class="sim-tela" id="tela" aria-label="Área de simulação"></div>${leituras}</div>
    <div class="d-grid gap-3"><div class="objetivo"><div class="caixa-rot" style="color:var(--uc3)">Objetivo</div>${objetivo}</div>
      <div class="painel painel-p ctrl d-grid gap-2"><div class="eyebrow">Controlos</div>${controlos}</div>
      <div class="painel painel-p d-grid gap-2" id="tarefa"><div class="eyebrow">Tarefa</div>${tarefa}
        <div class="d-flex gap-2 flex-wrap mt-1"><button class="btn btn-outline-primary" id="btn-verif">Verificar respostas</button><button class="btn btn-primary" id="btn-reg">${icon("ok", 18)} Concluir e registar</button></div>
        <div id="res-tarefa" aria-live="polite"></div></div></div></div>`;
  }
  var campo = (id, label, unid, ph = "") => `<div><label class="form-label small mb-1" for="${id}">${label}</label><div class="input-group input-group-sm"><input class="form-control mono" id="${id}" inputmode="decimal" placeholder="${ph}"><span class="input-group-text">${unid}</span></div></div>`;
  var slider = (id, label, min, max, step, val, unid) => `<div><label class="d-flex justify-content-between" for="${id}"><span>${label}</span><span class="val" id="${id}-v"></span></label><input type="range" class="form-range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" aria-valuetext="${val} ${unid}"></div>`;
  var sel = (id, label, ops, v2) => `<div><label class="form-label small mb-1" for="${id}">${label}</label><select class="form-select form-select-sm" id="${id}">${ops.map((o) => `<option value="${esc(o[0])}" ${String(o[0]) === String(v2) ? "selected" : ""}>${o[1]}</option>`).join("")}</select></div>`;
  function verificar(el, checks) {
    const n = checks.filter((c) => c.ok).length;
    $("#res-tarefa", el).innerHTML = `<ul class="list-unstyled mb-1">${checks.map((c) => `<li style="color:var(${c.ok ? "--ok" : "--bad"})">${c.ok ? "✔" : "✘"} ${c.rot}${!c.ok && c.dica ? ` <span class="txt-muted small">— ${c.dica}</span>` : ""}</li>`).join("")}</ul><div class="fw-bold">${n} de ${checks.length} certas.</div>`;
    return n;
  }
  function ligarRegisto(el, ctx2, avaliar) {
    $("#btn-verif", el).onclick = () => avaliar();
    $("#btn-reg", el).onclick = async () => {
      const r = avaliar();
      await ctx2.registar({ respostas: r.respostas, pontuacao: r.pontos, maximo: r.max });
    };
  }
  var v = (el, id) => num($("#" + id, el).value);
  function S1(el, ctx2) {
    const Rx = sorteio([150, 180, 220, 270, 330, 390, 470, 560, 680]);
    const st = { comp: "R", U: 6, R: 470, pontos: [] };
    estrutura(el, {
      objetivo: "Registe pelo menos 5 pontos (U, I) com a <b>resistência desconhecida R<sub>x</sub></b>, determine R<sub>x</sub> pelo declive do gráfico e compare com o LED.",
      controlos: sel("s1-comp", "Componente", [["R", "Resistência (escolher valor)"], ["Rx", "Resistência desconhecida R<sub>x</sub>"], ["LED", "LED vermelho"]], "R") + sel("s1-R", "Valor da resistência", [100, 220, 470, 1e3].map((r) => [r, ohms(r)]), 470) + slider("s1-U", "Tensão da fonte U", 0, 12, 0.1, 6, "V") + `<div class="d-flex gap-2 flex-wrap"><button class="btn btn-sm btn-outline-primary" id="s1-add">Registar ponto</button><button class="btn btn-sm btn-outline-secondary" id="s1-limpa">Limpar pontos</button></div>
         <div class="table-responsive" style="max-height:180px"><table class="table table-sm leitura-tab mb-0"><thead><tr><th>Comp.</th><th>U (V)</th><th>I (mA)</th></tr></thead><tbody id="s1-tab"></tbody></table></div>`,
      tarefa: campo("s1-rx", "R<sub>x</sub> determinado pelo declive", "Ω") + sel("s1-led", "O LED é um componente óhmico?", [["", "— escolha —"], ["sim", "Sim"], ["nao", "Não"]], "")
    });
    const corrente = () => {
      if (st.comp === "LED") {
        const I = 1e-18 * (Math.exp(st.U / (1.9 * 0.02585)) - 1);
        return Math.min(I, 0.05);
      }
      return st.U / (st.comp === "Rx" ? Rx : st.R);
    };
    const g = criarP5($("#tela", el), 0.55, (p, C) => {
      const W = p.width, H = p.height, I = corrente(), fusao = st.comp === "LED" && I >= 0.05;
      const x0 = 70, x1 = W * 0.4, yT = 50, yB = H - 50;
      D.src(p, x0, yB, yT, fmt(st.U, 2) + " V", C);
      D.wire(p, x0, yT, x0 + 30, yT);
      D.meter(p, x0 + 30, yT, x1, yT, "A", C, C.acc, fmt(I * 1e3, 3) + " mA");
      if (st.comp === "LED") {
        const mx = x1, my = (yT + yB) / 2;
        p.stroke(C.uc2);
        p.line(mx, yT, mx, my - 14);
        p.line(mx, my + 14, mx, yB);
        p.fill(C.surface);
        p.triangle(mx - 12, my - 12, mx + 12, my - 12, mx, my + 10);
        p.line(mx - 12, my + 12, mx + 12, my + 12);
        p.line(mx + 16, my - 4, mx + 26, my - 14);
        p.line(mx + 18, my + 4, mx + 28, my - 6);
        D.txt(p, "LED", mx - 20, my, C, "right", 15, C.uc2);
      } else {
        D.res(p, x1, yT, x1, yB, "", C, C.uc2);
        D.txt(p, st.comp === "Rx" ? "Rₓ = ?" : ohms(st.R), x1 - 14, (yT + yB) / 2, C, "right", 15, C.uc2);
      }
      const xv = x1 + Math.max(40, W * 0.07);
      D.wire(p, x1, yB, x0, yB);
      D.wire(p, x1, yT, xv, yT, xv, yT + 20);
      D.meter(p, xv, yT + 20, xv, yB - 20, "V", C, C.uc1);
      D.wire(p, xv, yB - 20, xv, yB, x1, yB);
      D.txt(p, fmt(st.U, 2) + " V", xv, yB + 16, C, "center", 15, C.uc1);
      D.dot(p, x1, yT, C);
      D.dot(p, x1, yB, C);
      if (fusao) D.txt(p, "Corrente excessiva: o LED danifica-se!", W * 0.22, H - 16, C, "center", 15, C.bad);
      const gx = W * 0.58, gy = 24, gw = W * 0.38, gh = H - 70;
      const { X, Y } = D.eixos(p, gx, gy, gw, gh, 0, 12, 0, 60, C, "U (V)", "I (mA)");
      p.noStroke();
      st.pontos.forEach((pt) => {
        p.fill(pt.c === "LED" ? C.uc2 : pt.c === "Rx" ? C.uc3 : C.acc);
        p.circle(X(pt.U), Y(Math.min(60, pt.I * 1e3)), 8);
      });
      p.fill(C.bad);
      p.circle(X(st.U), Y(Math.min(60, I * 1e3)), 10);
    });
    const upd = () => {
      st.comp = $("#s1-comp", el).value;
      st.R = +$("#s1-R", el).value;
      st.U = +$("#s1-U", el).value;
      $("#s1-U-v", el).textContent = fmt(st.U, 2) + " V";
      $("#s1-R", el).disabled = st.comp !== "R";
      g.redraw();
    };
    ["s1-comp", "s1-R", "s1-U"].forEach((id) => $("#" + id, el).addEventListener("input", upd));
    const tab = () => {
      $("#s1-tab", el).innerHTML = st.pontos.map((p) => `<tr><td>${p.c === "Rx" ? "Rₓ" : p.c === "LED" ? "LED" : ohms(p.R)}</td><td>${fmt(p.U, 2)}</td><td>${fmt(p.I * 1e3, 3)}</td></tr>`).join("");
    };
    $("#s1-add", el).onclick = () => {
      if (st.pontos.length >= 30) return;
      st.pontos.push({ c: st.comp, R: st.R, U: st.U, I: corrente() });
      tab();
      g.redraw();
    };
    $("#s1-limpa", el).onclick = () => {
      st.pontos = [];
      tab();
      g.redraw();
    };
    upd();
    ligarRegisto(el, ctx2, () => {
      const nx = new Set(st.pontos.filter((p) => p.c === "Rx").map((p) => p.U.toFixed(1))).size, rx = v(el, "s1-rx");
      const checks = [{ rot: "Pelo menos 5 pontos diferentes com Rₓ", ok: nx >= 5, dica: `tem ${nx}` }, { rot: "Valor de Rₓ (±5 %)", ok: perto(rx, Rx, 0.05), dica: "declive = ΔU/ΔI" }, { rot: "Comportamento do LED", ok: $("#s1-led", el).value === "nao", dica: "U/I não é constante" }];
      const n = verificar(el, checks);
      return { pontos: n, max: 3, respostas: { Rx, rx, pontos: st.pontos.length } };
    });
    return () => g.remove();
  }
  function S2(el, ctx2) {
    const ronda = [];
    for (let i2 = 0; i2 < 5; i2++) ronda.push({ tipo: "ler", ...resistenciaAleatoria(i2 >= 3) });
    for (let i2 = 0; i2 < 3; i2++) {
      const x = resistenciaAleatoria(false);
      ronda.push({ tipo: "cod", ...x });
    }
    let i = 0;
    const res = [];
    el.innerHTML = `<div class="sim-layout"><div class="painel painel-p" id="s2-area" aria-live="polite"></div>
    <div class="d-grid gap-3"><div class="objetivo"><div class="caixa-rot" style="color:var(--uc3)">Objetivo</div>Leia 5 resistências (4 e 5 anéis) e indique as cores de outras 3. Tolerância de leitura: valor exato.</div>
    <div class="painel painel-p"><div class="eyebrow mb-2">Tabela de cores</div><div class="table-responsive"><table class="table table-sm mb-0"><thead><tr><th>Cor</th><th>Algarismo</th><th>Multiplicador</th></tr></thead><tbody>
    ${CORES.map((c, k) => `<tr><td><span style="display:inline-block;width:14px;height:14px;background:${c[1]};border:1px solid #888;border-radius:3px;vertical-align:middle"></span> ${c[0]}</td><td>${k}</td><td>×10<sup>${k}</sup></td></tr>`).join("")}
    <tr><td>dourado</td><td>—</td><td>×0,1 · tol. ±5 %</td></tr><tr><td>prateado</td><td>—</td><td>×0,01 · tol. ±10 %</td></tr></tbody></table></div></div>
    <div class="painel painel-p" id="tarefa"><div class="eyebrow">Resultado</div><div id="res-tarefa"></div><button class="btn btn-primary mt-2" id="btn-reg">${icon("ok", 18)} Concluir e registar</button></div></div></div>`;
    const area = $("#s2-area", el);
    const mostrar = () => {
      if (i >= ronda.length) {
        area.innerHTML = `<h2 class="h4">Ronda terminada</h2><p>${res.filter(Boolean).length} de ${ronda.length} certas.</p><button class="btn btn-outline-primary" id="s2-nova">Nova ronda</button>`;
        $("#s2-nova", el).onclick = () => S2(el, ctx2);
        return;
      }
      const r = ronda[i];
      if (r.tipo === "ler") {
        area.innerHTML = `<div class="eyebrow">${i + 1} de ${ronda.length} · ler</div><h2 class="h4">Qual o valor desta resistência?</h2><div class="my-3">${svgResistencia(r.faixas, 420)}</div>
        <div class="row g-2 align-items-end"><div class="col-sm-6">${campo("s2-v", "Valor (pode usar k e M: 4,7k)", "Ω")}</div><div class="col-sm-4">${sel("s2-t", "Tolerância", [[5, "±5 %"], [10, "±10 %"], [1, "±1 %"], [2, "±2 %"]], 5)}</div>
        <div class="col-sm-2"><button class="btn btn-primary w-100" id="s2-ok">OK</button></div></div><div id="s2-fb" class="mt-2"></div>`;
        $("#s2-ok", el).onclick = () => {
          const val = num($("#s2-v", el).value), t = +$("#s2-t", el).value, ok = perto(val, r.valor, 1e-3) && t === r.tol;
          res[i] = ok;
          $("#s2-fb", el).innerHTML = `<div class="fb ${ok ? "fb-ok" : "fb-no"}">${ok ? "Certo." : `Resposta certa: <b>${ohms(r.valor)} ± ${r.tol} %</b>`}</div><button class="btn btn-outline-primary mt-2" id="s2-seg">Seguinte</button>`;
          $("#s2-ok", el).disabled = true;
          $("#s2-seg", el).onclick = () => {
            i++;
            mostrar();
          };
        };
      } else {
        const opsD = CORES.map((c, k) => [k, c[0]]), opsM = CORES.slice(0, 7).map((c, k) => [k, c[0] + " (×10" + "⁰¹²³⁴⁵⁶"[k] + ")"]);
        area.innerHTML = `<div class="eyebrow">${i + 1} de ${ronda.length} · codificar</div><h2 class="h4">Indique as cores de <b>${ohms(r.valor)} ± ${r.tol} %</b></h2>
        <div class="row g-2">${sel("s2-a", "1.º anel", opsD, 1).replace("<div>", '<div class="col-6 col-md-3">')}${sel("s2-b", "2.º anel", opsD, 0).replace("<div>", '<div class="col-6 col-md-3">')}${sel("s2-c", "Multiplicador", opsM, 2).replace("<div>", '<div class="col-6 col-md-3">')}${sel("s2-d", "Tolerância", [[5, "dourado"], [10, "prateado"], [1, "castanho"], [2, "vermelho"]], 5).replace("<div>", '<div class="col-6 col-md-3">')}</div>
        <div class="my-3" id="s2-prev"></div><button class="btn btn-primary" id="s2-ok">OK</button><div id="s2-fb" class="mt-2"></div>`;
        const prev = () => {
          $("#s2-prev", el).innerHTML = svgResistencia([CORES[+$("#s2-a", el).value], CORES[+$("#s2-b", el).value], CORES[+$("#s2-c", el).value], TOL[+$("#s2-d", el).value]], 420);
        };
        ["s2-a", "s2-b", "s2-c", "s2-d"].forEach((id) => $("#" + id, el).onchange = prev);
        prev();
        $("#s2-ok", el).onclick = () => {
          const val = (+$("#s2-a", el).value * 10 + +$("#s2-b", el).value) * 10 ** +$("#s2-c", el).value, ok = perto(val, r.valor, 1e-3) && +$("#s2-d", el).value === r.tol;
          res[i] = ok;
          $("#s2-fb", el).innerHTML = `<div class="fb ${ok ? "fb-ok" : "fb-no"}">${ok ? "Certo." : `Cores certas: <b>${r.faixas.map((f) => f[0]).join(" · ")}</b>`}</div><button class="btn btn-outline-primary mt-2" id="s2-seg">Seguinte</button>`;
          $("#s2-ok", el).disabled = true;
          $("#s2-seg", el).onclick = () => {
            i++;
            mostrar();
          };
        };
      }
      $("#res-tarefa", el).textContent = `${res.filter(Boolean).length} certas de ${res.filter((x) => x !== void 0).length} respondidas.`;
    };
    mostrar();
    $("#btn-reg", el).onclick = async () => {
      const n = res.filter(Boolean).length;
      await ctx2.registar({ respostas: { certas: n, respondidas: res.filter((x) => x !== void 0).length }, pontuacao: n, maximo: ronda.length });
    };
    return () => {
    };
  }
  function S3(el, ctx2) {
    const E = sorteio([6, 9, 12]), R1 = sorteio([1, 2.2, 3.3, 4.7]) * 1e3, R2 = sorteio([1, 1.5, 2.2, 3.3]) * 1e3;
    const st = { fun: "V", lig: "par", ver: "B", pre: "C", fonte: true, isol: false, fus: false, erros: 0 };
    const V = { A: E, B: E * R2 / (R1 + R2), C: 0 }, I = E / (R1 + R2);
    estrutura(el, {
      objetivo: `Com o multímetro, meça a <b>tensão em R2</b>, a <b>corrente no circuito</b> e o valor de <b>R1</b>. Escolha a função e a forma de ligar antes de ler.`,
      controlos: sel("s3-fun", "Função", [["V", "V⎓ (tensão contínua)"], ["A", "A⎓ (corrente contínua)"], ["O", "Ω (resistência)"]], "V") + sel("s3-lig", "Ligação", [["par", "Pontas em paralelo entre dois pontos"], ["ser", "Abrir o circuito e ligar em série"]], "par") + `<div class="row g-2"><div class="col-6">${sel("s3-ver", "Ponta vermelha", [["A", "A"], ["B", "B"], ["C", "C"]], "B")}</div><div class="col-6">${sel("s3-pre", "Ponta preta (COM)", [["A", "A"], ["B", "B"], ["C", "C"]], "C")}</div></div>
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
        if (st.lig === "ser") return [fmt(fonte ? I * 1e3 : 0, 3) + " mA", "Amperímetro em série: correto.", "ok"];
        if (fonte && Math.abs(V[st.ver] - V[st.pre]) > 0.01) {
          st.fus = true;
          st.erros++;
          return leitura();
        }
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
      D.wire(p, x0, yT, x1, yT);
      D.res(p, x1, yT, x1, yM, "R1 = " + ohms(R1), C, C.uc2);
      D.res(p, x1, yM, x1, yB, "R2 = " + ohms(R2), C, C.uc2);
      D.wire(p, x1, yB, x0, yB);
      D.dot(p, x1, yT, C, "A");
      D.dot(p, x1, yM, C);
      D.txt(p, "B", x1 - 14, yM, C, "right", 16);
      D.dot(p, x1, yB, C);
      D.txt(p, "C", x1 - 14, yB + 2, C, "right", 16);
      const pos = { A: [x1, yT], B: [x1, yM], C: [x1, yB] };
      const mx = W * 0.8, my = H * 0.42;
      p.fill(C.s2);
      p.stroke(C.line);
      p.rect(mx - 55, my - 70, 110, 150, 14);
      p.fill(C.surface);
      p.rect(mx - 42, my - 58, 84, 30, 4);
      D.txt(p, leitura()[0], mx + 36, my - 43, C, "right", 17, C.ink);
      D.txt(p, { V: "V⎓", A: "A⎓", O: "Ω" }[st.fun], mx, my + 5, C, "center", 22, C.acc);
      p.stroke(C.ink);
      p.strokeWeight(2);
      if (st.lig === "par") {
        p.stroke(C.bad);
        p.noFill();
        p.bezier(mx - 20, my + 75, mx - 40, H - 10, pos[st.ver][0] + 80, pos[st.ver][1], ...pos[st.ver]);
        p.stroke(C.ink);
        p.bezier(mx + 20, my + 75, mx + 30, H, pos[st.pre][0] + 120, pos[st.pre][1] + 20, ...pos[st.pre]);
      } else {
        p.stroke(C.bad);
        p.noFill();
        p.line(x0 + 60, yT - 12, x0 + 60, yT + 12);
        D.txt(p, "multímetro inserido aqui (em série)", x0 + 70, yT - 20, C, "left", 14, C.bad);
      }
      p.strokeWeight(2);
    });
    const atualizar = () => {
      st.fun = $("#s3-fun", el).value;
      st.lig = $("#s3-lig", el).value;
      st.ver = $("#s3-ver", el).value;
      st.pre = $("#s3-pre", el).value;
      st.fonte = $("#s3-fonte", el).checked;
      st.isol = $("#s3-isol", el).checked;
      const [l, msg, cls] = leitura();
      $("#s3-lcd", el).textContent = l;
      $("#s3-msg", el).innerHTML = msg ? `<span style="color:var(--${cls === "bad" ? "bad" : cls === "ok" ? "ok" : "warn"})">${msg}</span>` : "";
      $("#s3-fus", el).hidden = !st.fus;
      g.redraw();
    };
    el.querySelectorAll("#s3-fun,#s3-lig,#s3-ver,#s3-pre,#s3-fonte,#s3-isol").forEach((x) => x.addEventListener("change", atualizar));
    $("#s3-fus", el).onclick = () => {
      st.fus = false;
      atualizar();
    };
    atualizar();
    ligarRegisto(el, ctx2, () => {
      const checks = [{ rot: "Tensão em R2", ok: perto(v(el, "s3-u2"), V.B, 0.02), dica: "pontas entre B e C, em paralelo" }, { rot: "Corrente", ok: perto(v(el, "s3-i"), I * 1e3, 0.02), dica: "abrir o circuito e ligar em série" }, { rot: "R1", ok: perto(v(el, "s3-r1"), R1, 0.02), dica: "fonte desligada e componente isolado" }];
      const n = verificar(el, checks);
      if (st.erros) $("#res-tarefa", el).insertAdjacentHTML("beforeend", `<div class="small" style="color:var(--bad)">Fusíveis fundidos: ${st.erros}</div>`);
      return { pontos: n, max: 3, respostas: { E, R1, R2, fusiveis: st.erros } };
    });
    return () => g.remove();
  }
  function S4(el, ctx2) {
    const VD = [0.05, 0.1, 0.2, 0.5, 1, 2, 5], SD = [1e-5, 2e-5, 5e-5, 1e-4, 2e-4, 5e-4, 1e-3, 2e-3, 5e-3, 0.01];
    const oculto = { forma: sorteio(["sin", "quad", "tri"]), f: sorteio([50, 200, 400, 1e3, 2500, 5e3]), vpp: sorteio([1, 2, 3, 4, 6, 8]), off: 0 };
    const st = { modo: "livre", forma: "sin", f: 1e3, vpp: 4, off: 0, vd: 1, sd: 2e-4, ac: false, pos: 0, trig: 0 };
    const sdTxt = (s) => s >= 1e-3 ? fmt(s * 1e3) + " ms" : fmt(s * 1e6) + " µs";
    estrutura(el, {
      objetivo: "Primeiro explore o gerador (modo livre). Depois, no modo <b>sinal desconhecido</b>, ajuste V/div e s/div e determine V<sub>pp</sub>, a frequência, a forma e o valor eficaz.",
      controlos: sel("s4-modo", "Modo", [["livre", "Livre — eu controlo o gerador"], ["desc", "Sinal desconhecido (tarefa)"]], "livre") + `<div id="s4-gen" class="d-grid gap-2"><div class="eyebrow">Gerador (AFG-2225)</div>${sel("s4-forma", "Forma de onda", [["sin", "Sinusoidal"], ["quad", "Quadrada"], ["tri", "Triangular"]], "sin")}
         ${sel("s4-f", "Frequência", [50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4].map((f) => [f, f >= 1e3 ? fmt(f / 1e3) + " kHz" : f + " Hz"]), 1e3)}
         ${slider("s4-vpp", "Amplitude V<sub>pp</sub>", 0.2, 10, 0.2, 4, "V")}${slider("s4-off", "Offset", -3, 3, 0.5, 0, "V")}</div>
       <div class="eyebrow">Osciloscópio (GDS-2102E) · CH1</div>
       <div class="row g-2"><div class="col-6">${sel("s4-vd", "V/div", VD.map((x) => [x, x < 1 ? fmt(x * 1e3) + " mV" : x + " V"]), 1)}</div><div class="col-6">${sel("s4-sd", "Tempo/div", SD.map((x) => [x, sdTxt(x)]), 2e-4)}</div></div>
       <div class="row g-2"><div class="col-6">${sel("s4-ac", "Acoplamento", [["dc", "DC"], ["ac", "AC"]], "dc")}</div><div class="col-6">${slider("s4-pos", "Posição", -4, 4, 0.5, 0, "div")}</div></div>
       ${slider("s4-trig", "Nível de trigger", -5, 5, 0.1, 0, "V")}`,
      tarefa: `<p class="small mb-1">Só no modo «sinal desconhecido».</p>` + campo("s4-rvpp", "V<sub>pp</sub>", "V") + campo("s4-rf", "Frequência", "Hz") + campo("s4-rvef", "Valor eficaz", "V") + sel("s4-rforma", "Forma de onda", [["", "— escolha —"], ["sin", "Sinusoidal"], ["quad", "Quadrada"], ["tri", "Triangular"]], ""),
      leituras: `<div class="d-flex gap-3 flex-wrap align-items-center"><div><div class="small txt-muted">Multímetro TRMS (V~)</div><div class="lcd" id="s4-lcd">—</div></div><div class="small" id="s4-info"></div></div>`
    });
    const sinal = () => st.modo === "desc" ? oculto : st;
    const val = (s, t) => {
      const ph = t * s.f % 1, A = s.vpp / 2;
      const b = s.forma === "sin" ? Math.sin(2 * Math.PI * ph) : s.forma === "quad" ? ph < 0.5 ? 1 : -1 : ph < 0.25 ? 4 * ph : ph < 0.75 ? 2 - 4 * ph : 4 * ph - 4;
      return A * b + s.off;
    };
    const g = criarP5($("#tela", el), 0.62, (p, C) => {
      const W = p.width, H = p.height, s = sinal(), m = 14, dw = (W - 2 * m) / 10, dh = (H - 2 * m - 18) / 8, x0 = m, y0 = m, cy = y0 + 4 * dh;
      p.noStroke();
      p.fill(cssVar("--scope-bg"));
      p.rect(0, 0, W, H, 8);
      p.stroke(cssVar("--scope-grid"));
      p.strokeWeight(1);
      for (let i = 0; i <= 10; i++) p.line(x0 + i * dw, y0, x0 + i * dw, y0 + 8 * dh);
      for (let j = 0; j <= 8; j++) p.line(x0, y0 + j * dh, x0 + 10 * dw, y0 + j * dh);
      for (let i = 0; i <= 50; i++) p.line(x0 + i * dw / 5, cy - 3, x0 + i * dw / 5, cy + 3);
      for (let j = 0; j <= 40; j++) p.line(x0 + 5 * dw - 3, y0 + j * dh / 5, x0 + 5 * dw + 3, y0 + j * dh / 5);
      const off = st.ac ? 0 : s.off, tl = st.trig;
      let t0 = 0, trig = false;
      const T = 1 / s.f;
      for (let k = 0; k < 400; k++) {
        const a = val(s, k * T / 400) - s.off + off, b = val(s, (k + 1) * T / 400) - s.off + off;
        if (a < tl && b >= tl) {
          t0 = (k + 1) * T / 400;
          trig = true;
          break;
        }
      }
      p.stroke(cssVar("--scope-tr1"));
      p.strokeWeight(2);
      p.noFill();
      p.beginShape();
      const N = Math.round(10 * dw);
      for (let i = 0; i <= N; i++) {
        const t = t0 + i / N * 10 * st.sd;
        let y = (val(s, t) - s.off + off) / st.vd + st.pos;
        y = Math.max(-4.3, Math.min(4.3, y));
        p.vertex(x0 + i * 10 * dw / N, cy - y * dh);
      }
      p.endShape();
      p.noStroke();
      p.fill(cssVar("--scope-tr1"));
      p.textSize(14);
      p.textAlign(p.LEFT, p.CENTER);
      p.text(`CH1 ${st.vd < 1 ? fmt(st.vd * 1e3) + " mV" : st.vd + " V"}/div  ${st.ac ? "AC" : "DC"}`, x0 + 4, H - 10);
      p.fill("#9FD8C8");
      p.textAlign(p.RIGHT, p.CENTER);
      p.text(`${sdTxt(st.sd)}/div   Trig ${trig ? "✓" : "?"} ${fmt(tl, 2)} V`, W - m, H - 10);
      p.fill(cssVar("--scope-tr1"));
      p.triangle(x0 - 2, cy - st.pos * dh - 5, x0 - 2, cy - st.pos * dh + 5, x0 + 6, cy - st.pos * dh);
    });
    const trms = (s) => {
      const A = s.vpp / 2;
      const ac = s.forma === "sin" ? A / Math.SQRT2 : s.forma === "quad" ? A : A / Math.sqrt(3);
      return ac;
    };
    const upd = () => {
      st.modo = $("#s4-modo", el).value;
      st.forma = $("#s4-forma", el).value;
      st.f = +$("#s4-f", el).value;
      st.vpp = +$("#s4-vpp", el).value;
      st.off = +$("#s4-off", el).value;
      st.vd = +$("#s4-vd", el).value;
      st.sd = +$("#s4-sd", el).value;
      st.ac = $("#s4-ac", el).value === "ac";
      st.pos = +$("#s4-pos", el).value;
      st.trig = +$("#s4-trig", el).value;
      $("#s4-vpp-v", el).textContent = fmt(st.vpp) + " V";
      $("#s4-off-v", el).textContent = fmt(st.off) + " V";
      $("#s4-pos-v", el).textContent = fmt(st.pos) + " div";
      $("#s4-trig-v", el).textContent = fmt(st.trig) + " V";
      $("#s4-gen", el).classList.toggle("bloqueado", st.modo === "desc");
      $("#s4-lcd", el).textContent = st.modo === "desc" ? "— — —" : fmt(trms(st), 3) + " V";
      $("#s4-info", el).innerHTML = st.modo === "desc" ? "No modo de tarefa o multímetro está tapado: calcule o valor eficaz a partir do osciloscópio." : `Período T = ${sdTxt(1 / st.f)} · ocupa ${fmt(1 / st.f / st.sd, 2)} divisões`;
      g.redraw();
    };
    el.querySelectorAll("select,input[type=range]").forEach((x) => x.addEventListener("input", upd));
    upd();
    ligarRegisto(el, ctx2, () => {
      if (st.modo !== "desc") aviso("Mude para o modo «sinal desconhecido» para fazer a tarefa.", "info");
      const checks = [
        { rot: "V<sub>pp</sub> (±5 %)", ok: perto(v(el, "s4-rvpp"), oculto.vpp, 0.05) },
        { rot: "Frequência (±5 %)", ok: perto(v(el, "s4-rf"), oculto.f, 0.05) },
        { rot: "Forma de onda", ok: $("#s4-rforma", el).value === oculto.forma },
        { rot: "Valor eficaz (±5 %)", ok: perto(v(el, "s4-rvef"), trms(oculto), 0.05), dica: "seno: V<sub>p</sub>/√2; quadrada: V<sub>p</sub>; triangular: V<sub>p</sub>/√3" }
      ];
      const n = verificar(el, checks);
      return { pontos: n, max: 4, respostas: { oculto } };
    });
    return () => g.remove();
  }
  function S5(el, ctx2) {
    const tipos = ["serie", "paralelo", "misto"];
    let k = 0;
    const acertos = [];
    let ex;
    const novo = () => {
      const tipo = tipos[k % 3];
      const R = [0, 1, 2].map(() => sorteio(E12) * sorteio([10, 100])).map((x) => Math.round(x * 10) / 10);
      const U = sorteio([12, 24]);
      let Rt;
      if (tipo === "serie") Rt = R[0] + R[1] + R[2];
      else if (tipo === "paralelo") Rt = 1 / (1 / R[0] + 1 / R[1] + 1 / R[2]);
      else Rt = R[0] + R[1] * R[2] / (R[1] + R[2]);
      ex = { tipo, R, U, Rt, I: U / Rt, ver: false };
    };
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
        const xs = [x0, W * 0.33, W * 0.6, W * 0.85];
        D.wire(p, x0, yT, xs[1] - 50, yT);
        D.res(p, xs[1] - 50, yT, xs[1] + 50, yT, "R1 = " + ohms(R[0]) + (sh ? `  ${fmt(R[0] * I, 3)} V` : ""), C, C.uc2);
        D.wire(p, xs[1] + 50, yT, xs[2] - 50, yT);
        D.res(p, xs[2] - 50, yT, xs[2] + 50, yT, "R2 = " + ohms(R[1]) + (sh ? `  ${fmt(R[1] * I, 3)} V` : ""), C, C.uc2);
        D.wire(p, xs[2] + 50, yT, xs[3], yT);
        D.res(p, xs[3], yT, xs[3], yB, "R3 = " + ohms(R[2]) + (sh ? `
${fmt(R[2] * I, 3)} V` : ""), C, C.uc2);
        D.wire(p, xs[3], yB, x0, yB);
      } else if (tipo === "paralelo") {
        const xs = [W * 0.38, W * 0.6, W * 0.82];
        D.wire(p, x0, yT, xs[2], yT);
        D.wire(p, x0, yB, xs[2], yB);
        xs.forEach((x, i) => {
          D.res(p, x, yT, x, yB, `R${i + 1} = ${ohms(R[i])}` + (sh ? `
${fmt(U / R[i] * 1e3, 3)} mA` : ""), C, C.uc2);
          D.dot(p, x, yT, C);
          D.dot(p, x, yB, C);
        });
      } else {
        const xa = W * 0.5, xb = W * 0.68, xc = W * 0.86, Rp = R[1] * R[2] / (R[1] + R[2]), Up = U * Rp / (R[0] + Rp);
        D.wire(p, x0, yT, xa - 60, yT);
        D.res(p, xa - 60, yT, xa + 20, yT, "R1 = " + ohms(R[0]) + (sh ? `  ${fmt(U - Up, 3)} V` : ""), C, C.uc2);
        D.wire(p, xa + 20, yT, xc, yT);
        D.res(p, xb, yT, xb, yB, "R2 = " + ohms(R[1]) + (sh ? `
${fmt(Up / R[1] * 1e3, 3)} mA` : ""), C, C.uc2);
        D.res(p, xc, yT, xc, yB, "R3 = " + ohms(R[2]) + (sh ? `
${fmt(Up / R[2] * 1e3, 3)} mA` : ""), C, C.uc2);
        D.wire(p, xc, yB, x0, yB);
        D.dot(p, xb, yT, C);
        D.dot(p, xb, yB, C);
        if (sh) D.txt(p, `U paralelo = ${fmt(Up, 3)} V`, xb + 10, H - 18, C, "left", 15, C.acc);
      }
      if (sh) D.txt(p, `Rt = ${fmt(ex.Rt, 4)} Ω   I = ${fmt(I * 1e3, 4)} mA`, x0 + 30, 20, C, "left", 16, C.acc);
    });
    const info = () => {
      $("#s5-info", el).innerHTML = `<div>Circuito ${k % 3 + 1} de 3: <b>${{ serie: "série", paralelo: "paralelo", misto: "misto (R1 + R2 // R3)" }[ex.tipo]}</b></div><div class="small txt-muted">Certos até agora: ${acertos.filter(Boolean).length / 1}</div>`;
    };
    $("#s5-ver", el).onclick = () => {
      ex.ver = true;
      g.redraw();
    };
    $("#s5-novo", el).onclick = () => {
      k++;
      novo();
      $("#s5-rt", el).value = "";
      $("#s5-i", el).value = "";
      $("#res-tarefa", el).innerHTML = "";
      info();
      g.redraw();
    };
    info();
    ligarRegisto(el, ctx2, () => {
      const a = perto(v(el, "s5-rt"), ex.Rt, 0.02), b = perto(v(el, "s5-i"), ex.I * 1e3, 0.02);
      acertos[k * 2] = a;
      acertos[k * 2 + 1] = b;
      const n = verificar(el, [{ rot: "R<sub>t</sub>", ok: a, dica: ex.tipo === "paralelo" ? "1/Rt = Σ 1/Ri" : ex.tipo === "misto" ? "R1 + (R2·R3)/(R2+R3)" : "soma" }, { rot: "I", ok: b, dica: "I = U / Rt (em mA)" }]);
      const tot = acertos.filter(Boolean).length;
      info();
      return { pontos: tot, max: 6, respostas: { circuitos: k + 1, acertos } };
    });
    return () => g.remove();
  }
  function S6(el, ctx2) {
    const ESPEC = [
      { nome: "Lâmpada 6 V – 0,5 W a partir de 10 V", Vin: 10, Vo: 6, IL: 0.5 / 6 },
      { nome: "Rádio 1,5 V – 10 mA a partir de 9 V", Vin: 9, Vo: 1.5, IL: 0.01 },
      { nome: "Módulo 5 V – 20 mA a partir de 12 V", Vin: 12, Vo: 5, IL: 0.02 },
      { nome: "Sensor 3,3 V – 5 mA a partir de 9 V", Vin: 9, Vo: 3.3, IL: 5e-3 }
    ];
    const esp = sorteio(ESPEC), RLesp = esp.Vo / esp.IL;
    const st = { Vin: 12, R1: 1e3, R2: 1e3, RL: 1e4, semCarga: false };
    estrutura(el, {
      objetivo: `Explore o efeito da carga num divisor. Depois dimensione R1 e R2 para: <b>${esp.nome}</b> (a carga equivale a ${ohms(RLesp)}), com I<sub>R2</sub> ≈ 10 % de I<sub>L</sub>.`,
      controlos: `<div class="row g-2"><div class="col-4">${campo("s6-vin", "V<sub>in</sub>", "V").replace('placeholder=""', 'value="12"')}</div><div class="col-4">${campo("s6-r1", "R1", "Ω").replace('placeholder=""', 'value="1000"')}</div><div class="col-4">${campo("s6-r2", "R2", "Ω").replace('placeholder=""', 'value="1000"')}</div></div>
      ${slider("s6-rl", "Carga R<sub>L</sub> (escala logarítmica)", 2, 6, 0.01, 4, "")}
      <div class="form-check"><input class="form-check-input" type="checkbox" id="s6-sem"><label class="form-check-label" for="s6-sem">Sem carga (em vazio)</label></div>
      <button class="btn btn-sm btn-outline-secondary" id="s6-esp">Usar a carga da especificação (${ohms(RLesp)})</button>`,
      tarefa: campo("s6-tr1", "R1 dimensionada", "Ω") + campo("s6-tr2", "R2 dimensionada", "Ω"),
      leituras: `<div class="table-responsive"><table class="table table-sm leitura-tab mb-0"><tbody id="s6-tab"></tbody></table></div>`
    });
    const calc = (Vin, R1, R2, RL, sem) => {
      const Rp = sem ? R2 : R2 * RL / (R2 + RL), Vo = Vin * Rp / (R1 + Rp), Iv = Vin / (R1 + R2);
      return { Vo, Vv: Vin * R2 / (R1 + R2), IR2: Vo / R2, IL: sem ? 0 : Vo / RL, I: Vin / (R1 + Rp), Iv };
    };
    const g = criarP5($("#tela", el), 0.55, (p, C) => {
      const W = p.width, H = p.height, x0 = 50, x1 = W * 0.28, x2 = W * 0.4, yT = 40, yB = H - 40, yM = (yT + yB) / 2, r = calc(st.Vin, st.R1, st.R2, st.RL, st.semCarga);
      D.src(p, x0, yB, yT, fmt(st.Vin) + " V", C);
      D.wire(p, x0, yT, x1, yT);
      D.res(p, x1, yT, x1, yM, "R1", C, C.uc2);
      D.res(p, x1, yM, x1, yB, "R2", C, C.uc2);
      D.wire(p, x1, yB, x0, yB);
      D.dot(p, x1, yM, C);
      D.wire(p, x1, yM, x2, yM);
      if (!st.semCarga) {
        D.res(p, x2, yM, x2, yB, "RL", C, C.uc3);
        D.wire(p, x2, yB, x1, yB);
        D.dot(p, x1, yB, C);
      }
      D.txt(p, "Vout = " + fmt(r.Vo, 3) + " V", x2 + 6, yM - 16, C, "left", 15, C.acc);
      const gx = W * 0.58, gy = 22, gw = W * 0.38, gh = H - 64;
      const { X, Y } = D.eixos(p, gx, gy, gw, gh, 100, 1e6, 0, Math.max(1, st.Vin), C, "RL (Ω)", "Vout (V)", true);
      p.noFill();
      p.stroke(C.acc);
      p.beginShape();
      for (let e = 2; e <= 6.001; e += 0.04) {
        const RL = 10 ** e;
        p.vertex(X(RL), Y(calc(st.Vin, st.R1, st.R2, RL, false).Vo));
      }
      p.endShape();
      p.stroke(C.muted);
      p.drawingContext.setLineDash([5, 4]);
      p.line(gx, Y(r.Vv), gx + gw, Y(r.Vv));
      p.drawingContext.setLineDash([]);
      if (!st.semCarga) {
        p.noStroke();
        p.fill(C.bad);
        p.circle(X(st.RL), Y(r.Vo), 10);
      }
    });
    const upd = () => {
      st.Vin = num($("#s6-vin", el).value) || 0;
      st.R1 = num($("#s6-r1", el).value) || 1;
      st.R2 = num($("#s6-r2", el).value) || 1;
      st.RL = 10 ** +$("#s6-rl", el).value;
      st.semCarga = $("#s6-sem", el).checked;
      $("#s6-rl-v", el).textContent = ohms(Math.round(st.RL));
      const r = calc(st.Vin, st.R1, st.R2, st.RL, st.semCarga);
      $("#s6-tab", el).innerHTML = [
        ["V<sub>out</sub> em vazio", fmt(r.Vv, 4) + " V"],
        ["V<sub>out</sub> com carga", st.semCarga ? "—" : fmt(r.Vo, 4) + " V"],
        ["Erro devido à carga", st.semCarga ? "—" : fmt((r.Vo - r.Vv) / r.Vv * 100, 3) + " %"],
        ["I<sub>R2</sub> / I<sub>L</sub>", st.semCarga ? "—" : `${fmt(r.IR2 * 1e3, 3)} mA / ${fmt(r.IL * 1e3, 3)} mA`],
        ["P em R1", fmt((st.Vin - r.Vo) * r.I * 1e3, 3) + " mW"]
      ].map(([a, b]) => `<tr><th>${a}</th><td class="mono text-end">${b}</td></tr>`).join("");
      g.redraw();
    };
    el.querySelectorAll("#s6-vin,#s6-r1,#s6-r2,#s6-rl,#s6-sem").forEach((x) => x.addEventListener("input", upd));
    $("#s6-esp", el).onclick = () => {
      $("#s6-vin", el).value = String(esp.Vin).replace(".", ",");
      $("#s6-rl", el).value = Math.log10(RLesp);
      $("#s6-sem", el).checked = false;
      upd();
    };
    upd();
    ligarRegisto(el, ctx2, () => {
      const R1 = v(el, "s6-tr1"), R2 = v(el, "s6-tr2"), r = calc(esp.Vin, R1, R2, RLesp, false);
      const checks = [
        { rot: `Tensão na carga ${fmt(esp.Vo)} V ± 5 % (obtido: ${isFinite(r.Vo) ? fmt(r.Vo, 3) : "—"} V)`, ok: perto(r.Vo, esp.Vo, 0.05), dica: "R1 = (V<sub>in</sub> − V<sub>o</sub>)/(I<sub>L</sub> + I<sub>R2</sub>)" },
        { rot: `I<sub>R2</sub> entre 5 % e 20 % de I<sub>L</sub>`, ok: isFinite(r.IR2) && r.IR2 >= 0.05 * r.IL && r.IR2 <= 0.2 * r.IL, dica: "R2 = V<sub>o</sub> / (0,1·I<sub>L</sub>)" }
      ];
      const n = verificar(el, checks);
      return { pontos: n, max: 2, respostas: { espec: esp.nome, R1, R2 } };
    });
    return () => g.remove();
  }
  function S7(el, ctx2) {
    const E1 = sorteio([6, 9, 12]), E2 = sorteio([12, 15, 20]), R1 = sorteio([22, 33, 47]), R2 = sorteio([33, 47, 68]), R3 = sorteio([100, 150, 220]);
    const VA = (E1 / R1 + E2 / R2) / (1 / R1 + 1 / R2 + 1 / R3), I1 = (E1 - VA) / R1, I2 = (E2 - VA) / R2, I3 = VA / R3;
    const VA1 = E1 / R1 / (1 / R1 + 1 / R2 + 1 / R3), VA2 = E2 / R2 / (1 / R1 + 1 / R2 + 1 / R3), Vth = (E1 / R1 + E2 / R2) / (1 / R1 + 1 / R2), Rth = R1 * R2 / (R1 + R2);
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
      if (st.anula === "E1") D.wire(p, xa, yB, xa, yM + 10);
      else D.src(p, xa, yB, yM + 10, "E1 = " + E1 + " V", C);
      D.res(p, xa, yM + 10, xa, yT, "", C, C.uc2);
      D.txt(p, "R1 = " + R1 + " Ω", xa - 14, (yM + yT) / 2, C, "right", 15, C.uc2);
      D.wire(p, xa, yT, xc, yT);
      D.res(p, xb, yT, xb, yB, "R3 = " + R3 + " Ω", C, C.uc2);
      D.res(p, xc, yT, xc, yM - 10, "", C, C.uc2);
      D.txt(p, "R2 = " + R2 + " Ω", xc - 12, (yT + yM) / 2, C, "right", 15);
      if (st.anula === "E2") D.wire(p, xc, yM - 10, xc, yB);
      else {
        D.src(p, xc, yB, yM - 10, "", C);
        D.txt(p, "E2 = " + E2 + " V", xc - 22, (yM + yB) / 2, C, "right", 15, C.bad);
      }
      D.wire(p, xc, yB, xa, yB);
      D.dot(p, xb, yT, C, "A");
      D.dot(p, xb, yB, C);
      D.txt(p, "B", xb, yB + 14, C, "center", 16);
      p.stroke(C.acc);
      p.fill(C.acc);
      const arrow = (x, y, dx, dy, lab) => {
        p.line(x, y, x + dx, y + dy);
        const a = Math.atan2(dy, dx);
        p.triangle(x + dx, y + dy, x + dx - 9 * Math.cos(a - 0.4), y + dy - 9 * Math.sin(a - 0.4), x + dx - 9 * Math.cos(a + 0.4), y + dy - 9 * Math.sin(a + 0.4));
        D.txt(p, lab, x + dx / 2 + 10, y + dy / 2 - 10, C, "left", 15, C.acc);
        p.stroke(C.acc);
      };
      arrow(xa + 20, yT - 14, 40, 0, "I1");
      arrow(xc - 20, yT - 14, -40, 0, "I2");
      arrow(xb - 26, yM - 20, 0, 40, "");
      D.txt(p, "I3", xb - 32, yM, C, "right", 15, C.acc);
      p.stroke(C.ink);
    });
    $("#s7-anula", el).onchange = (e) => {
      st.anula = e.target.value;
      g.redraw();
    };
    $("#s7-sol", el).onclick = () => {
      const b = $("#s7-solbox", el);
      b.hidden = !b.hidden;
      b.innerHTML = `<div class="caixa caixa-res"><div class="caixa-rot">1 · Kirchhoff</div><p class="mono small mb-1">I1 + I2 = I3<br>E1 − R1·I1 − R3·I3 = 0<br>E2 − R2·I2 − R3·I3 = 0</p><p class="small mb-0">I1 = ${fmt(I1 * 1e3, 4)} mA · I2 = ${fmt(I2 * 1e3, 4)} mA · I3 = ${fmt(I3 * 1e3, 4)} mA${I1 < 0 ? " — I1 negativa: E1 recebe corrente (sentido real contrário ao arbitrado)" : ""}</p></div>
      <div class="caixa caixa-res"><div class="caixa-rot">2 · Sobreposição</div><p class="small mb-0">Só E1: V<sub>A</sub>′ = ${fmt(VA1, 4)} V · só E2: V<sub>A</sub>″ = ${fmt(VA2, 4)} V · soma: <b>${fmt(VA1 + VA2, 4)} V</b></p></div>
      <div class="caixa caixa-res"><div class="caixa-rot">3 · Thévenin visto por R3</div><p class="small mb-0">V<sub>Th</sub> = ${fmt(Vth, 4)} V · R<sub>Th</sub> = R1 // R2 = ${fmt(Rth, 4)} Ω → I3 = V<sub>Th</sub>/(R<sub>Th</sub> + R3) = <b>${fmt(Vth / (Rth + R3) * 1e3, 4)} mA</b></p></div>`;
    };
    ligarRegisto(el, ctx2, () => {
      const checks = [["s7-i1", I1 * 1e3, "I1"], ["s7-i2", I2 * 1e3, "I2"], ["s7-i3", I3 * 1e3, "I3"], ["s7-va", VA, "V<sub>A</sub>"]].map(([id, alvo, rot]) => ({ rot: rot + " (±2 %, com sinal)", ok: perto(v(el, id), alvo, 0.02) }));
      const n = verificar(el, checks);
      return { pontos: n, max: 4, respostas: { E1, E2, R1, R2, R3 } };
    });
    return () => g.remove();
  }
  function S8(el, ctx2) {
    const Cx = sorteio([22, 33, 47, 68, 100]) * 1e-6, Rx = 1e4;
    const st = { modo: "carga", R: 1e4, C: 1e-4, E: 10, desc: false, cur: null };
    estrutura(el, {
      objetivo: "Observe como R e C alteram a velocidade de carga. Na tarefa, com R = 10 kΩ e um <b>condensador desconhecido</b>, use o cursor para medir τ (63,2 % de E) e calcule C.",
      controlos: sel("s8-modo", "Situação", [["carga", "Carga (interruptor fechado em t = 0)"], ["descarga", "Descarga"], ["quad", "Onda quadrada do gerador"]], "carga") + `<div class="row g-2"><div class="col-6">${sel("s8-R", "R", [1e3, 4700, 1e4, 47e3, 1e5].map((r) => [r, ohms(r)]), 1e4)}</div><div class="col-6">${sel("s8-C", "C", [1, 10, 22, 47, 100, 470, 1e3].map((c) => [c * 1e-6, c + " µF"]), 1e-4)}</div></div>` + sel("s8-E", "E", [5, 9, 10, 12].map((e) => [e, e + " V"]), 10) + `<div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="s8-desc"><label class="form-check-label" for="s8-desc">Tarefa: R = 10 kΩ e C desconhecido</label></div>
         <div class="small txt-muted">Clique ou arraste no gráfico para colocar o cursor.</div>`,
      tarefa: campo("s8-tau", "τ medido", "s") + campo("s8-c", "C calculada", "µF"),
      leituras: `<div class="small mono" id="s8-cur" aria-live="polite">Cursor: —</div>`
    });
    const par = () => st.desc ? { R: Rx, C: Cx, E: st.E } : { R: st.R, C: st.C, E: st.E };
    let G = null;
    const g = criarP5($("#tela", el), 0.55, (p, C) => {
      const W = p.width, H = p.height, { R, C: Cc, E } = par(), tau = R * Cc, tmax = st.modo === "quad" ? 20 * tau : 6 * tau;
      const vc = (t) => {
        if (st.modo === "carga") return E * (1 - Math.exp(-t / tau));
        if (st.modo === "descarga") return E * Math.exp(-t / tau);
        const T2 = 5 * tau;
        let v2 = 0, tt = 0;
        while (tt + T2 <= t) {
          const alto2 = Math.floor(tt / T2) % 2 === 0;
          v2 = alto2 ? E + (v2 - E) * Math.exp(-T2 / tau) : v2 * Math.exp(-T2 / tau);
          tt += T2;
        }
        const alto = Math.floor(tt / T2) % 2 === 0;
        const d = t - tt;
        return alto ? E + (v2 - E) * Math.exp(-d / tau) : v2 * Math.exp(-d / tau);
      };
      const gx = 60, gy = 20, gw = W - 90, gh = H - 64;
      G = { gx, gw, tmax };
      const { X, Y } = D.eixos(p, gx, gy, gw, gh, 0, tmax, 0, E * 1.05, C, "t (s)", "u_C (V)");
      p.noFill();
      p.stroke(C.acc);
      p.strokeWeight(2.5);
      p.beginShape();
      for (let i = 0; i <= 300; i++) {
        const t = i / 300 * tmax;
        p.vertex(X(t), Y(vc(t)));
      }
      p.endShape();
      if (st.modo !== "quad") {
        p.stroke(C.uc2);
        p.strokeWeight(1.5);
        p.beginShape();
        for (let i = 0; i <= 300; i++) {
          const t = i / 300 * tmax;
          const ic = Math.exp(-t / tau);
          p.vertex(X(t), Y(E * ic));
        }
        p.endShape();
        D.txt(p, "i (relativa)", X(tmax * 0.75), Y(E * 0.12), C, "left", 14, C.uc2);
      }
      if (!st.desc && st.modo === "carga") {
        p.stroke(C.muted);
        p.drawingContext.setLineDash([4, 4]);
        p.line(X(tau), Y(0), X(tau), Y(0.632 * E));
        p.line(gx, Y(0.632 * E), X(tau), Y(0.632 * E));
        p.drawingContext.setLineDash([]);
        D.txt(p, "τ", X(tau) + 4, Y(0) - 10, C, "left", 15, C.muted);
      }
      if (st.cur !== null) {
        const t = st.cur * tmax;
        p.stroke(C.bad);
        p.strokeWeight(1.5);
        p.line(X(t), gy, X(t), gy + gh);
        p.noStroke();
        p.fill(C.bad);
        p.circle(X(t), Y(vc(t)), 8);
        $("#s8-cur", el).textContent = `Cursor: t = ${fmt(t, 4)} s · u_C = ${fmt(vc(t), 4)} V (${fmt(vc(t) / E * 100, 3)} % de E)`;
      }
      p.strokeWeight(2);
    }, { handlers: (p) => ({ mousePressed: () => mover(p), mouseDragged: () => mover(p) }) });
    function mover(p) {
      if (!G || p.mouseY < 0 || p.mouseY > p.height || p.mouseX < G.gx || p.mouseX > G.gx + G.gw) return;
      st.cur = (p.mouseX - G.gx) / G.gw;
      p.redraw();
    }
    const upd = () => {
      st.modo = $("#s8-modo", el).value;
      st.R = +$("#s8-R", el).value;
      st.C = +$("#s8-C", el).value;
      st.E = +$("#s8-E", el).value;
      st.desc = $("#s8-desc", el).checked;
      $("#s8-R", el).disabled = $("#s8-C", el).disabled = st.desc;
      if (st.desc) $("#s8-modo", el).value = st.modo = "carga";
      g.redraw();
    };
    el.querySelectorAll("#s8-modo,#s8-R,#s8-C,#s8-E,#s8-desc").forEach((x) => x.addEventListener("change", upd));
    upd();
    ligarRegisto(el, ctx2, () => {
      const tau = Rx * Cx, checks = [{ rot: "τ (±5 %)", ok: perto(v(el, "s8-tau"), tau, 0.05), dica: "instante em que u_C = 63,2 % de E" }, { rot: "C (±5 %)", ok: perto(v(el, "s8-c"), Cx * 1e6, 0.05), dica: "C = τ / R" }];
      const n = verificar(el, checks);
      return { pontos: n, max: 2, respostas: { Cx } };
    });
    return () => g.remove();
  }
  function S9(el, ctx2) {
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
      p.stroke(C.acc);
      p.line(g1.X(0), g1.Y(E), g1.X(E / r), g1.Y(0));
      p.noStroke();
      p.fill(C.bad);
      p.circle(g1.X(I), g1.Y(U), 10);
      const x2 = W * 0.56, g2 = D.eixos(p, x2, 20, W * 0.4, H - 64, 0.1, 100, 0, E * E / (4 * r) * 1.1, C, "RL (Ω)", "P útil (W)", true);
      p.noFill();
      p.stroke(C.uc2);
      p.beginShape();
      for (let e = -1; e <= 2.001; e += 0.03) {
        const R = 10 ** e, i = E / (r + R);
        p.vertex(g2.X(R), g2.Y(i * i * R));
      }
      p.endShape();
      p.stroke(C.muted);
      p.drawingContext.setLineDash([4, 4]);
      p.line(g2.X(r), 20, g2.X(r), H - 44);
      p.drawingContext.setLineDash([]);
      p.noStroke();
      p.fill(C.bad);
      p.circle(g2.X(RL), g2.Y(I * I * RL), 10);
      p.stroke(C.ink);
    });
    const upd = () => {
      st.E = +$("#s9-E", el).value;
      st.r = +$("#s9-r", el).value;
      st.RL = 10 ** +$("#s9-RL", el).value;
      $("#s9-E-v", el).textContent = fmt(st.E) + " V";
      $("#s9-r-v", el).textContent = fmt(st.r) + " Ω";
      $("#s9-RL-v", el).textContent = fmt(st.RL, 3) + " Ω";
      const I = st.E / (st.r + st.RL), U = st.E - st.r * I;
      $("#s9-tab", el).innerHTML = [["I", fmt(I, 4) + " A"], ["U = E − r·I", fmt(U, 4) + " V"], ["P útil (U·I)", fmt(U * I, 4) + " W"], ["P perdida (r·I²)", fmt(st.r * I * I, 4) + " W"], ["Rendimento η", fmt(U / st.E * 100, 3) + " %"]].map(([a, b]) => `<tr><th>${a}</th><td class="mono text-end">${b}</td></tr>`).join("");
      g.redraw();
    };
    el.querySelectorAll("input[type=range]").forEach((x) => x.addEventListener("input", upd));
    upd();
    ligarRegisto(el, ctx2, () => {
      const checks = [{ rot: "Corrente de curto-circuito", ok: perto(v(el, "s9-icc"), Et / rt, 0.02), dica: "I = E / r" }, { rot: "R<sub>L</sub> para potência máxima", ok: perto(v(el, "s9-rl"), rt, 0.02), dica: "R<sub>L</sub> = r" }, { rot: "Rendimento", ok: perto(v(el, "s9-eta"), 50, 0.02), dica: "U = E/2" }];
      const n = verificar(el, checks);
      return { pontos: n, max: 3, respostas: { Et, rt } };
    });
    return () => g.remove();
  }
  var SIMS = { S1, S2, S3, S4, S5, S6, S7, S8, S9 };
  function montarSimulador(id, el, ctx2) {
    if (typeof p5 === "undefined") {
      el.innerHTML = `<div class="vazio">A biblioteca p5.js não carregou. Verifique a ligação à Internet ou os ficheiros em assets/vendor.</div>`;
      return () => {
      };
    }
    return SIMS[id](el, ctx2);
  }

  // assets/js/bancada.js
  var est = (s) => `<span class="estado estado-${s}">${{ rascunho: "rascunho", submetida: "submetida ao professor", validada: "validada", a_corrigir: "a corrigir" }[s] || s}</span>`;
  var pill = (uc) => `<span class="uc-pill uc-${uc}">${uc}</span>`;
  async function submissaoAtual(S10, atividade) {
    if (S10.user?.papel !== "aluno") return null;
    const l = await S10.db.submissoes({ alunoId: S10.user.id, atividade });
    return l.sort((a, b) => (b.atualizado || "").localeCompare(a.atualizado || ""))[0] || null;
  }
  function lerCSV(txt) {
    const linhas = txt.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const sep = (linhas[0].match(/;/g) || []).length >= (linhas[0].match(/,/g) || []).length && linhas[0].includes(";") ? ";" : linhas.some((l) => l.includes("	")) ? "	" : ",";
    const rows = linhas.map((l) => l.split(sep).map((c) => c.replace(/^"|"$/g, "").trim()));
    const nums = rows.map((r) => r.map((c) => num(c.replace(/\s*(V|A|Ω|ohm|mA|s)$/i, "")))).filter((r) => r.some((x) => isFinite(x)));
    const ncol = Math.max(0, ...nums.map((r) => r.length));
    const cols = [];
    for (let c = 0; c < ncol; c++) {
      const col = nums.map((r) => r[c]);
      if (col.filter(isFinite).length >= Math.max(1, col.length * 0.6)) cols.push(col.filter(isFinite));
    }
    return cols;
  }
  function tabelaHTML(b, d) {
    const T = b.tabela, inst = `<option value="">—</option>` + EQUIPAMENTOS.map((e) => `<option value="${e.id}">${esc(e.nome.split(" (")[0].replace("Multímetro digital ", "").replace("Multímetro de bancada ", ""))}</option>`).join("");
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
  function calcular(b, raiz, chart) {
    const T = b.tabela, g = (k) => num(raiz.querySelector(`[data-k="${k}"]`)?.value), put = (c, h) => {
      const x = raiz.querySelector(`[data-c="${c}"]`);
      if (x) x.innerHTML = h;
    };
    if (T.tipo === "ohm") {
      const series = [["a", 1e3], ["b", 470]].map(([s, Rn]) => {
        const pts = T.linhas.map((_, i) => ({ u: g(`${s}${i}u`), i: g(`${s}${i}i`) })).filter((p) => isFinite(p.u) && isFinite(p.i));
        T.linhas.forEach((_, i) => {
          const u = g(`${s}${i}u`), I = g(`${s}${i}i`);
          put(`${s}${i}`, isFinite(u) && isFinite(I) && I ? fmt(u / (I / 1e3), 4) + " Ω" : "");
        });
        const sx = pts.reduce((a, p) => a + (p.i / 1e3) ** 2, 0), sxy = pts.reduce((a, p) => a + p.u * p.i / 1e3, 0);
        return { s, Rn, pts, R: sx ? sxy / sx : NaN };
      });
      $("#ajuste", raiz).innerHTML = series.map((s) => `<div class="painel p-2 mb-2"><b>${s.Rn === 1e3 ? "1 kΩ" : "470 Ω"}</b>: declive (ajuste pela origem) = <span class="mono">${isFinite(s.R) ? fmt(s.R, 4) + " Ω" : "—"}</span>${isFinite(s.R) ? ` · desvio ao nominal: <span class="mono">${fmt((s.R - s.Rn) / s.Rn * 100, 3)} %</span>` : ""}</div>`).join("");
      if (chart) {
        chart.data.datasets[0].data = series[0].pts.map((p) => ({ x: p.i, y: p.u }));
        chart.data.datasets[1].data = series[1].pts.map((p) => ({ x: p.i, y: p.u }));
        chart.update("none");
      }
    } else if (T.tipo === "comparacao") {
      T.grandezas.forEach((_, i) => {
        const p = g(`p${i}`), m = g(`m${i}`);
        if (isFinite(p) && isFinite(m)) {
          const ea = Math.abs(m - p);
          put(`ea${i}`, fmt(ea, 4));
          put(`er${i}`, p ? fmt(ea / Math.abs(p) * 100, 3) + " %" : "—");
        } else {
          put(`ea${i}`, "");
          put(`er${i}`, "");
        }
      });
    } else if (T.tipo === "repeticoes") {
      const xs = Array.from({ length: T.n }, (_, i) => g(`r${i}`)), ok = xs.filter(isFinite), n = ok.length, med = n ? ok.reduce((a, x) => a + x, 0) / n : NaN;
      const sd = n > 1 ? Math.sqrt(ok.reduce((a, x) => a + (x - med) ** 2, 0) / (n - 1)) : NaN, ref = g("ref");
      xs.forEach((x, i) => put(`d${i}`, isFinite(x) && isFinite(med) ? fmt(x - med, 4) : ""));
      $("#estat", raiz).innerHTML = `<div class="painel p-2">Média: <span class="mono">${fmt(med, 5)} ${T.unid}</span> · desvio padrão: <span class="mono">${fmt(sd, 4)} ${T.unid}</span>${isFinite(ref) && isFinite(med) ? ` · erro da média face à referência: <span class="mono">${fmt((med - ref) / ref * 100, 3)} %</span>` : ""}</div>`;
    } else if (T.tipo === "componentes") {
      for (let i = 0; i < T.n; i++) {
        const nn = g(`n${i}`), t = g(`o${i}`), m = g(`m${i}`);
        if (isFinite(nn) && isFinite(t) && isFinite(m)) {
          const ok = Math.abs(m - nn) <= nn * t / 100;
          put(`ok${i}`, `<span style="color:var(${ok ? "--ok" : "--bad"})">${ok ? "✔ sim" : "✘ não"}</span> <span class="txt-muted">(${fmt((m - nn) / nn * 100, 3)} %)</span>`);
        } else put(`ok${i}`, "");
      }
    } else if (T.tipo === "rc") {
      const E = g("E"), pts = [];
      for (let i = 0; i <= T.linhas; i++) {
        let t = g(`t${i}`);
        if (!isFinite(t)) t = i;
        const v2 = g(`v${i}`);
        if (isFinite(v2)) {
          pts.push({ x: t, y: v2 });
          put(`pc${i}`, isFinite(E) && E ? fmt(v2 / E * 100, 3) + " %" : "");
        } else put(`pc${i}`, "");
      }
      let tau = NaN;
      const alvo = 0.632 * E;
      for (let k = 1; k < pts.length; k++) if (pts[k - 1].y < alvo && pts[k].y >= alvo) {
        tau = pts[k - 1].x + (alvo - pts[k - 1].y) / (pts[k].y - pts[k - 1].y) * (pts[k].x - pts[k - 1].x);
        break;
      }
      $("#ajuste", raiz).innerHTML = `<div class="painel p-2">63,2 % de E = <span class="mono">${fmt(alvo, 4)} V</span><br>τ experimental (interpolação): <span class="mono">${isFinite(tau) ? fmt(tau, 4) + " s" : "—"}</span></div>`;
      if (chart) {
        chart.data.datasets[0].data = pts;
        chart.update("none");
      }
    }
  }
  function criarGrafico(b, raiz) {
    const cv = raiz.querySelector("#graf");
    if (!cv || typeof Chart === "undefined") return null;
    const ink = cssVar("--ink"), line = cssVar("--line");
    const base = {
      animation: false,
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: ink } } },
      scales: { x: { type: "linear", ticks: { color: ink }, grid: { color: line } }, y: { ticks: { color: ink }, grid: { color: line }, beginAtZero: true } }
    };
    cv.parentElement.style.height = "260px";
    if (b.tabela.tipo === "ohm") {
      base.scales.x.title = { display: true, text: "I (mA)", color: ink };
      base.scales.y.title = { display: true, text: "U (V)", color: ink };
      return new Chart(cv, { type: "scatter", data: { datasets: [{ label: "1 kΩ", data: [], backgroundColor: cssVar("--uc1"), showLine: true, borderColor: cssVar("--uc1") }, { label: "470 Ω", data: [], backgroundColor: cssVar("--uc2"), showLine: true, borderColor: cssVar("--uc2") }] }, options: base });
    }
    base.scales.x.title = { display: true, text: "t (s)", color: ink };
    base.scales.y.title = { display: true, text: "u_C (V)", color: ink };
    return new Chart(cv, { type: "scatter", data: { datasets: [{ label: "u_C(t)", data: [], backgroundColor: cssVar("--accent"), borderColor: cssVar("--accent"), showLine: true }] }, options: base });
  }
  function aplicarCSV(b, raiz, cols) {
    const T = b.tabela, set = (k, v2) => {
      const e = raiz.querySelector(`[data-k="${k}"]`);
      if (e && isFinite(v2)) e.value = String(+v2.toPrecision(6)).replace(".", ",");
    };
    if (!cols.length) throw new Error("Não encontrei colunas numéricas no ficheiro.");
    if (T.tipo === "rc") {
      const [a, bb] = cols.length >= 2 ? [cols[0], cols[1]] : [null, cols[0]];
      bb.slice(0, T.linhas + 1).forEach((v2, i) => {
        set(`v${i}`, v2);
        if (a) set(`t${i}`, a[i]);
      });
    } else if (T.tipo === "repeticoes") cols[cols.length - 1].slice(0, T.n).forEach((v2, i) => set(`r${i}`, v2));
    else if (T.tipo === "comparacao") cols[cols.length - 1].slice(0, T.grandezas.length).forEach((v2, i) => set(`m${i}`, v2));
    else if (T.tipo === "ohm" && cols.length >= 2) cols[0].slice(0, T.linhas.length).forEach((v2, i) => {
      set(`a${i}u`, v2);
      set(`a${i}i`, cols[1][i]);
    });
    else throw new Error("Este tipo de tabela precisa de duas colunas (U e I).");
  }
  async function vistaLab(el, b, S10, fechada2) {
    const sub = await submissaoAtual(S10, "lab-" + b.id);
    const d = sub?.dados || {}, fotos = [...sub?.ficheiros || []];
    const so = sub && ["validada"].includes(sub.estado);
    const f = fechada2("lab-" + b.id);
    const sim = SIMULADORES.find((s) => s.id === b.sim);
    el.innerHTML = `<div class="mod-cab mb-3 uc-${b.uc}" style="--c:var(--c)"><div class="d-flex flex-wrap gap-3 align-items-center"><div class="k">${b.id.replace("-", ".")}</div>
      <div class="me-auto"><div class="d-flex gap-2 align-items-center flex-wrap">${pill(b.uc)}<span class="eyebrow">Atividade de bancada · Sala E3</span>${sub ? est(sub.estado) : ""}</div><h1 class="mb-0">${b.titulo}</h1></div>
      <a class="btn btn-outline-secondary" href="#bancada">${icon("voltar", 16)} Fichas</a></div><p class="mt-2 mb-0"><b>Objetivo:</b> ${b.objetivo}</p></div>
    ${f ? `<div class="caixa caixa-nota"><div class="caixa-rot">Fechada</div><p>${f} Pode consultar a ficha, mas não submeter.</p></div>` : ""}
    ${!S10.user ? `<div class="caixa caixa-comp"><div class="caixa-rot">Sem sessão</div><p class="mb-0">Pode preencher a ficha, mas para a guardar e entregar tem de <a href="#entrar">entrar na sua conta</a>.</p></div>` : ""}
    ${sub?.feedback ? `<div class="caixa caixa-chave"><div class="caixa-rot">Feedback do professor · ${dataPt(sub.validado_em)}${sub.nota != null ? " · nota " + fmt(sub.nota, 1) + "/20" : ""}</div><p class="mb-0">${esc(sub.feedback)}</p></div>` : ""}
    <div class="row g-3"><div class="col-lg-8 d-grid gap-3" id="ficha">
      <section class="painel painel-p"><h2 class="h4">${icon("escudo")} 1. Segurança primeiro</h2><p class="small txt-muted">Confirme cada ponto. O resto da ficha só desbloqueia quando todos estiverem confirmados.</p>
        <div class="check-seg">${SEGURANCA.map((s, i) => `<div class="form-check"><input class="form-check-input" type="checkbox" id="seg${i}" ${d.seg?.[i] ? "checked" : ""}><label class="form-check-label" for="seg${i}">${s}</label></div>`).join("")}</div></section>
      <div id="resto" class="d-grid gap-3">
      <section class="painel painel-p"><h2 class="h4">2. Pré-laboratório</h2>
        ${b.previsoes.length ? `<div class="row g-2">${b.previsoes.map((p) => `<div class="col-md-6"><label class="form-label small" for="pv-${p.id}">${p.label}</label><div class="input-group input-group-sm"><input class="form-control mono" id="pv-${p.id}" data-prev="${p.id}" value="${esc(d.prev?.[p.id] ?? "")}" inputmode="decimal"><span class="input-group-text">${p.unid}</span>${p.sol !== void 0 ? `<button class="btn btn-outline-secondary" type="button" data-conf="${p.id}">Confirmar</button>` : ""}</div><div class="small" id="cf-${p.id}"></div></div>`).join("")}</div>` : `<p class="small">Prepare a tabela e leia a marcação dos componentes antes de medir.</p>`}
        ${sim ? `<p class="mt-2 mb-0">${icon("sim", 18)} Simule antes de montar: <a href="#sim-${sim.id}">${sim.id} · ${sim.nome}</a> (ou no Tinkercad / Multisim).</p>` : ""}</section>
      <section class="painel painel-p uc-${b.uc}" style="--c:var(--c)"><h2 class="h4">3. Montagem</h2><p><b>Material:</b> ${b.material}</p><ol class="passos-num">${b.passos.map((p) => `<li>${p}</li>`).join("")}</ol>
        <label class="form-label fw-bold" for="fotos">${icon("camara", 18)} Fotografia da montagem</label><input class="form-control" type="file" id="fotos" accept="image/*" multiple><div class="form-text">Sem rostos na fotografia. As imagens são reduzidas antes de guardar.</div><div class="fotos mt-2" id="lista-fotos"></div></section>
      <section class="painel painel-p uc-${b.uc}" style="--c:var(--c)"><div class="d-flex flex-wrap justify-content-between gap-2 align-items-center"><h2 class="h4 mb-0">4. Registo de medições</h2>
        <label class="btn btn-sm btn-outline-secondary mb-0">${icon("upload", 16)} Importar CSV (FlukeView Forms)<input type="file" accept=".csv,.txt" id="csv" hidden></label></div>
        <div class="mt-2" id="tabela">${tabelaHTML(b, d.tab)}</div></section>
      <section class="painel painel-p"><h2 class="h4">5. Análise e conclusão</h2>${b.perguntas.map((q, i) => `<label class="form-label mt-2" for="pq${i}">${q}</label><textarea class="form-control" rows="2" id="pq${i}">${esc(d.resp?.[i] ?? "")}</textarea>`).join("")}
        <label class="form-label mt-3 fw-bold" for="concl">Conclusão (diferenças entre previsto, simulado e medido; tolerâncias; efeito de carga; classe do instrumento)</label><textarea class="form-control" rows="4" id="concl">${esc(d.concl ?? "")}</textarea></section>
      </div></div>
    <div class="col-lg-4"><div class="d-grid gap-3" style="position:sticky;top:90px">
      <div class="painel painel-p"><div class="eyebrow mb-2">Equipamentos</div>${b.equip.map((id) => {
      const e = EQUIPAMENTOS.find((x) => x.id === id);
      return `<a class="d-flex gap-2 align-items-center mb-2 text-decoration-none" href="#equipamentos" style="color:var(--ink)"><span class="ico" style="width:36px;height:36px;border-radius:8px;display:grid;place-items:center;background:var(--surface-2);color:var(--accent)">${icon(e.icon, 20)}</span><span class="small">${esc(e.nome)}</span></a>`;
    }).join("")}</div>
      <div class="painel painel-p d-grid gap-2"><div class="eyebrow">Entrega</div><div id="estado-ficha">${sub ? est(sub.estado) + `<div class="small txt-muted mt-1">Atualizado: ${dataPt(sub.atualizado)}</div>` : `<span class="small txt-muted">Ainda não guardada.</span>`}</div>
        <button class="btn btn-outline-primary" id="btn-guardar" ${so || f ? "disabled" : ""}>Guardar rascunho</button><button class="btn btn-primary" id="btn-submeter" ${so || f ? "disabled" : ""}>Submeter ao professor</button>
        <div class="small txt-muted">Depois de submeter, o professor valida a atividade (pode fazê-lo na bancada).</div></div></div></div></div>`;
    const ficha = $("#ficha", el), resto = $("#resto", el), segs = $$("[id^=seg]", el);
    const desbloq = () => {
      const ok = segs.every((s) => s.checked);
      resto.classList.toggle("bloqueado", !ok);
      resto.setAttribute("aria-disabled", String(!ok));
    };
    segs.forEach((s) => s.addEventListener("change", desbloq));
    desbloq();
    if (d.tab) Object.entries(d.tab).forEach(([k, v2]) => {
      const e = el.querySelector(`#tabela [data-k="${k}"]`);
      if (e) e.value = v2;
    });
    const chart = criarGrafico(b, el);
    const recalc = () => calcular(b, el, chart);
    $("#tabela", el).addEventListener("input", recalc);
    recalc();
    el.addEventListener("click", (e) => {
      const c = e.target.closest("[data-conf]");
      if (!c) return;
      const p = b.previsoes.find((x) => x.id === c.dataset.conf);
      const vv = num($("#pv-" + p.id, el).value);
      $("#cf-" + p.id, el).innerHTML = isFinite(vv) ? perto(vv, p.sol, 0.03) ? `<span style="color:var(--ok)">✔ coerente</span>` : `<span style="color:var(--bad)">✘ reveja o cálculo</span>` : "";
    });
    const pintarFotos = () => {
      $("#lista-fotos", el).innerHTML = fotos.map((f2, i) => f2.dataUrl || f2.url ? `<div class="position-relative"><img src="${f2.dataUrl || f2.url}" alt="Fotografia da montagem ${i + 1}"><button class="btn btn-sm btn-light position-absolute top-0 end-0 m-1 p-0 px-1" data-del="${i}" aria-label="Retirar fotografia">×</button></div>` : `<span class="small">${esc(f2.nome)}</span>`).join("");
    };
    pintarFotos();
    $("#lista-fotos", el).addEventListener("click", (e) => {
      const b2 = e.target.closest("[data-del]");
      if (b2) {
        fotos.splice(+b2.dataset.del, 1);
        pintarFotos();
      }
    });
    $("#fotos", el).addEventListener("change", async (e) => {
      for (const f2 of e.target.files) {
        try {
          if (!S10.user) throw new Error("Entre na sua conta para anexar fotografias.");
          fotos.push(await S10.db.ficheiro(f2));
        } catch (er) {
          aviso(er.message, "erro");
        }
      }
      pintarFotos();
      e.target.value = "";
    });
    $("#csv", el).addEventListener("change", async (e) => {
      const f2 = e.target.files[0];
      if (!f2) return;
      try {
        aplicarCSV(b, el, lerCSV(await lerFicheiroTexto(f2)));
        recalc();
        aviso("Medições importadas do CSV.");
      } catch (er) {
        aviso(er.message, "erro");
      }
      e.target.value = "";
    });
    const recolher = () => {
      const tab = {};
      $$("#tabela [data-k]", el).forEach((x) => {
        if (x.value !== "") tab[x.dataset.k] = x.value;
      });
      const prev = {};
      $$("[data-prev]", el).forEach((x) => {
        if (x.value) prev[x.dataset.prev] = x.value;
      });
      return { seg: segs.map((s) => s.checked), prev, tab, resp: b.perguntas.map((_, i) => $("#pq" + i, el).value), concl: $("#concl", el).value };
    };
    let atual = sub;
    const guardar = async (estado) => {
      if (!S10.user) return aviso("Entre na sua conta para guardar a ficha.", "erro");
      if (S10.user.papel !== "aluno") return aviso("Só os alunos submetem fichas.", "info");
      const dados = recolher();
      if (estado === "submetida") {
        if (!dados.seg.every(Boolean)) return aviso("Confirme primeiro a lista de segurança.", "erro");
        if (Object.keys(dados.tab).length < 2) return aviso("Registe as medições antes de submeter.", "erro");
        if (!dados.concl.trim()) return aviso("Escreva a conclusão antes de submeter.", "erro");
      }
      try {
        atual = await S10.db.guardarSubmissao({ ...atual?.id ? { id: atual.id } : {}, atividade: "lab-" + b.id, tipo: "bancada", uc: b.uc, dados, ficheiros: fotos, estado });
        $("#estado-ficha", el).innerHTML = est(estado) + `<div class="small txt-muted mt-1">Atualizado: ${dataPt((/* @__PURE__ */ new Date()).toISOString())}</div>`;
        aviso(estado === "submetida" ? "Ficha submetida ao professor." : "Rascunho guardado.");
      } catch (er) {
        aviso(er.message, "erro");
      }
    };
    $("#btn-guardar", el).onclick = () => guardar(atual?.estado === "submetida" ? "submetida" : "rascunho");
    $("#btn-submeter", el).onclick = () => guardar("submetida");
    if (so) $$("input,textarea,select", ficha).forEach((x) => x.disabled = true);
  }
  var BOAS = ["Massa (referência 0 V) colocada", "Cada componente com designação e valor com unidade", "Instrumentos ligados corretamente (V em paralelo, A em série)", "Símbolos IEC (resistência retangular) quando a ferramenta permite", "Leituras visíveis na captura de ecrã"];
  async function vistaGuiada(el, g, S10, fechada2) {
    const sub = await submissaoAtual(S10, g.id);
    const d = sub?.dados || {}, fich = [...sub?.ficheiros || []];
    const so = sub?.estado === "validada", f = fechada2(g.id);
    el.innerHTML = `<div class="mod-cab mb-3 uc-${g.uc}" style="--c:var(--c)"><div class="d-flex flex-wrap gap-3 align-items-center"><div class="k">${g.ferramenta === "Tinkercad" ? "TK" : "MS"}</div>
      <div class="me-auto"><div class="d-flex gap-2 align-items-center flex-wrap">${pill(g.uc)}<span class="eyebrow">Simulação guiada · ${g.ferramenta}</span>${sub ? est(sub.estado) : ""}</div><h1 class="mb-0">${g.titulo}</h1></div>
      <a class="btn btn-outline-secondary" href="#simular">${icon("voltar", 16)} Simular</a></div><p class="mt-2 mb-0"><b>Objetivo:</b> ${g.objetivo}</p></div>
    ${f ? `<div class="caixa caixa-nota"><div class="caixa-rot">Fechada</div><p>${f}</p></div>` : ""}
    ${sub?.feedback ? `<div class="caixa caixa-chave"><div class="caixa-rot">Feedback do professor${sub.nota != null ? " · nota " + fmt(sub.nota, 1) + "/20" : ""}</div><p class="mb-0">${esc(sub.feedback)}</p></div>` : ""}
    <div class="row g-3"><div class="col-lg-8 d-grid gap-3" id="ficha">
      <section class="painel painel-p uc-${g.uc}" style="--c:var(--c)"><h2 class="h4">Passos</h2><ol class="passos-num">${g.passos.map((p) => `<li>${p}</li>`).join("")}</ol>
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
    const recalc = () => g.grandezas.forEach((_, i) => {
      const c = num($(`[data-k="c${i}"]`, el).value), s = num($(`[data-k="s${i}"]`, el).value);
      $(`[data-c="${i}"]`, el).textContent = isFinite(c) && isFinite(s) && c ? fmt((s - c) / Math.abs(c) * 100, 3) + " %" : "";
    });
    $("#ficha", el).addEventListener("input", recalc);
    recalc();
    const pintar = () => {
      $("#lista-fich", el).innerHTML = fich.map((x, i) => `<div class="small">${x.dataUrl || x.url ? `<img src="${x.dataUrl || x.url}" alt="Captura ${i + 1}">` : "📎 " + esc(x.nome)} <button class="btn btn-sm btn-link p-0" data-del="${i}">retirar</button></div>`).join("");
    };
    pintar();
    $("#lista-fich", el).addEventListener("click", (e) => {
      const b = e.target.closest("[data-del]");
      if (b) {
        fich.splice(+b.dataset.del, 1);
        pintar();
      }
    });
    const anexar = async (e) => {
      for (const f2 of e.target.files) {
        try {
          if (!S10.user) throw new Error("Entre na sua conta para anexar ficheiros.");
          fich.push(await S10.db.ficheiro(f2));
        } catch (er) {
          aviso(er.message, "erro");
        }
      }
      pintar();
      e.target.value = "";
    };
    $("#cap", el).addEventListener("change", anexar);
    $("#ms", el)?.addEventListener("change", anexar);
    $("#btn-ref", el)?.addEventListener("click", () => janela({ titulo: "Valores de referência", corpo: `<table class="table tabela"><thead><tr><th>Grandeza</th><th>Referência</th></tr></thead><tbody>${g.grandezas.map(([n, u, r]) => `<tr><td>${n}</td><td class="mono">${fmt(r, 4)} ${u}</td></tr>`).join("")}</tbody></table>` }));
    let atual = sub;
    const guardar = async (estado) => {
      if (!S10.user || S10.user.papel !== "aluno") return aviso("Entre com a sua conta de aluno para guardar.", "erro");
      const tab = {};
      $$("[data-k]", el).forEach((x) => {
        if (x.value !== "") tab[x.dataset.k] = x.value;
      });
      const dados = { tab, boas: BOAS.map((_, i) => $("#bp" + i, el).checked), link: $("#lnk", el)?.value || "", refl: $("#refl", el).value };
      if (estado === "submetida" && (!Object.keys(tab).length || !fich.length)) return aviso("Preencha a tabela e anexe pelo menos a captura de ecrã antes de submeter.", "erro");
      try {
        atual = await S10.db.guardarSubmissao({ ...atual?.id ? { id: atual.id } : {}, atividade: g.id, tipo: "guiada", uc: g.uc, dados, ficheiros: fich, estado });
        $("#estado-ficha", el).innerHTML = est(estado);
        aviso(estado === "submetida" ? "Atividade submetida." : "Rascunho guardado.");
      } catch (er) {
        aviso(er.message, "erro");
      }
    };
    $("#btn-guardar", el).onclick = () => guardar(atual?.estado === "submetida" ? "submetida" : "rascunho");
    $("#btn-submeter", el).onclick = () => guardar("submetida");
    if (so) $$("input,textarea,select", $("#ficha", el)).forEach((x) => x.disabled = true);
  }

  // assets/js/professor.js
  var UCS = ["UC01988", "UC01992", "UC03116"];
  var ATIV = [
    ...QUIZZES.map((q) => ({ id: "quiz-" + q.id, nome: q.titulo, uc: q.uc, tipo: q.modo === "teste" ? "teste" : "quiz" })),
    ...SIMULADORES.map((s) => ({ id: "sim-" + s.id, nome: `${s.id} · ${s.nome}`, uc: s.uc, tipo: "simulacao" })),
    ...GUIADAS.map((g) => ({ id: g.id, nome: `${g.ferramenta}: ${g.titulo}`, uc: g.uc, tipo: "guiada" })),
    ...BANCADA.map((b) => ({ id: "lab-" + b.id, nome: `Bancada ${b.id.replace("-", ".")} · ${b.titulo}`, uc: b.uc, tipo: "bancada" }))
  ];
  var nomeAtiv = (id) => ATIV.find((a) => a.id === id)?.nome || id;
  var celula = (n) => n === null || n === void 0 ? `<span class="cel cel-0">—</span>` : `<span class="cel ${n < 9.5 ? "cel-b" : n < 14 ? "cel-m" : "cel-a"}">${fmt(n, 1)}</span>`;
  async function vistaProfessor(el, S10, arg) {
    const db = S10.db;
    let turmas = await db.turmas();
    let turmaId = sessionStorageGet("prof-turma") || turmas[0]?.id || "";
    let aba = arg || sessionStorageGet("prof-aba") || "painel";
    async function render() {
      turmas = await db.turmas();
      if (!turmas.some((t) => t.id === turmaId)) turmaId = turmas[0]?.id || "";
      el.innerHTML = `<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
        <div><div class="eyebrow">Área do professor · ${db.modo === "local" ? "modo local" : "base de dados da escola"}</div><h1 class="mb-0">Acompanhamento e avaliação</h1></div>
        <div style="min-width:240px"><label class="form-label small mb-1" for="sel-turma">Turma</label><select class="form-select" id="sel-turma">${turmas.map((t) => `<option value="${t.id}" ${t.id === turmaId ? "selected" : ""}>${esc(t.nome)} · ${esc(t.ano_letivo || "")} · código ${esc(t.codigo)}</option>`).join("")}</select></div></div>
      <ul class="nav nav-tabs flex-wrap">${[["painel", "Painel da turma"], ["correcao", "Correção"], ["avaliacao", "Avaliação por UC"], ["atividades", "Atividades e prazos"], ["turmas", "Turmas e alunos"], ["perguntas", "Perguntas"], ["dados", db.modo === "local" ? "Importar / cópia" : "Cópia de segurança"]].map(([k, t]) => `<li class="nav-item"><button class="nav-link ${aba === k ? "active" : ""}" data-aba="${k}">${t}</button></li>`).join("")}</ul>
      <div class="painel painel-p" style="border-top:0;border-radius:0 0 10px 10px" id="aba"></div>`;
      $("#sel-turma", el).onchange = (e) => {
        turmaId = e.target.value;
        sessionStorageSet("prof-turma", turmaId);
        render();
      };
      $$("[data-aba]", el).forEach((b) => b.onclick = () => {
        aba = b.dataset.aba;
        sessionStorageSet("prof-aba", aba);
        render();
      });
      const box = $("#aba", el);
      try {
        await ABAS[aba](box);
      } catch (e) {
        console.error(e);
        box.innerHTML = `<div class="vazio">Erro: ${esc(e.message)}</div>`;
      }
    }
    async function dadosTurma() {
      const alunos = turmaId ? await db.alunos(turmaId) : [];
      const ids = new Set(alunos.map((a) => a.id));
      const [tent, subs, notas] = await Promise.all([db.tentativas(), db.submissoes(), db.notas()]);
      return { alunos, tent: tent.filter((t) => ids.has(t.aluno_id)), subs: subs.filter((s) => ids.has(s.aluno_id)), notas: notas.filter((n) => ids.has(n.aluno_id)) };
    }
    const melhor = (tent, aluno, ativ) => {
      const l = tent.filter((t) => t.aluno_id === aluno && t.atividade === ativ);
      return l.length ? Math.max(...l.map((t) => nota20(t.pontuacao, t.maximo))) : null;
    };
    async function classificacao(D2, pesos) {
      return D2.alunos.map((a) => {
        const linha = { aluno: a };
        UCS.forEach((uc) => {
          const testes = ATIV.filter((x) => x.uc === uc && x.tipo === "teste").map((x) => melhor(D2.tent, a.id, x.id)).filter((x) => x !== null);
          const quizzes = ATIV.filter((x) => x.uc === uc && x.tipo === "quiz").map((x) => melhor(D2.tent, a.id, x.id)).filter((x) => x !== null);
          const conh = testes.length ? testes.reduce((s, x) => s + x, 0) / testes.length : quizzes.length ? quizzes.reduce((s, x) => s + x, 0) / quizzes.length : null;
          const subsV = D2.subs.filter((s) => s.aluno_id === a.id && s.uc === uc && s.estado === "validada" && s.nota != null).map((s) => +s.nota);
          const sims = ATIV.filter((x) => x.uc === uc && x.tipo === "simulacao").map((x) => melhor(D2.tent, a.id, x.id)).filter((x) => x !== null);
          const capL = [...subsV, ...sims.length ? [sims.reduce((s, x) => s + x, 0) / sims.length] : []];
          const cap = capL.length ? capL.reduce((s, x) => s + x, 0) / capL.length : null;
          const n = D2.notas.find((n2) => n2.aluno_id === a.id && n2.uc === uc);
          const ati = n?.atitudes != null && n.atitudes !== "" ? +n.atitudes : null;
          const partes = [[conh, pesos.conhecimentos], [cap, pesos.capacidades], [ati, pesos.atitudes]].filter(([v2]) => v2 !== null);
          const pt = partes.reduce((s, [, w]) => s + w, 0);
          linha[uc] = { conh, cap, ati, obs: n?.obs || "", final: pt ? partes.reduce((s, [v2, w]) => s + v2 * w, 0) / pt : null, completo: partes.length === 3 };
        });
        return linha;
      });
    }
    const ABAS = {
      // ---------------------------------------------------------- PAINEL
      async painel(box) {
        if (!turmaId) {
          box.innerHTML = `<div class="vazio">Crie primeiro uma turma no separador «Turmas e alunos».</div>`;
          return;
        }
        const D2 = await dadosTurma();
        if (!D2.alunos.length) {
          box.innerHTML = `<div class="vazio">Ainda não há alunos nesta turma. Dê-lhes o código <b class="mono">${esc(turmas.find((t) => t.id === turmaId)?.codigo)}</b> para se registarem${db.modo === "local" ? ", ou importe os pacotes de trabalho no separador «Importar»" : ""}.</div>`;
          return;
        }
        const prog = await Promise.all(D2.alunos.map((a) => db.progresso(a.id).catch(() => [])));
        const cols = [...ATIV.filter((a) => a.tipo === "teste"), ...ATIV.filter((a) => a.tipo === "quiz"), ...ATIV.filter((a) => a.tipo === "simulacao"), ...ATIV.filter((a) => ["bancada", "guiada"].includes(a.tipo))];
        const cab = cols.map((c) => `<th title="${esc(c.nome)}"><span class="chip" style="--c:var(--${c.uc === "UC01988" ? "uc1" : c.uc === "UC01992" ? "uc2" : "uc3"})">${esc(c.id.replace(/^quiz-|^sim-|^lab-|^g-/, ""))}</span></th>`).join("");
        const linhas = D2.alunos.map((a, k) => `<tr><td><b>${esc(a.nome)}</b><div class="small txt-muted">n.º ${esc(a.numero || "—")} · ${prog[k].length}/${conteudos_default.modulos.length} secções</div></td>${cols.map((c) => {
          if (["bancada", "guiada"].includes(c.tipo)) {
            const s = D2.subs.filter((x) => x.aluno_id === a.id && x.atividade === c.id).sort((x, y) => (y.atualizado || "").localeCompare(x.atualizado || ""))[0];
            return `<td>${s ? s.estado === "validada" && s.nota != null ? celula(+s.nota) : `<span class="cel ${s.estado === "submetida" ? "cel-m" : "cel-0"}" title="${s.estado}">${{ rascunho: "R", submetida: "S", a_corrigir: "C", validada: "V" }[s.estado]}</span>` : celula(null)}</td>`;
          }
          return `<td>${celula(melhor(D2.tent, a.id, c.id))}</td>`;
        }).join("")}</tr>`).join("");
        const stats = {};
        D2.tent.forEach((t) => (t.respostas || []).forEach?.((r) => {
          if (!r.id || r.pendente) return;
          const s = stats[r.id] || (stats[r.id] = { n: 0, e: 0, ativ: t.atividade });
          s.n++;
          if (!r.certo) s.e++;
        }));
        const piores = Object.entries(stats).filter(([, s]) => s.n >= 1).sort((a, b) => b[1].e / b[1].n - a[1].e / a[1].n).slice(0, 24);
        box.innerHTML = `<div class="d-flex flex-wrap gap-3 mb-2 small"><span>${celula(8)} &lt; 9,5</span><span>${celula(12)} 9,5–13,9</span><span>${celula(17)} ≥ 14</span><span><span class="cel cel-m">S</span> submetida · <span class="cel cel-0">R</span> rascunho · <span class="cel cel-0">C</span> a corrigir</span></div>
        <div class="table-responsive" style="max-height:60vh"><table class="table table-sm matriz align-middle"><thead><tr><th>Aluno</th>${cab}</tr></thead><tbody>${linhas}</tbody></table></div>
        <h2 class="h4 mt-4">Perguntas com mais erros</h2><p class="small txt-muted">Percentagem de respostas erradas por pergunta (todas as tentativas da turma). Ajuda a identificar conceções erradas.</p>
        ${piores.length ? `<div class="d-flex flex-wrap gap-2">${piores.map(([id, s]) => {
          const p = s.e / s.n;
          return `<div class="painel p-2 text-center" style="min-width:110px"><div class="calor" style="background:color-mix(in srgb, var(--bad) ${Math.round(p * 100)}%, var(--ok))">${Math.round(p * 100)}%</div><div class="small mono mt-1">${esc(id)}</div><div class="small txt-muted">${s.e}/${s.n} · ${esc(s.ativ.replace("quiz-", ""))}</div></div>`;
        }).join("")}</div>` : `<div class="vazio">Ainda sem respostas.</div>`}`;
      },
      // ---------------------------------------------------------- CORREÇÃO
      async correcao(box) {
        const D2 = await dadosTurma();
        const fila = D2.subs.filter((s) => s.estado === "submetida").sort((a, b) => (a.atualizado || "").localeCompare(b.atualizado || ""));
        const abertas = D2.tent.filter((t) => (t.respostas || []).some?.((r) => r.pendente));
        const nomeA = (id) => D2.alunos.find((a) => a.id === id)?.nome || "—";
        box.innerHTML = `<h2 class="h4">Fichas submetidas (${fila.length})</h2>
        ${fila.length ? `<div class="table-responsive"><table class="table table-sm align-middle tabela"><thead><tr><th>Aluno</th><th>Atividade</th><th>Submetida</th><th></th></tr></thead><tbody>${fila.map((s) => `<tr><td>${esc(nomeA(s.aluno_id))}</td><td>${esc(nomeAtiv(s.atividade))}</td><td class="small">${dataPt(s.atualizado)}</td><td><button class="btn btn-sm btn-primary" data-sub="${s.id}">Avaliar</button></td></tr>`).join("")}</tbody></table></div>` : `<div class="vazio">Não há fichas à espera de avaliação.</div>`}
        <h2 class="h4 mt-4">Respostas abertas por corrigir (${abertas.length})</h2>
        ${abertas.length ? abertas.map((t) => `<div class="painel painel-p mb-2"><div class="d-flex justify-content-between flex-wrap gap-2"><b>${esc(nomeA(t.aluno_id))}</b><span class="small txt-muted">${esc(nomeAtiv(t.atividade))} · ${dataPt(t.fim)}</span></div>
          ${t.respostas.map((r, i) => r.pendente ? `<div class="mt-2"><div class="small">${r.enunciado || "Resposta aberta"}</div><blockquote class="border-start ps-3 my-2">${esc(r.resposta || "(sem resposta)")}</blockquote>
          <div class="input-group input-group-sm" style="max-width:260px"><span class="input-group-text">Pontos</span><input class="form-control" type="number" min="0" max="${r.max}" step="0.5" id="ab-${t.id}-${i}" aria-label="Pontos"><span class="input-group-text">/ ${r.max}</span><button class="btn btn-primary" data-ab="${t.id}" data-i="${i}">Guardar</button></div></div>` : "").join("")}</div>`).join("") : `<div class="vazio">Sem respostas abertas pendentes.</div>`}`;
        $$("[data-sub]", box).forEach((b) => b.onclick = () => avaliar(D2.subs.find((s) => s.id === b.dataset.sub), nomeA));
        $$("[data-ab]", box).forEach((b) => b.onclick = async () => {
          const t = abertas.find((x) => x.id === b.dataset.ab), i = +b.dataset.i, v2 = +$(`#ab-${t.id}-${i}`, box).value;
          if (!(v2 >= 0 && v2 <= t.respostas[i].max)) return aviso("Indique os pontos entre 0 e " + t.respostas[i].max + ".", "erro");
          const resp = t.respostas.map((r, k) => k === i ? { ...r, pontos: v2, pendente: false, certo: v2 >= r.max / 2 } : r);
          await db.atualizarTentativa(t.id, { respostas: resp, pontuacao: resp.reduce((a, r) => a + r.pontos, 0) });
          aviso("Correção guardada.");
          render();
        });
      },
      // ---------------------------------------------------------- AVALIAÇÃO
      async avaliacao(box) {
        const D2 = await dadosTurma(), pesos = await db.pesos();
        const uc = sessionStorageGet("prof-uc") || "UC01988";
        const cl = await classificacao(D2, pesos);
        box.innerHTML = `<div class="d-flex flex-wrap gap-3 align-items-end mb-3">
          <div><label class="form-label small mb-1" for="sel-uc">Unidade de competência</label><select class="form-select" id="sel-uc">${UCS.map((u) => `<option ${u === uc ? "selected" : ""}>${u}</option>`).join("")}</select></div>
          <div class="d-flex gap-2 align-items-end">${[["conhecimentos", "Conhecimentos"], ["capacidades", "Capacidades"], ["atitudes", "Atitudes"]].map(([k, t]) => `<div><label class="form-label small mb-1" for="w-${k}">${t} (%)</label><input class="form-control form-control-sm" style="width:6rem" type="number" min="0" max="100" id="w-${k}" value="${pesos[k]}"></div>`).join("")}<button class="btn btn-sm btn-outline-primary" id="btn-pesos">Guardar pesos</button></div>
          <button class="btn btn-sm btn-outline-secondary ms-auto" id="btn-csv">${icon("download", 16)} Exportar CSV</button></div>
        <p class="small txt-muted">Conhecimentos = média dos testes da UC (ou dos quizzes, se não houver teste). Capacidades = média das fichas validadas e dos simuladores. Atitudes = registo do professor (0–20). Notas na escala 0–20.</p>
        ${D2.alunos.length ? `<div class="table-responsive"><table class="table table-sm align-middle tabela"><thead><tr><th>Aluno</th><th>N.º</th><th>Conhec.</th><th>Capac.</th><th>Atitudes</th><th>Final</th><th>Observações</th></tr></thead><tbody>
        ${cl.map((l) => {
          const x = l[uc];
          return `<tr><td>${esc(l.aluno.nome)}</td><td class="mono">${esc(l.aluno.numero || "")}</td><td>${celula(x.conh)}</td><td>${celula(x.cap)}</td>
          <td><input class="form-control form-control-sm" style="width:5.5rem" type="number" min="0" max="20" step="0.5" data-ati="${l.aluno.id}" value="${x.ati ?? ""}" aria-label="Atitudes"></td>
          <td><b class="mono">${x.final === null ? "—" : fmt(x.final, 1)}</b>${x.completo ? "" : ` <span class="small txt-muted" title="Faltam componentes">(parcial)</span>`}</td>
          <td><input class="form-control form-control-sm" data-obs="${l.aluno.id}" value="${esc(x.obs)}" aria-label="Observações" placeholder="visível para o aluno"></td></tr>`;
        }).join("")}</tbody></table></div>
          <button class="btn btn-primary" id="btn-ati">Guardar atitudes e observações</button>` : `<div class="vazio">Sem alunos nesta turma.</div>`}
        <div class="painel p-2 mt-3" style="height:260px"><canvas id="graf-uc" aria-label="Distribuição das classificações"></canvas></div>`;
        $("#sel-uc", box).onchange = (e) => {
          sessionStorageSet("prof-uc", e.target.value);
          ABAS.avaliacao(box);
        };
        $("#btn-pesos", box).onclick = async () => {
          const p = { conhecimentos: +$("#w-conhecimentos", box).value, capacidades: +$("#w-capacidades", box).value, atitudes: +$("#w-atitudes", box).value };
          if (p.conhecimentos + p.capacidades + p.atitudes !== 100) return aviso("Os pesos devem somar 100 %.", "erro");
          await db.guardarPesos(p);
          aviso("Pesos guardados.");
          ABAS.avaliacao(box);
        };
        $("#btn-ati", box)?.addEventListener("click", async () => {
          for (const a of D2.alunos) {
            const v2 = $(`[data-ati="${a.id}"]`, box).value;
            await db.guardarNota(a.id, uc, { atitudes: v2 === "" ? null : +v2, obs: $(`[data-obs="${a.id}"]`, box).value });
          }
          aviso("Guardado.");
          ABAS.avaliacao(box);
        });
        $("#btn-csv", box).onclick = () => {
          const t = turmas.find((x) => x.id === turmaId);
          guardarFicheiro(`classificacoes_${uc}_${(t?.nome || "turma").replace(/\W+/g, "_")}.csv`, csv([
            ["Turma", t?.nome || ""],
            ["UC", uc],
            ["Pesos", `C ${pesos.conhecimentos}% · Cap ${pesos.capacidades}% · At ${pesos.atitudes}%`],
            [],
            ["N.º", "Nome", "Conhecimentos", "Capacidades", "Atitudes", "Final (0-20)", "Observações"],
            ...cl.map((l) => {
              const x = l[uc];
              const f = (v2) => v2 === null ? "" : String(Math.round(v2 * 10) / 10).replace(".", ",");
              return [l.aluno.numero, l.aluno.nome, f(x.conh), f(x.cap), f(x.ati), f(x.final), x.obs];
            })
          ]), "text/csv");
        };
        if (typeof Chart !== "undefined" && D2.alunos.length) {
          const bins = [0, 0, 0, 0, 0];
          cl.forEach((l) => {
            const f = l[uc].final;
            if (f !== null) bins[Math.min(4, Math.floor(f / 4))]++;
          });
          new Chart($("#graf-uc", box), {
            type: "bar",
            data: { labels: ["0–3,9", "4–7,9", "8–11,9", "12–15,9", "16–20"], datasets: [{ label: "Alunos", data: bins, backgroundColor: cssVar("--accent") }] },
            options: {
              maintainAspectRatio: false,
              animation: false,
              plugins: { legend: { display: false }, title: { display: true, text: `Distribuição das classificações finais · ${uc}`, color: cssVar("--ink") } },
              scales: { x: { ticks: { color: cssVar("--ink") }, grid: { color: cssVar("--line") } }, y: { beginAtZero: true, ticks: { precision: 0, color: cssVar("--ink") }, grid: { color: cssVar("--line") } } }
            }
          });
        }
      },
      // ---------------------------------------------------------- ATIVIDADES
      async atividades(box) {
        if (!turmaId) {
          box.innerHTML = `<div class="vazio">Crie primeiro uma turma.</div>`;
          return;
        }
        const cfg = await db.cfgTurma(turmaId);
        box.innerHTML = `<div class="form-check form-switch mb-3"><input class="form-check-input" type="checkbox" id="sol" ${cfg.solucoes !== false ? "checked" : ""}><label class="form-check-label" for="sol">Mostrar as soluções dos testes logo após a entrega</label></div>
        <div class="table-responsive"><table class="table table-sm align-middle tabela"><thead><tr><th>Atividade</th><th>UC</th><th>Tipo</th><th>Aberta</th><th>Prazo</th></tr></thead><tbody>
        ${ATIV.map((a) => `<tr><td>${esc(a.nome)}</td><td class="small">${a.uc}</td><td class="small">${a.tipo}</td><td><div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" data-ab="${a.id}" ${cfg.fechadas?.includes(a.id) ? "" : "checked"} aria-label="Aberta"></div></td>
          <td><input class="form-control form-control-sm" type="datetime-local" data-pz="${a.id}" value="${cfg.prazos?.[a.id] ? cfg.prazos[a.id].slice(0, 16) : ""}" aria-label="Prazo"></td></tr>`).join("")}</tbody></table></div>
        <button class="btn btn-primary" id="btn-cfg">Guardar</button>`;
        $("#btn-cfg", box).onclick = async () => {
          const c = { solucoes: $("#sol", box).checked, fechadas: $$("[data-ab]", box).filter((x) => !x.checked).map((x) => x.dataset.ab), prazos: {} };
          $$("[data-pz]", box).forEach((x) => {
            if (x.value) c.prazos[x.dataset.pz] = new Date(x.value).toISOString();
          });
          await db.guardarCfgTurma(turmaId, c);
          aviso("Configuração da turma guardada.");
        };
      },
      // ---------------------------------------------------------- TURMAS
      async turmas(box) {
        const al = await db.alunos();
        box.innerHTML = `<form class="row g-2 align-items-end mb-3" id="f-turma"><div class="col-sm-5"><label class="form-label small" for="t-nome">Nova turma</label><input class="form-control" id="t-nome" placeholder="ex.: 10.º TEAC" required></div>
          <div class="col-sm-3"><label class="form-label small" for="t-ano">Ano letivo</label><input class="form-control" id="t-ano" value="${esc((window.LAB_CONFIG || {}).anoLetivo || "")}"></div><div class="col-sm-4"><button class="btn btn-primary w-100">Criar turma</button></div></form>
        <div class="table-responsive"><table class="table align-middle tabela"><thead><tr><th>Turma</th><th>Ano</th><th>Código de registo</th><th>Alunos</th></tr></thead><tbody>
        ${turmas.map((t) => `<tr><td>${esc(t.nome)}</td><td>${esc(t.ano_letivo || "")}</td><td><span class="mono fs-5">${esc(t.codigo)}</span> <button class="btn btn-sm btn-link" data-cp="${esc(t.codigo)}">copiar</button></td><td>${al.filter((a) => a.turma_id === t.id).length}</td></tr>`).join("")}</tbody></table></div>
        <h2 class="h5 mt-3">Alunos da turma selecionada</h2>${(() => {
          const l = al.filter((a) => a.turma_id === turmaId);
          return l.length ? `<ul>${l.map((a) => `<li>${esc(a.nome)} <span class="txt-muted">· n.º ${esc(a.numero || "—")}${a.email ? " · " + esc(a.email) : ""}</span></li>`).join("")}</ul>` : `<div class="vazio">Sem alunos.</div>`;
        })()}
        <p class="small txt-muted">Os alunos registam-se com o código da turma. ${db.modo === "supabase" ? "Para promover um professor: <code>update perfis set papel = 'professor' where email = '…';</code> no SQL Editor." : ""}</p>`;
        $("#f-turma", box).onsubmit = async (e) => {
          e.preventDefault();
          const t = await db.criarTurma($("#t-nome", box).value.trim(), $("#t-ano", box).value.trim());
          turmaId = t.id;
          sessionStorageSet("prof-turma", t.id);
          aviso(`Turma criada. Código: ${t.codigo}`);
          render();
        };
        $$("[data-cp]", box).forEach((b) => b.onclick = async () => {
          try {
            await navigator.clipboard.writeText(b.dataset.cp);
            aviso("Código copiado.");
          } catch {
            aviso("Código: " + b.dataset.cp, "info");
          }
        });
      },
      // ---------------------------------------------------------- PERGUNTAS
      async perguntas(box) {
        const lista = await db.perguntasExtra();
        box.innerHTML = `<p class="small txt-muted">As perguntas criadas aqui são acrescentadas aos testes da UC respetiva.</p>
        <form class="row g-2" id="f-perg"><div class="col-sm-3"><label class="form-label small" for="pg-uc">UC</label><select class="form-select" id="pg-uc">${UCS.map((u) => `<option>${u}</option>`).join("")}</select></div>
          <div class="col-sm-3"><label class="form-label small" for="pg-tipo">Tipo</label><select class="form-select" id="pg-tipo"><option value="mc">Escolha múltipla</option><option value="num">Numérica</option><option value="vf">Verdadeiro / falso</option></select></div>
          <div class="col-12"><label class="form-label small" for="pg-enun">Enunciado</label><textarea class="form-control" id="pg-enun" rows="2" required></textarea></div>
          <div class="col-12" id="pg-mc"><label class="form-label small">Opções (marque a certa)</label>${[0, 1, 2, 3].map((i) => `<div class="input-group input-group-sm mb-1"><span class="input-group-text"><input class="form-check-input mt-0" type="radio" name="pg-ok" value="${i}" ${i === 0 ? "checked" : ""} aria-label="Opção certa ${i + 1}"></span><input class="form-control" id="pg-o${i}" placeholder="Opção ${"ABCD"[i]}"></div>`).join("")}</div>
          <div class="col-12 row g-2" id="pg-num" hidden><div class="col-sm-4"><label class="form-label small" for="pg-resp">Resposta</label><input class="form-control" id="pg-resp" inputmode="decimal"></div><div class="col-sm-4"><label class="form-label small" for="pg-unid">Unidade</label><input class="form-control" id="pg-unid"></div><div class="col-sm-4"><label class="form-label small" for="pg-tol">Tolerância (%)</label><input class="form-control" id="pg-tol" value="2"></div></div>
          <div class="col-12" id="pg-vf" hidden><select class="form-select" id="pg-vfv" aria-label="Resposta"><option value="true">Verdadeiro</option><option value="false">Falso</option></select></div>
          <div class="col-12"><label class="form-label small" for="pg-exp">Explicação (mostrada depois de responder)</label><input class="form-control" id="pg-exp"></div>
          <div class="col-12"><button class="btn btn-primary">Guardar pergunta</button></div></form>
        <h2 class="h5 mt-4">Perguntas criadas (${lista.length})</h2>${lista.map((p) => `<div class="painel p-2 mb-2 d-flex gap-2 align-items-start"><span class="uc-pill uc-${p.uc}">${p.uc}</span><div class="me-auto small">${esc(p.enunciado)}</div><button class="btn btn-sm btn-outline-secondary" data-del="${p.id}" aria-label="Apagar">${icon("lixo", 16)}</button></div>`).join("") || `<div class="vazio">Ainda não criou perguntas.</div>`}`;
        const tipo = () => {
          const t = $("#pg-tipo", box).value;
          $("#pg-mc", box).hidden = t !== "mc";
          $("#pg-num", box).hidden = t !== "num";
          $("#pg-vf", box).hidden = t !== "vf";
        };
        $("#pg-tipo", box).onchange = tipo;
        $("#f-perg", box).onsubmit = async (e) => {
          e.preventDefault();
          const t = $("#pg-tipo", box).value;
          const p = { uc: $("#pg-uc", box).value, tipo: t, enunciado: esc($("#pg-enun", box).value.trim()), exp: esc($("#pg-exp", box).value.trim()) };
          if (t === "mc") {
            p.ops = [0, 1, 2, 3].map((i) => esc($("#pg-o" + i, box).value.trim())).filter(Boolean);
            p.ok = +box.querySelector("[name=pg-ok]:checked").value;
            if (p.ops.length < 2 || p.ok >= p.ops.length) return aviso("Escreva pelo menos duas opções e marque a certa.", "erro");
          }
          if (t === "num") {
            p.resp = parseFloat($("#pg-resp", box).value.replace(",", "."));
            p.unid = esc($("#pg-unid", box).value);
            p.tol = (parseFloat($("#pg-tol", box).value.replace(",", ".")) || 2) / 100;
            if (!isFinite(p.resp)) return aviso("Indique a resposta numérica.", "erro");
          }
          if (t === "vf") p.ok = $("#pg-vfv", box).value === "true";
          await db.guardarPergunta(p);
          aviso("Pergunta guardada.");
          ABAS.perguntas(box);
        };
        $$("[data-del]", box).forEach((b) => b.onclick = async () => {
          await db.apagarPergunta(b.dataset.del);
          ABAS.perguntas(box);
        });
      },
      // ---------------------------------------------------------- DADOS
      async dados(box) {
        box.innerHTML = `${db.modo === "local" ? `<h2 class="h5">Importar trabalhos dos alunos</h2><p class="small txt-muted">Os alunos exportam o seu trabalho no painel («Exportar o meu trabalho») e entregam o ficheiro .json (por exemplo, no Teams). Selecione aqui um ou vários ficheiros.</p>
        <input class="form-control mb-3" type="file" id="imp" accept=".json,application/json" multiple><div id="imp-res"></div>` : `<p>No modo de base de dados os trabalhos ficam guardados automaticamente.</p>`}
        <h2 class="h5 mt-3">Cópia de segurança</h2><p class="small txt-muted">Exporta todos os dados (turmas, alunos, tentativas, fichas e notas) em JSON.</p><button class="btn btn-outline-primary" id="bk">${icon("download", 16)} Exportar cópia</button>`;
        $("#imp", box)?.addEventListener("change", async (e) => {
          const out = [];
          for (const f of e.target.files) {
            try {
              out.push("✔ " + esc(await db.importarPacote(JSON.parse(await lerFicheiroTexto(f)))));
            } catch (er) {
              out.push("✘ " + esc(f.name) + ": " + esc(er.message));
            }
          }
          $("#imp-res", box).innerHTML = `<div class="painel p-2">${out.join("<br>")}</div>`;
          aviso("Importação concluída.");
        });
        $("#bk", box).onclick = async () => guardarFicheiro(`lab-e3-copia-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, JSON.stringify(await db.backup()), "application/json");
      }
    };
    function avaliar(s, nomeA) {
      const b = BANCADA.find((x) => "lab-" + x.id === s.atividade), g = GUIADAS.find((x) => x.id === s.atividade), d = s.dados || {};
      const tab = Object.entries(d.tab || {}).map(([k, v2]) => `<span class="badge text-bg-light border me-1 mb-1 mono">${esc(k)}: ${esc(v2)}</span>`).join("");
      const fich = (s.ficheiros || []).map((f) => f.dataUrl || f.url ? `<a href="${f.dataUrl || f.url}" target="_blank" rel="noopener"><img src="${f.dataUrl || f.url}" alt="Anexo" style="width:180px;border-radius:6px;border:1px solid var(--line)"></a>` : `<span class="small">📎 ${esc(f.nome)}${f.caminho ? "" : " (só o nome — modo local)"}</span>`).join(" ");
      const rub = s.rubrica || {};
      const { el: m } = janela({
        titulo: `${esc(nomeA(s.aluno_id))} · ${esc(nomeAtiv(s.atividade))}`,
        grande: true,
        corpo: `
      ${d.seg ? `<p class="small">Segurança: ${d.seg.filter(Boolean).length}/${d.seg.length} pontos confirmados.</p>` : ""}
      ${d.prev && Object.keys(d.prev).length ? `<p><b>Previsões:</b> ${Object.entries(d.prev).map(([k, v2]) => `${esc(k)} = ${esc(v2)}`).join(" · ")}</p>` : ""}
      <div><b>Registo de medições</b>${b ? `<div id="rb-tab" class="mt-2">${tabelaHTML(b, d.tab)}</div>` : g ? `<table class="table table-sm mt-2"><thead><tr><th>Grandeza</th><th>Calculado</th><th>Simulado</th><th>Referência</th></tr></thead><tbody>${g.grandezas.map(([n, u, r], i) => `<tr><td>${n} (${u})</td><td class="mono">${esc(d.tab?.["c" + i] ?? "—")}</td><td class="mono">${esc(d.tab?.["s" + i] ?? "—")}</td><td class="mono">${fmt(r, 4)}</td></tr>`).join("")}</tbody></table>` : `<p>${tab || "—"}</p>`}</div>
      ${d.link ? `<p><b>Tinkercad:</b> <a href="${esc(d.link)}" target="_blank" rel="noopener">${esc(d.link)}</a></p>` : ""}
      ${(d.resp || []).map((r, i) => `<p><b>${b?.perguntas?.[i] || "Pergunta " + (i + 1)}</b><br>${esc(r) || "—"}</p>`).join("")}
      ${d.concl || d.refl ? `<p><b>${d.concl ? "Conclusão" : "Reflexão"}:</b><br>${esc(d.concl || d.refl)}</p>` : ""}
      <div class="d-flex flex-wrap gap-2 mb-3">${fich || "<span class='small txt-muted'>Sem anexos.</span>"}</div>
      <h3 class="h5">Rubrica</h3><div class="table-responsive"><table class="table table-sm align-middle"><thead><tr><th>Critério</th>${NIVEIS.map((n, i) => `<th class="text-center">${n}<div class="small txt-muted">${i}</div></th>`).join("")}</tr></thead><tbody>
      ${RUBRICA.map((c) => `<tr><td>${c.nome}</td>${NIVEIS.map((_, i) => `<td class="text-center"><input class="form-check-input" type="radio" name="rb-${c.id}" value="${i}" ${(rub[c.id] ?? -1) == i ? "checked" : ""} aria-label="${c.nome}: ${NIVEIS[i]}"></td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <div class="d-flex gap-3 align-items-center mb-2"><span>Nota (0–20):</span><input class="form-control mono" style="width:6rem" id="rb-nota" value="${s.nota ?? ""}" inputmode="decimal" aria-label="Nota"><span class="small txt-muted">calculada pela rubrica; pode ajustar</span></div>
      <label class="form-label" for="rb-fb">Feedback para o aluno</label><textarea class="form-control" rows="3" id="rb-fb">${esc(s.feedback || "")}</textarea>`,
        botoes: [{ texto: "Pedir correção", classe: "btn-outline-secondary", acao: (m2, md) => guardar(m2, md, "a_corrigir") }, { texto: icon("ok", 16) + " Validar", classe: "btn-primary", acao: (m2, md) => guardar(m2, md, "validada") }]
      });
      const rt = m.querySelector("#rb-tab");
      if (rt) {
        Object.entries(d.tab || {}).forEach(([k, v2]) => {
          const e = rt.querySelector(`[data-k="${k}"]`);
          if (e) e.value = v2;
        });
        rt.querySelectorAll("input,select").forEach((x) => x.disabled = true);
        rt.querySelector("canvas")?.closest(".painel")?.remove();
        calcular(b, m, null);
      }
      m.addEventListener("change", (e) => {
        if (!e.target.name?.startsWith("rb-")) return;
        const v2 = RUBRICA.map((c) => m.querySelector(`[name=rb-${c.id}]:checked`)?.value).filter((x) => x !== void 0).map(Number);
        if (v2.length === RUBRICA.length) m.querySelector("#rb-nota").value = String(Math.round(v2.reduce((a, x) => a + x, 0) / (RUBRICA.length * 3) * 200) / 10).replace(".", ",");
      });
      async function guardar(m2, md, estado) {
        const rubrica = {};
        RUBRICA.forEach((c) => {
          const x = m2.querySelector(`[name=rb-${c.id}]:checked`);
          if (x) rubrica[c.id] = +x.value;
        });
        const nota = parseFloat(m2.querySelector("#rb-nota").value.replace(",", "."));
        if (estado === "validada" && !(nota >= 0 && nota <= 20)) return aviso("Indique uma nota entre 0 e 20 (ou preencha a rubrica).", "erro");
        await db.avaliarSubmissao(s.id, { estado, rubrica, nota: estado === "validada" && isFinite(nota) ? nota : null, feedback: m2.querySelector("#rb-fb").value });
        md.hide();
        aviso(estado === "validada" ? "Ficha validada." : "Pedido de correção enviado.");
        render();
      }
    }
    await render();
    return () => {
    };
  }
  function sessionStorageGet(k) {
    try {
      return sessionStorage.getItem(k);
    } catch {
      return null;
    }
  }
  function sessionStorageSet(k, v2) {
    try {
      sessionStorage.setItem(k, v2);
    } catch {
    }
  }

  // assets/js/app.js
  var CFG2 = window.LAB_CONFIG || {};
  var S = { db: null, user: null, cfg: null, limpar: null };
  var app = document.getElementById("app");
  var MODS = conteudos_default.modulos;
  var UCS2 = [
    ["A", "UC01988", "Medir", "Analisar o funcionamento de circuitos elétricos e eletrónicos"],
    ["B", "UC01992", "Calcular e montar", "Implementar circuitos com componentes eletrónicos passivos"],
    ["C", "UC03116", "Desenhar e simular", "Executar desenho esquemático e simulação de circuitos"]
  ];
  var ctx = S;
  function aplicarTema(forcar) {
    const root = document.documentElement;
    let t = forcar || root.getAttribute("data-theme");
    if (!t) {
      try {
        t = localStorage.getItem("lab-tema");
      } catch {
      }
    }
    if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    root.setAttribute("data-bs-theme", t);
    if (forcar) {
      root.setAttribute("data-theme", t);
      try {
        localStorage.setItem("lab-tema", t);
      } catch {
      }
    }
    const b = $("#btn-tema");
    if (b) b.innerHTML = icon(t === "dark" ? "sol" : "lua", 20);
  }
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => aplicarTema());
  new MutationObserver(() => {
    const t = document.documentElement.getAttribute("data-theme");
    if (t && t !== document.documentElement.getAttribute("data-bs-theme")) aplicarTema();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  function barra() {
    const u = S.user;
    $("#nav-utilizador").innerHTML = u ? `<div class="dropdown"><button class="btn btn-outline-secondary dropdown-toggle d-flex align-items-center gap-2" data-bs-toggle="dropdown" aria-expanded="false">${icon(u.papel === "professor" ? "prof" : "user", 18)}<span class="text-truncate" style="max-width:12rem">${esc(u.nome.split(" ")[0])}</span></button>
        <ul class="dropdown-menu dropdown-menu-end">
          ${u.papel === "professor" ? `<li><a class="dropdown-item" href="#professor">Área do professor</a></li>` : `<li><a class="dropdown-item" href="#painel">O meu painel</a></li>`}
          <li><hr class="dropdown-divider"></li><li><button class="dropdown-item" id="btn-sair">Sair</button></li></ul></div>` : `<a class="btn btn-primary" href="#entrar">Entrar / Registar</a>`;
    $("#btn-sair")?.addEventListener("click", async () => {
      await S.db.sair();
      S.user = null;
      S.cfg = null;
      barra();
      location.hash = "#inicio";
      aviso("Sessão terminada.");
    });
  }
  function marcarNav(rota2) {
    const grupo = { mod: "aprender", exercicios: "aprender", quiz: "quizzes", sim: "simular", guiada: "simular", lab: "bancada", equip: "equipamentos" }[rota2] || rota2;
    $$(".topo .nav-link").forEach((a) => a.classList.toggle("ativo", a.getAttribute("href") === "#" + grupo));
  }
  var ROTAS = {};
  function rota(nome, fn) {
    ROTAS[nome] = fn;
  }
  async function navegar() {
    if (S.limpar) {
      try {
        S.limpar();
      } catch {
      }
      S.limpar = null;
    }
    const h = decodeURIComponent(location.hash.slice(1)) || "inicio";
    const [base, ...resto] = h.split("-");
    const arg = resto.join("-");
    marcarNav(base);
    const fn = ROTAS[h] || ROTAS[base] || ROTAS.inicio;
    try {
      await fn(arg);
    } catch (e) {
      console.error(e);
      app.innerHTML = `<div class="wrap py-5"><div class="vazio"><h2>Ocorreu um erro</h2><p>${esc(e.message)}</p><a class="btn btn-primary" href="#inicio">Voltar ao início</a></div></div>`;
    }
    window.scrollTo({ top: 0 });
    const col = $("#nav-menu");
    if (col?.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(col).hide();
  }
  window.addEventListener("hashchange", navegar);
  var pagina = (html) => {
    app.innerHTML = `<div class="wrap py-4">${html}</div>`;
    return app.firstElementChild;
  };
  var pill2 = (uc) => `<span class="uc-pill uc-${uc}">${uc}</span>`;
  var chip = (m) => `<span class="chip" style="--c:${m.cor}">${m.id}</span>`;
  function fechada(id) {
    const c = S.cfg;
    if (!c || S.user?.papel !== "aluno") return null;
    if (c.fechadas?.includes(id)) return "Esta atividade está fechada pelo professor.";
    const p = c.prazos?.[id];
    if (p && new Date(p) < /* @__PURE__ */ new Date()) return "O prazo desta atividade terminou em " + dataPt(p) + ".";
    return null;
  }
  async function carregarCfgTurma() {
    S.cfg = S.user?.turma_id ? await S.db.cfgTurma(S.user.turma_id).catch(() => null) : null;
  }
  rota("inicio", async () => {
    let continuar = "";
    if (S.user?.papel === "aluno") {
      const pr = await S.db.progresso();
      const feitas = new Set(pr.map((p) => p.secao));
      const prox = MODS.find((m) => !feitas.has(m.id));
      if (prox) continuar = `<a class="btn btn-primary btn-lg" href="#mod-${prox.id}">Continuar: ${prox.id} · ${prox.titulo}</a>`;
    }
    pagina(`
    <section class="hero">
      <div class="eyebrow">${esc(CFG2.laboratorio || "Laboratório de Eletrónica")} · ${esc(CFG2.escola || "")}</div>
      <h1 class="mt-1">Eletricidade e Eletrónica: aprender, simular e medir</h1>
      <p class="lead mt-2">Os conteúdos das UC01988, UC01992 e UC03116, quizzes e testes online, simuladores, atividades no Tinkercad e no Multisim e as fichas das atividades de bancada da Sala E3. O professor acompanha o trabalho de cada aluno.</p>
      <div class="d-flex gap-2 flex-wrap mt-3">${continuar || (S.user ? `<a class="btn btn-primary btn-lg" href="#aprender">Começar a estudar</a>` : `<a class="btn btn-primary btn-lg" href="#entrar">Registar-me</a><a class="btn btn-outline-secondary btn-lg" href="#aprender">Ver os conteúdos</a>`)}</div>
    </section>
    <section class="mt-3"><div class="percurso">${UCS2.map(([p, uc, verbo, nome]) => {
      const n = MODS.filter((m) => m.parte === p).length;
      return `<div class="passo uc-${uc}" style="--c:var(--c)"><div class="verbo">${verbo}</div><div>${pill2(uc)}</div><div class="fw-bold">${nome}</div>
        <div class="small txt-muted">${n} secções · ${QUIZZES.filter((q) => q.uc === uc).length} quizzes/testes · ${SIMULADORES.filter((s) => s.uc === uc).length} simuladores · ${BANCADA.filter((b) => b.uc === uc).length + GUIADAS.filter((g) => g.uc === uc).length} atividades</div>
        <a class="mt-auto" href="#aprender">Abrir as secções ${p} ${icon("seta", 16)}</a></div>`;
    }).join("")}</div></section>
    <section class="mt-4"><h2 class="h3 mb-3">Atalhos</h2><div class="atalhos">
      <a class="atalho" href="#quizzes">${icon("quiz", 30)}<div><b>Quizzes e testes</b><span>Formativos com correção imediata e testes com tempo.</span></div></a>
      <a class="atalho" href="#simular">${icon("sim", 30)}<div><b>Simular</b><span>9 simuladores e atividades guiadas no Tinkercad e no Multisim.</span></div></a>
      <a class="atalho" href="#bancada">${icon("bancada", 30)}<div><b>Bancada</b><span>Fichas com segurança, previsões, medições e erros.</span></div></a>
      <a class="atalho" href="#equipamentos">${icon("osc", 30)}<div><b>Equipamentos</b><span>Os 7 aparelhos da Sala E3: para que servem e como se usam.</span></div></a>
    </div></section>
    ${S.db.modo === "local" ? `<section class="mt-4"><div class="caixa caixa-comp"><div class="caixa-rot">Modo local</div><p class="mb-0">Os registos ficam guardados neste browser. Para entregar o trabalho ao professor, use «Exportar o meu trabalho» no painel. A escola pode ligar uma base de dados (Supabase) para que tudo fique centralizado — ver o guia de instalação.</p></div></section>` : ""}`);
  });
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
      <form id="f-prof" class="d-grid gap-2" novalidate>${sb ? `<input class="form-control" id="p-email" type="email" placeholder="Email" aria-label="Email" autocomplete="username"><input class="form-control" id="p-pass" type="password" placeholder="Palavra-passe" aria-label="Palavra-passe" autocomplete="current-password">` : `<label class="form-label" for="p-pin">Código de acesso do professor</label><input class="form-control mono" id="p-pin" type="password" autocomplete="off"><div class="form-text">Código de acesso fornecido ao professor (modo local).</div>`}
        <button class="btn btn-outline-primary">Entrar como professor</button></form></div></div></div>`);
    const ok = async (u) => {
      S.user = u;
      await carregarCfgTurma();
      barra();
      aviso("Bem-vindo(a), " + esc(u.nome.split(" ")[0]) + ".");
      location.hash = u.papel === "professor" ? "#professor" : "#painel";
    };
    $("#f-reg").addEventListener("submit", async (e) => {
      e.preventDefault();
      const v2 = (id) => $("#" + id).value.trim();
      if (!v2("r-nome") || !v2("r-num") || !v2("r-cod")) return aviso("Preencha o nome, o número e o código da turma.", "erro");
      if (v2("r-pass").length < 8) return aviso("A palavra-passe deve ter pelo menos 8 caracteres.", "erro");
      if (!$("#r-ok").checked) return aviso("Para criar a conta tem de aceitar a informação sobre privacidade.", "erro");
      try {
        ok(await S.db.registar({ nome: v2("r-nome"), numero: v2("r-num"), codigo: v2("r-cod"), email: v2("r-email"), pass: $("#r-pass").value }));
      } catch (er) {
        aviso(er.message, "erro");
      }
    });
    $("#f-ent").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        ok(await S.db.entrar({ numero: $("#e-id").value, pass: $("#e-pass").value }));
      } catch (er) {
        aviso(er.message, "erro");
      }
    });
    $("#f-prof").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        ok(sb ? await S.db.entrarProfessor({ email: $("#p-email").value, pass: $("#p-pass").value }) : await S.db.entrarProfessor({ pin: $("#p-pin").value }));
      } catch (er) {
        aviso(er.message, "erro");
      }
    });
  });
  rota("painel", async () => {
    if (!S.user) {
      location.hash = "#entrar";
      return;
    }
    if (S.user.papel === "professor") {
      location.hash = "#professor";
      return;
    }
    const [pr, tent, subs, notas] = await Promise.all([S.db.progresso(), S.db.tentativas({ alunoId: S.user.id }), S.db.submissoes({ alunoId: S.user.id }), S.db.notas().catch(() => [])]);
    const feitas = new Set(pr.map((p) => p.secao));
    const turma = (await S.db.turmas().catch(() => [])).find((t) => t.id === S.user.turma_id);
    const blocoUC = UCS2.map(([p, uc, verbo]) => {
      const ms = MODS.filter((m) => m.parte === p), n = ms.filter((m) => feitas.has(m.id)).length;
      const tq = tent.filter((t) => t.uc === uc), tqq = tq.filter((t) => t.tipo !== "simulacao"), media = tqq.length ? tqq.reduce((a, t) => a + nota20(t.pontuacao, t.maximo), 0) / tqq.length : null;
      const sb = subs.filter((s) => s.uc === uc), val = sb.filter((s) => s.estado === "validada").length;
      const sims = new Set(tq.filter((t) => t.tipo === "simulacao").map((t) => t.atividade)).size;
      return `<div class="col-md-4"><div class="painel painel-p h-100 uc-${uc}" style="border-top:5px solid var(--c)">
      <div class="d-flex justify-content-between align-items-center">${pill2(uc)}<span class="disp fs-4" style="color:var(--c)">${verbo}</span></div>
      <div class="mt-2 small">Secções estudadas: <b>${n}/${ms.length}</b></div><div class="barra mt-1" style="--c:var(--c)"><span style="width:${pct(n, ms.length)}%"></span></div>
      <div class="mt-2 small">Média de quizzes e testes: <b>${media === null ? "—" : fmt(media, 1) + " /20"}</b> (${tq.filter((t) => t.tipo !== "simulacao").length} tentativas)</div>
      <div class="small">Simuladores concluídos: <b>${sims}</b> · Atividades validadas: <b>${val}/${sb.length}</b></div></div></div>`;
    }).join("");
    const est2 = (s) => `<span class="estado estado-${s}">${{ rascunho: "rascunho", submetida: "submetida", validada: "validada", a_corrigir: "a corrigir" }[s] || s}</span>`;
    const nomeAtiv2 = (a) => {
      const id = a.replace(/^lab-|^quiz-|^sim-/, "");
      return BANCADA.find((b) => "lab-" + b.id === a)?.titulo || GUIADAS.find((g) => g.id === a)?.titulo || QUIZZES.find((q) => q.id === id)?.titulo || SIMULADORES.find((s) => s.id === id)?.nome || a;
    };
    pagina(`<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
      <div><div class="eyebrow">O meu painel</div><h1 class="mb-0">${esc(S.user.nome)}</h1><div class="txt-muted">N.º ${esc(S.user.numero || "—")} · ${esc(turma?.nome || "turma")}</div></div>
      <div class="d-flex gap-2 flex-wrap">${S.db.modo === "local" ? `<button class="btn btn-outline-primary" id="btn-exp">${icon("download", 18)} Exportar o meu trabalho</button>` : ""}</div></div>
    <div class="row g-3">${blocoUC}</div>
    <div class="row g-3 mt-1">
      <div class="col-lg-6"><div class="painel painel-p h-100"><h2 class="h4">Atividades (bancada e simulação guiada)</h2>
        ${subs.length ? `<div class="table-responsive"><table class="table table-sm align-middle tabela"><thead><tr><th>Atividade</th><th>Estado</th><th>Nota</th><th></th></tr></thead><tbody>
        ${subs.map((s) => `<tr><td>${esc(nomeAtiv2(s.atividade))}</td><td>${est2(s.estado)}</td><td class="mono">${s.nota != null ? fmt(s.nota, 1) : "—"}</td><td>${s.feedback ? `<button class="btn btn-sm btn-outline-secondary" data-fb="${s.id}">Feedback</button>` : ""} <a class="btn btn-sm btn-outline-primary" href="#${s.atividade.startsWith("g-") ? "guiada-" + s.atividade : s.atividade}">Abrir</a></td></tr>`).join("")}</tbody></table></div>` : `<div class="vazio">Ainda não tem atividades. Comece por uma <a href="#bancada">ficha de bancada</a> ou uma <a href="#simular">atividade guiada</a>.</div>`}</div></div>
      <div class="col-lg-6"><div class="painel painel-p h-100"><h2 class="h4">Últimos quizzes, testes e simuladores</h2>
        ${tent.length ? `<div class="table-responsive"><table class="table table-sm tabela"><thead><tr><th>Atividade</th><th>Data</th><th>Nota</th></tr></thead><tbody>
        ${[...tent].sort((a, b) => (b.fim || "").localeCompare(a.fim || "")).slice(0, 12).map((t) => `<tr><td>${esc(nomeAtiv2(t.atividade))}</td><td class="small">${dataPt(t.fim)}</td><td class="mono">${fmt(nota20(t.pontuacao, t.maximo), 1)}${t.respostas?.some?.((r) => r.pendente) ? " *" : ""}</td></tr>`).join("")}</tbody></table></div><div class="small txt-muted">* inclui resposta aberta por corrigir.</div>` : `<div class="vazio">Ainda sem resultados. Experimente o <a href="#quiz-QA">mini-quiz da Parte A</a>.</div>`}</div></div></div>
    ${notas.filter((n) => n.aluno_id === S.user.id && n.obs).map((n) => `<div class="caixa caixa-chave mt-3"><div class="caixa-rot">Observação do professor · ${n.uc}</div><p>${esc(n.obs)}</p></div>`).join("")}`);
    $("#btn-exp")?.addEventListener("click", async () => {
      const p = await S.db.pacoteAluno();
      guardarFicheiro(`trabalho_${S.user.numero || "aluno"}_${S.user.nome.split(" ")[0]}.json`, JSON.stringify(p), "application/json");
    });
    $$("[data-fb]").forEach((b) => b.onclick = () => {
      const s = subs.find((x) => x.id === b.dataset.fb);
      janela({ titulo: "Feedback do professor", corpo: `<p>${esc(s.feedback)}</p><p class="small txt-muted">Validado por ${esc(s.validado_por || "—")} em ${dataPt(s.validado_em)}</p>` });
    });
  });
  rota("aprender", async () => {
    const feitas = S.user?.papel === "aluno" ? new Set((await S.db.progresso()).map((p) => p.secao)) : /* @__PURE__ */ new Set();
    pagina(`<div class="eyebrow">Aprender</div><h1>Conteúdos por unidade de competência</h1>
    <p class="txt-muted" style="max-width:70ch">Cada secção tem objetivos, uma pergunta de arranque, a teoria com figuras, exemplos e exercícios com a resolução escondida, e um modo de projeção para a aula.</p>
    ${UCS2.map(([p, uc, , nome]) => `<section class="mt-4"><div class="d-flex align-items-center gap-2 flex-wrap mb-2">${pill2(uc)}<h2 class="h3 mb-0">${nome}</h2>
      <a class="ms-auto small" href="#exercicios-${uc}">Banco de exercícios ${uc} ${icon("seta", 14)}</a></div>
      <div class="mods">${MODS.filter((m) => m.parte === p).map((m) => `<a class="mod-card" style="--c:${m.cor}" href="#mod-${m.id}">${chip(m)}<div><div class="tit">${m.titulo}</div><div class="sub">${m.blocos.length} diapositivos · ${m.blocos.filter((b) => b.tipo === "ex").length} exercícios</div></div>${feitas.has(m.id) ? `<span class="feito" title="Estudada">${icon("ok", 20)}</span>` : ""}</a>`).join("")}</div></section>`).join("")}`);
  });
  function htmlBloco(b, i, m) {
    const figs = b.tipo === "ex" ? [b.fig_q].filter(Boolean) : b.figs || [];
    const fig = figs.map((f) => `<div class="fig-wrap mb-2"><img class="fig" loading="lazy" src="img/fig/${f}.webp" alt="Figura: ${esc(b.titulo.replace(/<[^>]+>/g, ""))}"><span class="lupa">Clique para ampliar</span></div>`).join("");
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
    const m = MODS.find((x) => x.id === k);
    if (!m) {
      location.hash = "#aprender";
      return;
    }
    const i0 = MODS.indexOf(m), ant = MODS[i0 - 1], seg = MODS[i0 + 1];
    const sims = SIMULADORES.filter((s) => s.secao === m.id), labs = BANCADA.filter((b) => b.secao === m.id), gds = GUIADAS.filter((g) => g.secao === m.id);
    const qz = QUIZZES.filter((q) => q.uc === m.uc && q.modo === "formativo").slice(0, 3);
    const el = pagina(`<div class="mod-cab mb-3" style="--c:${m.cor}">
      <div class="d-flex flex-wrap gap-3 align-items-center"><div class="k">${m.id}</div>
        <div class="me-auto"><div class="d-flex gap-2 align-items-center">${pill2(m.uc)}<span class="small txt-muted">Origem: ${m.orig || ""}</span></div><h1 class="mb-0">${m.titulo}</h1></div>
        <button class="btn btn-outline-secondary" id="btn-proj">${icon("projetar", 18)} Modo projeção</button></div>
      ${m.realiz ? `<div class="small mt-2"><b>Na UC, serve a realização:</b> ${m.realiz}</div>` : ""}</div>
    <div class="layout-mod"><nav class="toc painel p-2" aria-label="Nesta secção"><div class="eyebrow px-2 pt-1">Nesta secção</div>
        <a href="#mod-${m.id}" data-ir="obj">Objetivos e arranque</a>${m.blocos.map((b, i) => `<a href="#mod-${m.id}" data-ir="b${i}">${b.tipo === "ex" ? "✎ " : ""}${b.titulo.replace(/<[^>]+>/g, "")}</a>`).join("")}
        <a href="#mod-${m.id}" data-ir="praticar">Praticar</a></nav>
      <div class="d-grid gap-3">
        <div class="row g-3" id="obj"><div class="col-md-6"><div class="caixa caixa-obj h-100 m-0"><div class="caixa-rot">Objetivos — no fim, sabes…</div><ul class="mb-0">${m.obj.map((o) => `<li>${o}</li>`).join("")}</ul></div></div>
          <div class="col-md-6"><div class="arranque h-100"><div class="eyebrow">Pergunta de arranque</div><div class="q">${(m.arranque || "").replace(/<p><span class="txt-muted">.*$/s, "").replace(/<\/?p>/g, "")}</div>
          <button class="btn btn-sm btn-outline-secondary mt-2" id="btn-pista">Ver pista</button><div id="pista" class="mt-2" hidden>${(m.arranque || "").match(/<span class="txt-muted">(.*?)<\/span>/s)?.[1] || ""}</div></div></div></div>
        ${m.blocos.map((b, i) => htmlBloco(b, i, m)).join("")}
        <section class="bloco" id="praticar"><h3>Praticar e aplicar</h3><div class="row g-3">
          <div class="col-md-4"><div class="eyebrow mb-1">Quizzes</div>${qz.map((q) => `<a class="d-block" href="#quiz-${q.id}">${q.titulo}</a>`).join("")}</div>
          <div class="col-md-4"><div class="eyebrow mb-1">Simular</div>${sims.map((s) => `<a class="d-block" href="#sim-${s.id}">${s.id} · ${s.nome}</a>`).join("") || ""}${gds.map((g) => `<a class="d-block" href="#guiada-${g.id}">${g.ferramenta}: ${g.titulo}</a>`).join("") || (sims.length ? "" : `<span class="txt-muted">—</span>`)}</div>
          <div class="col-md-4"><div class="eyebrow mb-1">Bancada (Sala E3)</div>${labs.map((l) => `<a class="d-block" href="#lab-${l.id}">Atividade ${l.id.replace("-", ".")} · ${l.titulo}</a>`).join("") || `<span class="txt-muted">—</span>`}</div></div>
          ${S.user?.papel === "aluno" ? `<button class="btn btn-primary mt-3" id="btn-estudada">${icon("ok", 18)} Marcar a secção como estudada</button>` : ""}</section>
        <div class="d-flex justify-content-between gap-2 flex-wrap">${ant ? `<a class="btn btn-outline-secondary" href="#mod-${ant.id}">${icon("voltar", 16)} ${ant.id} · ${ant.titulo}</a>` : "<span></span>"}${seg ? `<a class="btn btn-outline-secondary" href="#mod-${seg.id}">${seg.id} · ${seg.titulo} ${icon("seta", 16)}</a>` : ""}</div>
      </div></div>`);
    el.addEventListener("click", (e) => {
      const a = e.target.closest("[data-ir]");
      if (a) {
        e.preventDefault();
        document.getElementById(a.dataset.ir)?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      const r = e.target.closest("[data-resol]");
      if (r) {
        const box = $("#r" + r.dataset.resol);
        box.hidden = !box.hidden;
        r.textContent = box.hidden ? "Já tentei — mostrar a resolução" : "Esconder a resolução";
      }
    });
    $("#btn-pista").onclick = () => {
      $("#pista").hidden = false;
    };
    $("#btn-estudada")?.addEventListener("click", async () => {
      await S.db.marcarProgresso(m.id);
      aviso(`Secção ${m.id} marcada como estudada.`);
    });
    $("#btn-proj").onclick = () => projecao(m);
  });
  function projecao(m) {
    const slides = [
      `<div class="text-center py-4"><div class="eyebrow">${m.uc}</div><div class="disp" style="font-size:5em;color:${m.cor};line-height:1">${m.id}</div><h2 style="font-size:2em">${m.titulo}</h2>
      <div class="caixa caixa-obj text-start mx-auto mt-4" style="max-width:900px"><div class="caixa-rot">Objetivos — no fim, sabes…</div><ul>${m.obj.map((o) => `<li>${o}</li>`).join("")}</ul></div></div>`,
      `<div class="arranque mx-auto" style="max-width:1000px;margin-top:8vh"><div class="eyebrow">Pergunta de arranque</div><div class="q" style="font-size:1.6em">${m.arranque || ""}</div></div>`
    ];
    m.blocos.forEach((b, i2) => {
      if (b.tipo === "ex") {
        slides.push(htmlBloco({ ...b, resol: "" }, "p" + i2, m).replace(/<div class="mt-2"><label[\s\S]*?<\/button><\/div>/, "").replace(/<div class="resol[\s\S]*?<\/div><\/div><\/div>/, ""));
        slides.push(`<article class="bloco"><div class="d-flex gap-2 align-items-center mb-2"><span class="badge-tipo b-solucao">Resolução</span><h3 class="mb-0">${b.titulo}</h3></div><div class="bloco-corpo ${b.fig ? "" : "sem-fig"}"><div class="texto">${b.resol}</div>${b.fig ? `<div><img class="fig" src="img/fig/${b.fig}.webp" alt=""></div>` : ""}</div></article>`);
      } else slides.push(htmlBloco(b, "p" + i2, m));
    });
    let i = 0;
    const ov = document.createElement("div");
    ov.className = "projecao";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-label", "Modo projeção");
    ov.innerHTML = `<div class="proj-corpo" style="--c:${m.cor}"></div><div class="proj-barra"><span class="small txt-muted">${m.id} · ${m.titulo} — setas ← → para navegar, Esc para sair</span>
    <div class="d-flex gap-2 align-items-center"><button class="btn btn-outline-secondary" data-p="-1" aria-label="Anterior">${icon("voltar", 18)}</button><span class="mono" id="proj-n"></span><button class="btn btn-outline-secondary" data-p="1" aria-label="Seguinte">${icon("seta", 18)}</button><button class="btn btn-primary" data-p="x">Sair</button></div></div>`;
    document.body.appendChild(ov);
    const mostrar = () => {
      ov.querySelector(".proj-corpo").innerHTML = slides[i];
      ov.querySelector("#proj-n").textContent = `${i + 1}/${slides.length}`;
    };
    const tecla = (e) => {
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        i = Math.min(slides.length - 1, i + 1);
        mostrar();
        e.preventDefault();
      }
      if (e.key === "ArrowLeft" || e.key === "PageUp") {
        i = Math.max(0, i - 1);
        mostrar();
      }
      if (e.key === "Escape") sair();
    };
    const sair = () => {
      document.removeEventListener("keydown", tecla);
      ov.remove();
      try {
        document.fullscreenElement && document.exitFullscreen();
      } catch {
      }
    };
    ov.addEventListener("click", (e) => {
      const b = e.target.closest("[data-p]");
      if (!b) return;
      if (b.dataset.p === "x") return sair();
      i = Math.max(0, Math.min(slides.length - 1, i + +b.dataset.p));
      mostrar();
    });
    document.addEventListener("keydown", tecla);
    mostrar();
    ov.requestFullscreen?.().catch(() => {
    });
  }
  rota("exercicios", async (uc) => {
    const lista = banco_default.exercicios[uc];
    if (!lista) {
      location.hash = "#aprender";
      return;
    }
    const el = pagina(`<div class="eyebrow">${pill2(uc)} Banco de exercícios do manual</div><h1>${UCNOME[uc]}</h1>
    <p class="txt-muted">Nível: ● iniciação · ●● intermédio · ●●● avançado. Tente primeiro; depois veja a solução.</p>
    <div class="d-grid gap-2">${lista.map((x, i) => `<div class="painel painel-p"><div class="d-flex gap-2 align-items-center flex-wrap"><span class="chip" style="--c:var(--accent)">${x.id}</span><span class="small" title="Nível">${"●".repeat(x.nivel)}</span><span class="small txt-muted ms-auto">Fonte: ${esc(x.fonte)}</span></div>
      <p class="mt-2 mb-2">${x.enun}</p><button class="btn btn-sm btn-outline-primary" data-s="${i}">Ver solução</button><div class="caixa caixa-res mt-2" id="s${i}" hidden><div class="caixa-rot">Solução</div><p>${x.sol}</p></div></div>`).join("")}</div>`);
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-s]");
      if (b) {
        const s = $("#s" + b.dataset.s);
        s.hidden = !s.hidden;
      }
    });
  });
  rota("quizzes", async () => {
    const tent = S.user?.papel === "aluno" ? await S.db.tentativas({ alunoId: S.user.id }) : [];
    const melhor = (id) => {
      const t = tent.filter((x) => x.atividade === "quiz-" + id);
      return t.length ? Math.max(...t.map((x) => nota20(x.pontuacao, x.maximo))) : null;
    };
    pagina(`<div class="eyebrow">Quizzes e testes</div><h1>Verificar o que sabe</h1>
    <p class="txt-muted" style="max-width:70ch">Os quizzes formativos podem repetir-se e mostram logo a explicação. Os testes têm tempo limite e uma só tentativa. As perguntas de cálculo usam valores diferentes em cada tentativa; escreva os números com vírgula decimal.</p>
    ${UCS2.map(([, uc, , nome]) => `<section class="mt-4"><div class="d-flex gap-2 align-items-center mb-2">${pill2(uc)}<h2 class="h4 mb-0">${nome}</h2></div><div class="row g-2">
      ${QUIZZES.filter((q) => q.uc === uc).map((q) => {
      const b = melhor(q.id), f = fechada("quiz-" + q.id);
      return `<div class="col-md-6 col-lg-4"><div class="painel painel-p h-100 d-flex flex-column gap-1">
        <div class="d-flex justify-content-between gap-2"><span class="badge-tipo ${q.modo === "teste" ? "b-exercicio" : "b-exemplo"}">${q.modo === "teste" ? "Teste · " + q.tempo + " min" : "Formativo"}</span>${b !== null ? `<span class="mono small">melhor: ${fmt(b, 1)}/20</span>` : ""}</div>
        <div class="fw-bold mt-1">${q.titulo}</div><div class="small txt-muted">${q.desc}</div>
        <div class="mt-auto pt-2">${f ? `<span class="small" style="color:var(--bad)">${f}</span>` : `<a class="btn btn-sm btn-primary" href="#quiz-${q.id}">${q.modo === "teste" ? "Iniciar teste" : "Começar"}</a>`}</div></div></div>`;
    }).join("")}</div></section>`).join("")}`);
  });
  rota("quiz", async (id) => {
    const q = QUIZZES.find((x) => x.id === id);
    if (!q) {
      location.hash = "#quizzes";
      return;
    }
    const f = fechada("quiz-" + id);
    if (f) {
      pagina(`<div class="vazio"><h2>${q.titulo}</h2><p>${f}</p><a href="#quizzes">Voltar</a></div>`);
      return;
    }
    if (q.modo === "teste") {
      if (!S.user) {
        pagina(`<div class="vazio"><h2>${q.titulo}</h2><p>Para fazer um teste tem de entrar na sua conta.</p><a class="btn btn-primary" href="#entrar">Entrar</a></div>`);
        return;
      }
      if (S.user.papel === "aluno" && (await S.db.tentativas({ alunoId: S.user.id, atividade: "quiz-" + id })).length) {
        pagina(`<div class="vazio"><h2>${q.titulo}</h2><p>Já entregou este teste. O resultado está no seu <a href="#painel">painel</a>.</p></div>`);
        return;
      }
      const box2 = pagina(`<div class="painel painel-p mx-auto" style="max-width:640px"><div class="eyebrow">${q.uc}</div><h1>${q.titulo}</h1><p>${q.desc}</p>
      <ul><li>O relógio começa quando carregar em «Começar».</li><li>Só pode entregar uma vez.</li><li>Tenha papel, calculadora e o formulário.</li></ul>
      <button class="btn btn-primary btn-lg" id="btn-ini">Começar o teste</button></div>`);
      $("#btn-ini").onclick = async () => {
        const extra = (await S.db.perguntasExtra().catch(() => [])).filter((p) => p.uc === q.uc).map((p, i) => ({ ...p, id: "PX-" + (p.id || i) }));
        S.limpar = await executarQuiz(box2, q, { db: S.db, user: S.user, cfg: S.cfg, extra });
      };
      return;
    }
    const box = pagina("");
    S.limpar = await executarQuiz(box, q, { db: S.db, user: S.user, cfg: S.cfg });
  });
  rota("simular", async () => {
    const tent = S.user?.papel === "aluno" ? await S.db.tentativas({ alunoId: S.user.id }) : [];
    const subs = S.user?.papel === "aluno" ? await S.db.submissoes({ alunoId: S.user.id }) : [];
    pagina(`<div class="eyebrow">Simular</div><h1>Simulação virtual</h1>
    <p class="txt-muted" style="max-width:70ch">Simule antes de montar. Os simuladores deste site funcionam no browser; as atividades guiadas usam o Tinkercad Circuits (navegador) e o NI Multisim instalado nos PC da Sala E3.</p>
    <h2 class="h4 mt-4">Simuladores do site</h2><div class="row g-2">${SIMULADORES.map((s) => {
      const n = tent.filter((t) => t.atividade === "sim-" + s.id);
      const b = n.length ? Math.max(...n.map((t) => nota20(t.pontuacao, t.maximo))) : null;
      return `<div class="col-md-6 col-lg-4"><a class="mod-card h-100 uc-${s.uc}" style="--c:var(--c)" href="#sim-${s.id}"><span class="chip" style="--c:var(--c)">${s.id}</span><div><div class="tit">${s.nome}</div><div class="sub">${s.resumo}</div>${b !== null ? `<div class="small mono mt-1">melhor: ${fmt(b, 1)}/20</div>` : ""}</div></a></div>`;
    }).join("")}</div>
    <h2 class="h4 mt-4">Atividades guiadas — Tinkercad e Multisim</h2><div class="row g-2">${GUIADAS.map((g) => {
      const s = subs.find((x) => x.atividade === g.id);
      return `<div class="col-md-6"><a class="mod-card h-100 uc-${g.uc}" style="--c:var(--c)" href="#guiada-${g.id}"><span class="chip" style="--c:var(--c)">${g.ferramenta === "Tinkercad" ? "TK" : "MS"}</span><div><div class="tit">${g.ferramenta}: ${g.titulo}</div><div class="sub">${g.objetivo}</div>${s ? `<span class="estado estado-${s.estado} mt-1">${s.estado.replace("_", " ")}</span>` : ""}</div></a></div>`;
    }).join("")}</div>`);
  });
  rota("sim", async (id) => {
    const s = SIMULADORES.find((x) => x.id === id);
    if (!s) {
      location.hash = "#simular";
      return;
    }
    const m = MODS.find((x) => x.id === s.secao);
    const el = pagina(`<div class="d-flex flex-wrap gap-2 align-items-end justify-content-between mb-3"><div><div class="eyebrow">${pill2(s.uc)} Simulador ${s.id} · secção <a href="#mod-${s.secao}">${s.secao} ${m ? "— " + m.titulo : ""}</a></div><h1 class="mb-0">${s.nome}</h1></div><a class="btn btn-outline-secondary" href="#simular">${icon("voltar", 16)} Simuladores</a></div><div id="sim-box"></div>`);
    S.limpar = montarSimulador(s.id, $("#sim-box", el), {
      registar: async (r) => {
        if (!S.user) {
          aviso("Entre na sua conta para guardar o resultado.", "info");
          return false;
        }
        if (S.user.papel !== "aluno") {
          aviso("Resultado não guardado (sessão de professor).", "info");
          return false;
        }
        try {
          await S.db.registarTentativa({ atividade: "sim-" + s.id, tipo: "simulacao", uc: s.uc, secao: s.secao, ...r });
          aviso("Resultado guardado no seu painel.");
          return true;
        } catch (e) {
          aviso(e.message, "erro");
          return false;
        }
      }
    });
  });
  rota("guiada", async (id) => {
    const g = GUIADAS.find((x) => x.id === id);
    if (!g) {
      location.hash = "#simular";
      return;
    }
    const el = pagina("");
    await vistaGuiada(el, g, S, fechada);
  });
  rota("bancada", async () => {
    const subs = S.user?.papel === "aluno" ? await S.db.submissoes({ alunoId: S.user.id }) : [];
    pagina(`<div class="eyebrow">${esc(CFG2.laboratorio || "Sala E3")}</div><h1>Atividades de bancada</h1>
    <p class="txt-muted" style="max-width:70ch">Cada ficha começa pela lista de segurança. Depois: previsões e simulação, montagem, registo das medições (com cálculo automático dos erros), análise e entrega ao professor, que valida a atividade na bancada.</p>
    ${UCS2.slice(0, 2).map(([, uc, , nome]) => `<section class="mt-4"><div class="d-flex gap-2 align-items-center mb-2">${pill2(uc)}<h2 class="h4 mb-0">${nome}</h2></div><div class="row g-2">
      ${BANCADA.filter((b) => b.uc === uc).map((b) => {
      const s = subs.find((x) => x.atividade === "lab-" + b.id);
      return `<div class="col-md-6"><a class="mod-card h-100 uc-${uc}" style="--c:var(--c)" href="#lab-${b.id}"><span class="chip" style="--c:var(--c)">${b.id.replace("-", ".")}</span><div><div class="tit">${b.titulo}</div><div class="sub">${b.objetivo}</div>
        <div class="small mt-1">${b.equip.map((e) => esc(EQUIPAMENTOS.find((x) => x.id === e)?.nome.split(" ").slice(-1)[0] || e)).join(" · ")}</div>${s ? `<span class="estado estado-${s.estado} mt-1">${s.estado.replace("_", " ")}</span>` : ""}</div></a></div>`;
    }).join("")}</div></section>`).join("")}`);
  });
  rota("lab", async (id) => {
    const b = BANCADA.find((x) => x.id === id);
    if (!b) {
      location.hash = "#bancada";
      return;
    }
    const el = pagina("");
    await vistaLab(el, b, S, fechada);
  });
  rota("equipamentos", async () => {
    pagina(`<div class="eyebrow">${esc(CFG2.laboratorio || "Sala E3")}</div><h1>Equipamentos</h1>
    <p class="txt-muted" style="max-width:72ch">Características confirmadas em fichas do fabricante e de fornecedores (ligação «Fonte» em cada cartão). Antes de usar um aparelho, leia o seu manual.</p>
    <div class="equip-grid mt-3">${EQUIPAMENTOS.map((e) => `<article class="painel painel-p equip" id="eq-${e.id}">
      <div class="d-flex gap-3 align-items-center"><div class="ico">${icon(e.icon, 32)}</div><div><div class="eyebrow">${e.tipo}</div><h2 class="h5 mb-0">${e.nome}</h2></div></div>
      <ul class="small mb-0">${e.carac.map((c) => `<li>${c}</li>`).join("")}</ul>
      <div><b>Para que serve:</b> ${e.uso}</div>
      <details><summary class="fw-bold">Como usar</summary><ol class="small mt-2">${e.passos.map((p) => `<li>${p}</li>`).join("")}</ol></details>
      <div class="caixa caixa-seg my-0"><div class="caixa-rot">Cuidados</div><ul class="mb-0 small">${e.cuidados.map((c) => `<li>${c}</li>`).join("")}</ul></div>
      <div class="small">Usado nas atividades: ${e.ativ.map((a) => `<a href="#lab-${a}">${a.replace("-", ".")}</a>`).join(", ")}</div>
      <a class="small mt-auto" href="${e.fonte}" target="_blank" rel="noopener">Fonte das características ${icon("link", 14)}</a></article>`).join("")}</div>`);
  });
  rota("formulario", async () => {
    const tab = (rows, cab) => `<div class="table-responsive"><table class="table tabela align-middle"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td class="${i === 1 && cab.length === 2 ? "mono" : ""}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const el = pagina(`<div class="eyebrow">Consulta</div><h1>Formulário, errata e glossário</h1>
    <ul class="nav nav-tabs mt-3" role="tablist"><li class="nav-item"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#t-form" type="button">Formulário</button></li>
      <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#t-err" type="button">Errata</button></li><li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#t-glo" type="button">Glossário</button></li></ul>
    <div class="tab-content painel painel-p" style="border-top:0;border-radius:0 0 10px 10px">
      <div class="tab-pane fade show active" id="t-form"><div class="row g-3"><div class="col-lg-6 uc-UC01988" style="--c:var(--c)"><h2 class="h4">${pill2("UC01988")}</h2>${tab(FORMULARIO.UC01988, ["Tema", "Expressões"])}</div><div class="col-lg-6 uc-UC01992" style="--c:var(--c)"><h2 class="h4">${pill2("UC01992")}</h2>${tab(FORMULARIO.UC01992, ["Tema", "Expressões"])}</div></div></div>
      <div class="tab-pane fade" id="t-err"><p class="txt-muted">Correções feitas aos diapositivos originais das UFCD 6007 e 6008 — os conteúdos deste site já as incluem.</p>${tab(ERRATA, ["UFCD · diap.", "Original", "Correção"])}</div>
      <div class="tab-pane fade" id="t-glo"><input class="form-control mb-3" id="g-pesq" placeholder="Pesquisar no glossário…" aria-label="Pesquisar no glossário"><dl id="g-lista" class="row mb-0"></dl></div></div>`);
    const lista = (f = "") => {
      const n = f.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
      $("#g-lista").innerHTML = GLOSSARIO.filter(([t, d]) => (t + d).toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").includes(n)).map(([t, d]) => `<dt class="col-sm-4">${t}</dt><dd class="col-sm-8">${d}</dd>`).join("") || `<div class="vazio">Nenhum termo encontrado.</div>`;
    };
    lista();
    $("#g-pesq").oninput = (e) => lista(e.target.value);
  });
  rota("privacidade", async () => {
    pagina(`<div class="painel painel-p" style="max-width:820px"><div class="eyebrow">RGPD</div><h1>Privacidade e créditos</h1>
    <h2 class="h4 mt-3">Que dados guardamos</h2><p>Nome, número de aluno, turma e, se indicado, o email institucional; as respostas aos quizzes e testes, os resultados dos simuladores, as fichas de bancada (incluindo fotografias das montagens) e as classificações e observações do professor.</p>
    <h2 class="h4">Para quê</h2><p>Apenas para apoio à aprendizagem e avaliação nas UC01988, UC01992 e UC03116. O responsável pelo tratamento é o ${esc(CFG2.escola || "Agrupamento")}.</p>
    <h2 class="h4">Quem vê</h2><p>O aluno vê apenas os seus registos; o professor vê os registos das suas turmas. Nenhum aluno vê classificações de outros.</p>
    <h2 class="h4">Durante quanto tempo</h2><p>Até ao fim do ano letivo seguinte; depois são apagados. Pode pedir ao professor o acesso, a correção ou o apagamento dos seus dados.</p>
    <h2 class="h4">Fotografias</h2><p>As fotografias de montagens não devem mostrar rostos.</p>
    <p class="small txt-muted">Modo atual: <b>${S.db.modo === "local" ? "local — os dados ficam só neste browser" : "base de dados da escola (Supabase, região UE)"}</b>.</p>
    <h2 class="h4 mt-4">Créditos</h2><p>Conteúdos: apresentações das UFCD 6007 e 6008 e Manual de Exploração e Aplicação — autoria dos originais: Fernando Coelho. Licença <a href="https://creativecommons.org/licenses/by-nc/4.0/deed.pt" target="_blank" rel="noopener">CC BY-NC 4.0</a>.</p>
    <p class="small">Bibliotecas: Bootstrap 5.3.3, p5.js 1.9.4, Chart.js 4.4.1, supabase-js 2.45.4. Tipos de letra: Source Sans 3, Barlow Semi Condensed, JetBrains Mono (Google Fonts).</p></div>`);
  });
  rota("professor", async (arg) => {
    if (S.user?.papel !== "professor") {
      pagina(`<div class="vazio"><h2>Área do professor</h2><p>Entre com a conta de professor.</p><a class="btn btn-primary" href="#entrar">Entrar</a></div>`);
      return;
    }
    const el = pagina("");
    S.limpar = await vistaProfessor(el, S, arg);
  });
  var DOCS = [
    ["documentos/Eletricidade_Eletronica_Teoria_por_UC.pdf", "Manual-apresentação: teoria por UC", "216 diapositivos para projetar, organizados por UC01988, UC01992 e UC03116, com exercícios resolvidos, mini-quizzes, formulário e errata.", "PDF"],
    ["documentos/Manual_Circuitos_UC01988_UC01992_UC03116.pdf", "Manual de exploração e aplicação (professor)", "Enquadramento das UC, atividades práticas, guias de Tinkercad e Multisim, banco de exercícios, quizzes e provas-modelo.", "PDF"],
    ["documentos/Prompt_manual_apresentacao.md", "Prompt do manual-apresentação", "Instruções usadas para criar o manual-apresentação.", "Texto"],
    ["documentos/Prompt_revisao_manual.md", "Prompt de revisão do manual", "Instruções para rever e aprofundar o manual do professor.", "Texto"],
    ["documentos/Prompt_website_laboratorio_virtual.md", "Prompt deste website", "Especificação usada para criar o Laboratório Virtual E3.", "Texto"]
  ];
  rota("documentos", async () => {
    pagina(`<div class="eyebrow">Recursos</div><h1>Documentos</h1><p class="txt-muted" style="max-width:70ch">Abrem num separador novo. Os PDF podem ser projetados ou descarregados.</p>
    <div class="d-grid gap-2 mt-3">${DOCS.map(([h, t, dsc, tp]) => `<a class="atalho" href="${h}" target="_blank" rel="noopener">${icon(tp === "PDF" ? "livro" : "formula", 30)}<div><b>${t}</b><span>${dsc}</span></div><span class="ms-auto badge-tipo b-exemplo">${tp}</span></a>`).join("")}</div>`);
  });
  document.addEventListener("click", (e) => {
    const im = e.target.closest("img.fig");
    if (!im || e.target.closest(".lightbox")) return;
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-label", "Figura ampliada");
    lb.innerHTML = `<div class="lb-barra"><span class="small">${esc(im.alt || "")} — clique na imagem para aproximar; Esc para fechar</span><button class="btn btn-light" type="button">Fechar</button></div><div class="lb-img"><img src="${im.src}" alt="${esc(im.alt || "")}"></div>`;
    const fechar = () => {
      document.removeEventListener("keydown", tecla);
      lb.remove();
    };
    const tecla = (k) => {
      if (k.key === "Escape") fechar();
    };
    lb.querySelector("button").onclick = fechar;
    lb.querySelector(".lb-img").onclick = (k) => {
      if (k.target.tagName === "IMG") k.target.classList.toggle("zoom");
      else fechar();
    };
    document.addEventListener("keydown", tecla);
    document.body.appendChild(lb);
    lb.querySelector("button").focus();
  });
  (async function() {
    aplicarTema();
    $("#btn-tema").onclick = () => aplicarTema(document.documentElement.getAttribute("data-bs-theme") === "dark" ? "light" : "dark");
    try {
      S.db = await criarDB();
      S.user = S.db.user;
      await carregarCfgTurma();
    } catch (e) {
      console.error(e);
    }
    $("#modo-dados").textContent = S.db.modo === "local" ? "Modo local (dados neste browser)" : "Base de dados da escola";
    barra();
    navegar();
  })();
})();
