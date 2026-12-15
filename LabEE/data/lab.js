// Equipamentos da Sala E3 (CTE), fichas de bancada, atividades guiadas (Tinkercad / Multisim) e catálogo de simuladores.
// Fonte das atividades: Manual de Exploração e Aplicação (2.ª ed.), secções 3.9, 3.14, 4.15, 4.23 e 5.10.

export const EQUIPAMENTOS = [
  {
    id: "gds2102e", nome: "Osciloscópio digital GW Instek GDS-2102E", tipo: "Osciloscópio", icon: "osc",
    carac: ["2 canais", "100 MHz de largura de banda", "1 GSa/s em tempo real", "memória de 10 Mpts", "interfaces USB e LAN"],
    uso: "Caracterizar sinais (V<sub>pp</sub>, T, f), observar a carga e descarga de um RC com onda quadrada e comparar formas de onda.",
    ativ: ["1-2", "2-4"],
    passos: ["Ligar a ponta de prova ao CH1 e confirmar a atenuação (×1 ou ×10) no menu do canal.",
             "Ligar a pinça de massa à massa do circuito — nunca a outro ponto.",
             "Ajustar V/div e s/div até ver 2 a 3 ciclos a ocupar a maior parte do ecrã.",
             "Estabilizar a imagem com o nível de trigger; usar as medições automáticas para confirmar a contagem de divisões."],
    cuidados: ["A massa da ponta está ligada à terra de proteção: ligá-la a um ponto com tensão provoca um curto-circuito.",
               "Não medir diretamente a tensão da rede."],
    fonte: "https://www.transcat.com/gw-instek-gds-2102e-100mhz-1gs-s-2-channel-10mpts-with-usb-lan-vpo-digital-oscilloscope"
  },
  {
    id: "afg2225", nome: "Gerador de funções GW Instek AFG-2225", tipo: "Gerador de sinais", icon: "gen",
    carac: ["gerador de funções / arbitrário", "2 canais", "até 25 MHz", "sinais sinusoidal, quadrado, rampa, pulso, ruído e arbitrário"],
    uso: "Gerar sinais para o osciloscópio (Atividade 1.2) e a onda quadrada que carrega e descarrega o condensador (Atividade 2.4).",
    ativ: ["1-2", "2-4"],
    passos: ["Escolher a forma de onda e a frequência.", "Definir a amplitude (atenção: V<sub>pp</sub>) e o offset.",
             "Ativar a saída (Output ON) só depois de ligar o circuito."],
    cuidados: ["Confirme a amplitude no osciloscópio: se o gerador estiver configurado para uma carga de 50 Ω e a carga real for alta, a amplitude medida pode ser diferente da indicada."],
    fonte: "https://gwinstek.com/en-GB/products/detail/AFG-2225"
  },
  {
    id: "spd3606", nome: "Fonte de alimentação GW Instek SPD-3606", tipo: "Fonte de alimentação CC", icon: "fonte",
    carac: ["3 saídas: CH1 e CH2 de 0–30 V / 0–6 A", "CH3 de 0,1–5 V / 3 A", "modos série (até 60 V) e paralelo", "potência total de 375 W"],
    uso: "Alimentar os circuitos CC. Os dois canais independentes permitem montar a rede com duas fontes (Kirchhoff, sobreposição).",
    ativ: ["1-1", "2-2", "2-3", "2-4", "2-5"],
    passos: ["Com a saída <b>OFF</b>, definir a tensão e o <b>limite de corrente</b> (p. ex. 100 mA).", "Ligar o circuito respeitando a polaridade.",
             "Ligar a saída (Output ON) e confirmar a tensão com o multímetro.", "No fim, desligar a saída antes de mexer no circuito."],
    cuidados: ["Se o canal passar de CV para CC (limitação de corrente), há curto-circuito ou erro de dimensionamento: desligar a saída.",
               "Nunca ligar a saída a uma breadboard sem ter conferido o esquema."],
    fonte: "https://www.datatec.eu/de/en/gw-instek-spd-3606"
  },
  {
    id: "fluke179", nome: "Multímetro digital Fluke 179 True-RMS", tipo: "Multímetro portátil", icon: "mult",
    carac: ["True-RMS", "tensão, corrente, resistência, continuidade, capacidade, frequência", "portátil"],
    uso: "Amperímetro (em série) ou voltímetro (em paralelo) nas atividades; medição de V<sub>ef</sub> de sinais na Atividade 1.2.",
    ativ: ["1-1", "1-2", "1-3", "2-2", "2-3"],
    passos: ["Escolher a função antes de ligar as pontas.", "Tensão: pontas em paralelo, bornes V e COM.",
             "Corrente: abrir o circuito e ligar em série, borne A (ou mA) e COM.", "Resistência: circuito sem tensão."],
    cuidados: ["Depois de medir corrente, voltar a ponta vermelha ao borne V.", "Um amperímetro em paralelo provoca um curto-circuito e funde o fusível."],
    fonte: "https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-179"
  },
  {
    id: "ht62", nome: "Multímetro digital HT Instruments HT-62 (P/N HR000002)", tipo: "Multímetro portátil", icon: "mult",
    carac: ["True-RMS", "6000 contagens", "CAT IV", "gráfico de barras"],
    uso: "Segundo instrumento: medir U e I em simultâneo (Atividade 1.1) e comparar instrumentos (Atividade 1.3).",
    ativ: ["1-1", "1-3", "2-2", "2-3"],
    passos: ["Selecionar a grandeza no comutador.", "Ligar as pontas aos bornes corretos.", "Ler o valor e a unidade; registar com o número de algarismos indicado."],
    cuidados: ["Respeitar a categoria de medição e os limites de cada borne."],
    fonte: "https://www.datatec.eu/de/en/ht-1010320"
  },
  {
    id: "fluke8808a", nome: "Multímetro de bancada Fluke 8808A + FlukeView Forms Basic + cabo RS-232 RS43", tipo: "Multímetro de bancada", icon: "bancada",
    carac: ["5½ dígitos", "multímetro de bancada", "registo no PC com FlukeView Forms (FVF-SC5) através do cabo RS-232 (RS43)"],
    uso: "<b>Instrumento de referência</b> na análise de erros (Atividade 1.3) e registo automático de séries de medições, exportadas em CSV para este site.",
    ativ: ["1-3", "2-4"],
    passos: ["Ligar o cabo RS43 entre o 8808A e o PC.", "No FlukeView Forms, iniciar a aquisição e escolher o intervalo de amostragem.",
             "Exportar a tabela para CSV.", "Na ficha de bancada, usar «Importar CSV» para preencher as medições."],
    cuidados: ["Deixar o aparelho aquecer alguns minutos antes de medições de precisão."],
    fonte: "https://www.fluke.com/en-us/product/precision-measurement/bench-instruments/fluke-8808a"
  },
  {
    id: "mt5110", nome: "Capacímetro digital Pro'sKit MT-5110", tipo: "Capacímetro", icon: "cap",
    carac: ["3½ dígitos (1999 contagens)", "várias escalas de capacidade (pF a mF)"],
    uso: "Medir a capacidade real de condensadores e comparar com a marcação e a tolerância (Atividades 2.1 e 2.4).",
    ativ: ["2-1", "2-4"],
    passos: ["<b>Descarregar</b> o condensador antes de o medir.", "Escolher a escala imediatamente acima do valor esperado.",
             "Nos eletrolíticos, respeitar a polaridade.", "Fazer o zero nas escalas mais baixas (capacidade das pontas)."],
    cuidados: ["Nunca medir um condensador montado num circuito com tensão."],
    fonte: "https://abra-electronics.com/test-equipment-tools/test-instruments/lcr-emf-esr-ohm-insulation-meters/mt-5110-3-1-2-digit-capacitance-meter-1999-counts.html"
  }
];

export const SEGURANCA = [
  "Bancada arrumada: sem mochilas, casacos, comida ou bebida.",
  "Fonte de alimentação com a saída <b>OFF</b> e o <b>limite de corrente</b> definido antes de ligar o circuito.",
  "Esquema conferido (pelo grupo) antes de energizar.",
  "Multímetro na função e na escala adequadas; pontas nos bornes corretos.",
  "Nunca medir resistências com o circuito alimentado.",
  "Pinça de massa do osciloscópio ligada <b>apenas</b> à massa do circuito.",
  "Condensadores descarregados antes de manusear ou medir; eletrolíticos com a polaridade correta.",
  "Breadboard só para muito baixa tensão: nunca ligar a rede (230 V)."
];

// tipos de tabela: ohm | comparacao | repeticoes | componentes | rc
export const BANCADA = [
  {
    id: "1-1", uc: "UC01988", secao: "A6", titulo: "Lei de Ohm experimental",
    objetivo: "Medir tensões e correntes e relacioná-las através da lei de Ohm.",
    equip: ["spd3606", "fluke179", "ht62"],
    material: "Resistências de 470 Ω e 1 kΩ (0,25 W), breadboard, fios.",
    passos: ["Montar o circuito com R = 1 kΩ, amperímetro (Fluke 179) em série e voltímetro (HT-62) em paralelo com R.",
             "Variar a tensão da fonte de 0 a 10 V em passos de 2 V; registar U e I.",
             "Repetir com R = 470 Ω (verificar previamente que P &lt; 0,25 W em todos os pontos).",
             "Traçar U = f(I); calcular o declive e compará-lo com o valor nominal.",
             "Comentar as diferenças à luz da tolerância das resistências e da exatidão dos aparelhos."],
    previsoes: [{ id: "I10", label: "Corrente prevista com 10 V em 1 kΩ", unid: "mA", sol: 10 },
                { id: "P470", label: "Potência em 470 Ω com 10 V", unid: "W", sol: 0.213 }],
    tabela: { tipo: "ohm", linhas: [0, 2, 4, 6, 8, 10] },
    sim: "S1",
    perguntas: ["O gráfico U = f(I) é uma reta que passa na origem? O que isso indica?",
                "O declive coincide com o valor nominal dentro da tolerância? Justifique."]
  },
  {
    id: "1-2", uc: "UC01988", secao: "A7", titulo: "Caracterização de sinais",
    objetivo: "Caracterizar sinais com o gerador e o osciloscópio e comparar com o multímetro TRMS.",
    equip: ["afg2225", "gds2102e", "fluke179"],
    material: "Cabos BNC, pontas de prova, resistências 2 × 1 kΩ, breadboard.",
    passos: ["Ligar o gerador diretamente ao CH1. Configurar sinusoide de 1 kHz e 4 V<sub>pp</sub>.",
             "Ajustar V/div e s/div para observar 2 a 3 ciclos; estabilizar com o trigger.",
             "Medir V<sub>pp</sub>, V<sub>p</sub>, T e f por contagem de divisões; confirmar com as medições automáticas.",
             "Medir o mesmo sinal com o multímetro em V~ e comparar com V<sub>p</sub>/√2.",
             "Repetir para onda quadrada e triangular; observar o acoplamento AC/DC com offset de 2 V.",
             "Montar um divisor 1 kΩ / 1 kΩ alimentado pelo gerador e medir o nó intermédio com o CH2."],
    previsoes: [{ id: "Vef", label: "V<sub>ef</sub> previsto de uma sinusoide de 4 V<sub>pp</sub>", unid: "V", sol: 1.414 },
                { id: "T", label: "Período de um sinal de 1 kHz", unid: "ms", sol: 1 }],
    tabela: { tipo: "comparacao", grandezas: [["V<sub>pp</sub>", "V"], ["V<sub>p</sub>", "V"], ["T", "ms"], ["f", "Hz"], ["V<sub>ef</sub> (multímetro)", "V"]] },
    sim: "S4",
    perguntas: ["Porque é que o multímetro mostra 0,00 V em DC quando mede uma sinusoide sem offset?",
                "Que diferença observou entre os acoplamentos AC e DC com offset de 2 V?"]
  },
  {
    id: "1-3", uc: "UC01988", secao: "A7", titulo: "Análise de erros de medida",
    objetivo: "Identificar e quantificar erros de medida, usando o Fluke 8808A como referência.",
    equip: ["fluke8808a", "fluke179", "ht62", "spd3606"],
    material: "Resistências 2 × 1 MΩ e 2 × 1 kΩ, uma resistência de valor desconhecido.",
    passos: ["Medir a mesma tensão (ex.: 9 V da fonte) com o 8808A (referência), o Fluke 179 e o HT-62; calcular o erro de cada um.",
             "Medir cinco vezes a mesma resistência, retirando e voltando a colocar as pontas; calcular a média e a dispersão.",
             "Reproduzir o efeito de carga com o divisor de 2 × 1 MΩ e depois com 2 × 1 kΩ; justificar a diferença.",
             "Classificar cada erro observado quanto ao tipo (sistemático, aleatório, grosseiro) e à origem."],
    previsoes: [{ id: "Vcarga", label: "Leitura prevista no divisor 2 × 1 MΩ a 10 V com voltímetro de 10 MΩ", unid: "V", sol: 4.76 }],
    tabela: { tipo: "repeticoes", grandeza: "R", unid: "Ω", n: 5 },
    sim: "S3",
    perguntas: ["Qual dos três multímetros se afastou mais da referência? O erro é sistemático ou aleatório?",
                "Porque é que o efeito de carga é desprezável com 2 × 1 kΩ e importante com 2 × 1 MΩ?"]
  },
  {
    id: "2-1", uc: "UC01992", secao: "B1", titulo: "Identificar e selecionar componentes",
    objetivo: "Ler a marcação de resistências e condensadores e verificar se o valor medido está dentro da tolerância.",
    equip: ["fluke179", "mt5110"],
    material: "Conjunto de 10 componentes: resistências de 4 e 5 anéis, SMD, condensadores cerâmicos, de poliéster e eletrolíticos.",
    passos: ["Identificar o tipo de cada componente.", "Ler a marcação (código de cores, código de 3 dígitos, marcação direta).",
             "Medir: resistências com o multímetro (função Ω) e condensadores com o MT-5110 (descarregados!).",
             "Verificar se o valor medido está dentro da tolerância."],
    previsoes: [],
    tabela: { tipo: "componentes", n: 6 },
    sim: "S2",
    perguntas: ["Algum componente estava fora da tolerância? Que explicação encontra?"]
  },
  {
    id: "2-2", uc: "UC01992", secao: "B5", titulo: "Associações e divisores",
    objetivo: "Prever, montar e medir associações de resistências e divisores com e sem carga.",
    equip: ["spd3606", "fluke179", "ht62"],
    material: "R1 = 8,2 kΩ; R2 = 6,8 kΩ; R3 = 4,7 kΩ; R4 = 4,7 kΩ (ou o circuito indicado pelo professor); cargas de 47 kΩ, 10 kΩ e 4,7 kΩ.",
    passos: ["Calcular R<sub>eq</sub>, I, V<sub>R1</sub>, V<sub>R2</sub>, I<sub>2</sub> e I<sub>3</sub> do circuito misto.",
             "Montar em breadboard; medir R<sub>eq</sub> com a fonte desligada.",
             "Energizar a 12 V e medir tensões e correntes; preencher previsto / medido / desvio.",
             "Montar o divisor e medir V<sub>saída</sub> em vazio e com cargas de 47 kΩ, 10 kΩ e 4,7 kΩ.",
             "Concluir sobre a regra «R<sub>L</sub> ≥ 10 × R2»."],
    previsoes: [],
    tabela: { tipo: "comparacao", grandezas: [["R<sub>eq</sub>", "kΩ"], ["I", "mA"], ["V<sub>R1</sub>", "V"], ["V<sub>R2</sub>", "V"], ["V<sub>saída</sub> em vazio", "V"], ["V<sub>saída</sub> com 10 kΩ", "V"]] },
    sim: "S6",
    perguntas: ["Como varia a tensão de saída do divisor à medida que a carga diminui?", "A regra R<sub>L</sub> ≥ 10 × R2 confirmou-se?"]
  },
  {
    id: "2-3", uc: "UC01992", secao: "B7", titulo: "Kirchhoff, sobreposição e Thévenin",
    objetivo: "Verificar experimentalmente as leis de Kirchhoff, o teorema da sobreposição e o de Thévenin no mesmo circuito.",
    equip: ["spd3606", "fluke179", "ht62"],
    material: "Circuito da Figura 4.3 do manual: E1 = 12 V (CH1), E2 = 20 V (CH2), R1 = 30 Ω, R2 = 50 Ω, R3 = 100 Ω (≥ 5 W) — ou valores ×100 (3 kΩ, 5 kΩ, 10 kΩ) para potências baixas.",
    passos: ["Montar o circuito com os dois canais independentes da SPD-3606.",
             "Medir I1, I2, I3 e V<sub>A</sub>; confirmar a lei dos nós e as leis das malhas.",
             "Sobreposição: <b>desligar</b> E2 e substituí-la por um fio; medir V<sub>A</sub>'; repetir para E1; somar.",
             "Thévenin: retirar R3, medir V<sub>AB</sub> em vazio (V<sub>Th</sub>); retirar as fontes, ligar os seus terminais em curto e medir R<sub>AB</sub> (R<sub>Th</sub>).",
             "Comparar os três resultados com o cálculo e com a simulação."],
    previsoes: [{ id: "VA", label: "V<sub>A</sub> calculado (valores da Figura 4.3)", unid: "V", sol: 12.63 },
                { id: "I3", label: "I3 calculada", unid: "mA", sol: 126.3 }],
    tabela: { tipo: "comparacao", grandezas: [["I1", "mA"], ["I2", "mA"], ["I3", "mA"], ["V<sub>A</sub>", "V"], ["V<sub>Th</sub>", "V"], ["R<sub>Th</sub>", "Ω"]] },
    sim: "S7",
    perguntas: ["A soma das correntes no nó A é nula (com sinais)?", "Os três métodos deram o mesmo V<sub>A</sub>? Que desvios encontrou?"]
  },
  {
    id: "2-4", uc: "UC01992", secao: "B10", titulo: "O condensador em corrente contínua",
    objetivo: "Registar a carga de um condensador e determinar a constante de tempo experimental.",
    equip: ["spd3606", "fluke8808a", "mt5110", "gds2102e", "afg2225"],
    material: "R = 10 kΩ; C = 100 µF eletrolítico (respeitar a polaridade); interruptor.",
    passos: ["Medir C com o MT-5110 (descarregado) e R com o multímetro.",
             "Montar o circuito RC com 10 V; fechar o interruptor e registar v<sub>C</sub> de 1 em 1 s (ou com o FlukeView Forms).",
             "Traçar a curva e determinar τ experimental (instante em que v<sub>C</sub> = 63,2 % de E).",
             "Alternativa: onda quadrada de baixa frequência no AFG-2225 e observação no GDS-2102E.",
             "Explicar a diferença face a τ = R·C (tolerância do eletrolítico, resistência interna do voltímetro)."],
    previsoes: [{ id: "tau", label: "τ previsto com R = 10 kΩ e C = 100 µF", unid: "s", sol: 1 },
                { id: "v63", label: "v<sub>C</sub> ao fim de τ com E = 10 V", unid: "V", sol: 6.32 }],
    tabela: { tipo: "rc", E: 10, linhas: 10 },
    sim: "S8",
    perguntas: ["O τ experimental coincide com R·C? Explique as diferenças.", "Porque é que o condensador «bloqueia» a CC depois de carregado?"]
  },
  {
    id: "2-5", uc: "UC01992", secao: "B6", titulo: "Mini-projeto: dimensionar a partir de uma especificação",
    objetivo: "A partir de uma bateria de 9 V, obter 3,3 V ± 3 % para uma entrada de 100 kΩ; corrente no divisor ≤ 1,5 mA; série E12; resistências de 0,25 W.",
    equip: ["spd3606", "fluke179", "ht62"],
    material: "Resistências da série E12 (0,25 W), breadboard; a fonte simula a bateria de 9 V.",
    passos: ["Dimensionar R1 e R2 (valores ideais e escolha E12).", "Verificar a tensão em vazio e em carga, a corrente e a potência de cada resistência.",
             "Simular o circuito e comparar com o cálculo.", "Montar, medir e comparar; justificar os desvios.",
             "Entregar: esquema, cálculos, simulação, tabela de medições e conclusão."],
    previsoes: [{ id: "R1", label: "R1 escolhida (E12)", unid: "kΩ" }, { id: "R2", label: "R2 escolhida (E12)", unid: "kΩ" }],
    tabela: { tipo: "comparacao", grandezas: [["V<sub>saída</sub> em vazio", "V"], ["V<sub>saída</sub> com 100 kΩ", "V"], ["I no divisor", "mA"], ["P<sub>R1</sub>", "mW"]] },
    sim: "S6",
    perguntas: ["A especificação (3,3 V ± 3 %, I ≤ 1,5 mA) foi cumprida em carga?"]
  }
];

export const GUIADAS = [
  {
    id: "g-1-4", uc: "UC01988", secao: "A6", ferramenta: "Tinkercad", titulo: "Lei de Ohm com lâmpada",
    objetivo: "Pilha de 9 V e lâmpada de 12 V modelada com 48 Ω: acrescentar uma resistência para que a corrente desça para 60,2 mA.",
    passos: ["Montar o circuito com amperímetro em série e voltímetro na lâmpada.", "Acrescentar uma resistência em série para I = 60,2 mA.",
             "Medir a tensão na resistência e na lâmpada; verificar a lei das malhas."],
    grandezas: [["I sem resistência", "mA", 187.5], ["R a acrescentar", "Ω", 101.5], ["V<sub>lâmpada</sub>", "V", 2.89], ["V<sub>R</sub>", "V", 6.11]]
  },
  {
    id: "g-1-5", uc: "UC01988", secao: "A6", ferramenta: "Tinkercad", titulo: "Circuito com LED, com e sem breadboard",
    objetivo: "2 pilhas AA (3 V), LED com V<sub>f</sub> ≈ 2,06 V e I<sub>f</sub> = 20 mA: calcular e verificar a resistência limitadora.",
    passos: ["Calcular R = (3 − 2,06) / 0,02.", "Circuito #1 sem breadboard; circuito #2 com breadboard.",
             "Medir V<sub>R</sub>, V<sub>LED</sub>, V<sub>bateria</sub> e I; verificar V<sub>R</sub> + V<sub>LED</sub> = V<sub>bateria</sub>.",
             "Prever e verificar: o que acontece com 3 pilhas (4,5 V)? E com R = 120 Ω?"],
    grandezas: [["R calculada", "Ω", 47], ["I", "mA", 19.3], ["V<sub>LED</sub>", "V", 2.07], ["V<sub>R</sub>", "V", 0.91]]
  },
  {
    id: "g-3-3", uc: "UC03116", secao: "C3", ferramenta: "Multisim", titulo: "Simulação dos circuitos da Parte II",
    objetivo: "Desenhar e simular o circuito misto e os divisores, com e sem carga, e o circuito RC; comparar com o cálculo.",
    passos: ["Desenhar e simular (.op) o circuito misto e os divisores, com e sem carga.",
             "Usar um varrimento de R<sub>L</sub> e confirmar a máxima transferência de potência para R<sub>L</sub> = R<sub>Th</sub>.",
             "Simular (.tran) o circuito RC e medir τ com os cursores.",
             "Construir a tabela calculado | simulado."],
    grandezas: [["R<sub>t</sub> do misto (8 + 10 // 5 Ω)", "Ω", 11.33], ["I total a 20 V", "A", 1.76], ["τ (10 kΩ, 100 µF)", "s", 1]]
  },
  {
    id: "g-3-5", uc: "UC03116", secao: "C3", ferramenta: "Multisim", titulo: "Primeiros passos no Multisim (Figura 4.3)",
    objetivo: "Desenhar o circuito com E1 = 12 V, E2 = 20 V, R1 = 30 Ω, R2 = 50 Ω, R3 = 100 Ω e medir as correntes e V<sub>A</sub>.",
    passos: ["Novo ficheiro; escolher a norma de símbolos IEC (quando disponível).", "Colocar as fontes, o símbolo de massa e R1, R2, R3.",
             "Ligar os fios e colocar rótulos de rede (A, B).", "Inserir três amperímetros (Indicators) e um voltímetro entre A e a massa.",
             "Simular e registar I1, I2, I3 e V<sub>A</sub>; confirmar com DC Operating Point.",
             "Guardar como .ms14 e entregar com a captura de ecrã."],
    grandezas: [["V<sub>A</sub>", "V", 12.63], ["I1", "mA", -21.1], ["I2", "mA", 147.4], ["I3", "mA", 126.3]]
  }
];

export const SIMULADORES = [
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

export const RUBRICA = [
  { id: "prep", nome: "Preparação (previsões e simulação)" },
  { id: "mont", nome: "Montagem e segurança" },
  { id: "med", nome: "Medição e registo" },
  { id: "anal", nome: "Análise e conclusões" }
];
export const NIVEIS = ["Insuficiente", "Suficiente", "Bom", "Muito bom"];
