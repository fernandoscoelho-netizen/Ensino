# Prompt — Website «Laboratório de Eletricidade e Eletrónica» (UC01988 · UC01992 · UC03116)

> **Como usar este prompt.** Anexe ao assistente de IA (ou entregue à equipa de desenvolvimento) os dois documentos de referência indicados na secção 1. Cole depois o texto abaixo, a partir de «Papel e missão». Desenvolva por fases (secção 12) e valide cada fase antes de avançar.

---

## Papel e missão

És um programador web *full-stack* com experiência em plataformas educativas e em ensino profissional de eletrónica. Vais criar um **website educativo em português europeu (AO90)** para os cursos profissionais do **Agrupamento de Escolas de Rio Tinto n.º 3**.

O site junta, num único sítio, quatro vertentes:

1. **Conteúdos** (teoria).
2. **Testes e quizzes online**.
3. **Atividades de simulação virtual**.
4. **Atividades de realização em bancada** no Laboratório de Eletrónica (**Sala E3 do CTE**).

O aluno **regista-se e identifica-se**, e o professor tem acesso às tarefas realizadas por cada aluno e à respetiva avaliação.

---

## 1. Fontes de conteúdo (obrigatórias)

Usa **apenas** estes documentos como fonte técnica. Não inventes valores, exercícios nem resultados.

| Documento | Usar para |
|---|---|
| **Eletricidade_Eletronica_Teoria_por_UC.pdf** (manual-apresentação, 216 diapositivos) | Conteúdos teóricos por secção (A1–A8, B1–B10, C1–C3) e objetivos «No fim, sabes…». Também as perguntas de arranque, os exercícios com resolução em tabela (Passo → Fórmula → Cálculo → Resultado), os mini-quizzes A, B e C, as sínteses, o formulário e a errata. |
| **Manual_Circuitos_UC01988_UC01992_UC03116.pdf** (manual do professor, 2.ª ed.) | Enquadramento das UC e segurança no laboratório. Atividades práticas 1.1–1.5, 2.1–2.5 e 3.1–3.5 e guias de Tinkercad e Multisim. Banco de recursos: 64 exercícios resolvidos, 36 questões de quiz, fichas diagnósticas, 3 provas-modelo e grelha de classificação. Projeto integrador. |

**Regras de conteúdo**

- Respeita as correções da errata:
  - rede a **230 V/400 V**;
  - capacidades em **µF**;
  - **1 Wh = 3600 W·s = 3600 J**;
  - as restantes correções listadas na errata.
- Mantém a organização **por UC**, com a mesma cor por UC e por secção dos documentos:
  - UC01988 `#2A7F8E`;
  - UC01992 `#C0702A`;
  - UC03116 `#5B5EA6`.
- Notação: símbolos IEC 60617, unidades SI, vírgula decimal e espaço antes da unidade (`4,7 kΩ`).
- Créditos:
  - autoria dos originais: Fernando Coelho;
  - licença **CC BY-NC 4.0** em todas as páginas de conteúdo;
  - logótipo do AERT3 e barra de financiamento (PESSOAS 2030 / PT2030 / UE / ANQEP / EQAVET) no rodapé.
- Ao converter conteúdos para o site, não reproduzas nomes nem classificações de alunos que possam existir nos materiais de origem.

---

## 2. Público e cenários de uso

| Perfil | O que faz no site |
|---|---|
| **Aluno** (curso profissional, nível 4) | Regista-se e estuda os conteúdos. Faz quizzes e testes e realiza simulações (simuladores do site, Tinkercad, Multisim). Prepara e regista as atividades de bancada e consulta o seu progresso e o *feedback*. |
| **Professor** | Cria turmas e abre ou fecha atividades. Vê o progresso por aluno e por turma, valida as atividades de bancada, classifica e dá *feedback*. Exporta as classificações. |
| **Em aula** | O site é projetado (modo apresentação dos conteúdos) e usado nos PC da Sala E3, que têm Multisim e acesso ao Tinkercad, e nos telemóveis dos alunos durante a bancada. |

---

## 3. Stack técnica

- **HTML5 + CSS3 + JavaScript** (ES modules), **sem passo de *build*** obrigatório. Tem de funcionar alojado em GitHub Pages, Netlify ou no servidor da escola.
- **Bootstrap 5.3** (última versão estável 5.3.x; fixar a versão exata no CDN, com `integrity`) e **Bootstrap Icons**:
  - modo claro e escuro com `data-bs-theme`;
  - variáveis CSS próprias para as cores das UC.
- **p5.js** (versão estável fixada no CDN) em **modo instância**, um *sketch* por simulador. Os simuladores são carregados só na página em que são usados.
- **KaTeX** para fórmulas.
- **Chart.js** para gráficos de progresso e para os gráficos U–I e de carga do condensador.
- **Backend recomendado: Supabase**, com projeto alojado na **região UE**:
  - autenticação;
  - base de dados PostgreSQL com **Row Level Security**;
  - *storage* para fotografias da bancada e ficheiros `.ms14`.

  Usa a biblioteca cliente oficial via CDN (ESM). Não incluas chaves secretas no código: no *front-end* só entra a chave pública `anon`, e toda a segurança assenta em RLS.
- **Alternativas a documentar** (sem implementar), num ficheiro `docs/alternativas.md`:
  - Firebase (Auth + Firestore, região europeia);
  - login Microsoft da escola (Entra ID), como fornecedor OAuth do Supabase restrito ao domínio institucional;
  - **modo sem servidor**: guardar em `localStorage` e exportar JSON ou CSV para entregar no Teams.

---

## 4. Registo, identificação e proteção de dados (RGPD)

1. **Registo do aluno**:
   - nome;
   - n.º de processo ou n.º de aluno;
   - turma (escolhida de uma lista criada pelo professor, ou com **código de turma** de 6 caracteres);
   - email institucional, se a escola o fornecer.

   Login por *magic link* ou palavra-passe; opcionalmente, login Microsoft da escola.
2. **Papéis**: `aluno` e `professor`. Um professor é promovido manualmente na base de dados ou por convite. Nunca é possível ficar professor pelo formulário público.
3. **Minimização**: não pedir data de nascimento, morada, telefone nem fotografia de perfil.
4. **Consentimento e informação**:
   - página «Privacidade» com finalidade, responsável (Agrupamento), prazo de conservação (até ao fim do ano letivo seguinte) e direitos de acesso e apagamento;
   - caixa de aceitação no registo.
5. **RLS** (testada com casos negativos):
   - o aluno lê e escreve **só os seus registos**;
   - o professor lê e escreve os registos **das suas turmas**;
   - ninguém lê classificações de outros alunos.
6. As fotografias das montagens não devem mostrar rostos (aviso no formulário de submissão).

---

## 5. Mapa do site

| Página | Conteúdo |
|---|---|
| **Início** | Apresentação, as três UC em cartões e o percurso «Medir → Calcular e montar → Desenhar e simular». Inclui «Continuar onde parei». |
| **Entrar / Registar** | Formulários com validação e mensagens claras. |
| **O meu painel** (aluno) | Progresso por UC e secção (barras e anéis), tarefas pendentes, classificações e *feedback* do professor, e histórico de tentativas. |
| **Aprender** | Módulos A1–A8, B1–B10 e C1–C3. Cada módulo tem: objetivos, pergunta de arranque, teoria em secções curtas, figuras, «Ideia-chave», exemplos resolvidos com revelação passo a passo, exercício com resolução oculta até o aluno submeter a resposta, mini-quiz da secção, ligações à simulação e à bancada relacionadas, e **modo projeção** (ecrã inteiro, letra grande, navegação por setas). |
| **Quizzes e testes** | Quizzes formativos por secção e mini-quizzes A, B e C. As fichas diagnósticas e as provas-modelo são testes com tempo e janela de abertura definidos pelo professor. |
| **Simular** | Simuladores p5.js do site (secção 7.1) e atividades guiadas em Tinkercad e Multisim (secção 7.2). |
| **Bancada (Sala E3)** | Fichas de atividade laboratorial com pré-laboratório, registo de medições, análise e validação (secção 8). |
| **Equipamentos** | Uma ficha por aparelho da Sala E3 (secção 8.1). |
| **Formulário · Errata · Glossário** | Formulário por UC (KaTeX), errata dos originais e glossário PT-PT com pesquisa. |
| **Área do professor** | Secção 10. |
| **Privacidade · Créditos** | Licença, autoria, financiamento e bibliotecas usadas. |

---

## 6. Quizzes e testes online

**Tipos de pergunta**

- escolha múltipla (resposta única ou múltipla);
- verdadeiro/falso com justificação opcional;
- **resposta numérica com unidade e tolerância** (p. ex. ±2 %, aceitando vírgula decimal);
- correspondência (arrastar), por exemplo símbolo IEC ↔ nome;
- ordenação (p. ex. passos de Kirchhoff);
- leitura do código de cores (imagem gerada → valor);
- **resposta curta aberta**, corrigida pelo professor.

**Funcionamento**

- **Banco de perguntas em JSON**, num ficheiro por UC (`data/quiz/uc01988.json`…), com o esquema:

  ```json
  {"id":"A6-q04","uc":"UC01988","secao":"A6","tipo":"numerica",
   "enunciado":"230 V aplicados a 46 Ω dão uma corrente de…","resposta":5,"unidade":"A",
   "tolerancia":0.02,"explicacao":"I = U/R = 230/46 = 5 A","dificuldade":1,
   "fonte":"Manual-apresentação, mini-quiz A, q.4"}
  ```

  O banco é povoado a partir das 36 questões de quiz do manual, dos três mini-quizzes da apresentação e de uma seleção dos 64 exercícios. Indica sempre a `fonte`.
- **Modos**:
  - *formativo*: tentativas ilimitadas, *feedback* imediato com explicação;
  - *teste*: tempo limite, uma tentativa, ordem das perguntas e opções baralhada, *feedback* só depois do fecho.
- **Parâmetros numéricos aleatórios** nos exercícios de cálculo (p. ex. U e R sorteados dentro de gamas realistas), com a solução calculada pelo site. Assim cada aluno tem uma variante diferente.
- **Gravação de cada tentativa**: respostas, pontuação, tempo gasto e data. Classificação na escala 0–20 e em percentagem.
- **Provas-modelo** do manual (cotação /200): o professor pode publicá-las como teste. Os itens de resposta aberta e o item resolvido no Multisim vão para a fila de correção do professor.

---

## 7. Simulação virtual

### 7.1 Simuladores do site (p5.js)

Cada simulador:

- tem um enunciado com um **objetivo mensurável** (p. ex. «obter 6 V na carga»);
- regista as interações relevantes e o resultado final na base de dados;
- termina com 2–3 perguntas de verificação.

Desenha os esquemas com símbolos **IEC** (resistência = retângulo). Os controlos são acessíveis por teclado, com alternativa em `<input type="range">`.

| # | Simulador | UC / secção | O que o aluno faz |
|---|---|---|---|
| S1 | **Lei de Ohm** | UC01988 · A6 | Varia U e R com *sliders*, vê I e o gráfico U–I e distingue condutor óhmico de não óhmico (díodo). |
| S2 | **Código de cores** | UC01992 · B1 | Resistência de 4 ou 5 anéis gerada ao acaso: ler o valor ou escolher as cores para um valor dado. Tolerância e série E12/E24. |
| S3 | **Multímetro virtual** (inspirado nos Fluke 179 e HT-62) | UC01988 · A7 | Escolhe a função e liga as pontas em série ou em paralelo. Se ligar o amperímetro em paralelo, o «fusível» abre e aparece um aviso pedagógico. Mede R só com o circuito desligado. |
| S4 | **Gerador + osciloscópio** (inspirados no AFG-2225 e no GDS-2102E) | UC01988 · A7 | Gera seno, quadrada ou triangular (frequência, amplitude, *offset*). Ajusta V/div, s/div e *trigger* e mede Vpp, Vp, T, f e Vef. Compara com o valor TRMS do multímetro. |
| S5 | **Associações série/paralelo/misto** | UC01992 · B5 | Monta com blocos e o site calcula R<sub>t</sub>, correntes e tensões. Verifica as previsões do aluno. |
| S6 | **Divisor de tensão com carga** | UC01992 · B6 | Varia R<sub>L</sub> e vê o erro da tensão de saída. Dimensiona pela regra I<sub>R2</sub> = 10 % de I<sub>L</sub> (exemplos «lâmpada 6 V» e «rádio de pilha»). |
| S7 | **Kirchhoff, sobreposição e Thévenin** | UC01992 · B7–B9 | Arbitra sentidos e escreve as equações; o site resolve o sistema e confirma, explicando o sinal negativo. Compara os três métodos no mesmo circuito. |
| S8 | **Carga e descarga RC** | UC01992 · B10 | Varia R e C, vê u<sub>C</sub>(t) e i(t), mede τ (63,2 %) e 5τ. Inclui onda quadrada do gerador para observar carga e descarga no «osciloscópio». |
| S9 | **Gerador real e recetor** | UC01992 · B3–B4 | Varia a carga e vê U = E − r·I, o balanço de potências e o rendimento. |

### 7.2 Atividades guiadas em Tinkercad e Multisim

Nos PC da E3 há Multisim e acesso ao Tinkercad. Para cada atividade do manual (1.4, 1.5, 2.2–2.5, 3.3, 3.5 e laboratórios da UFCD 6008), a página mostra:

- objetivo e circuito a montar (esquema IEC);
- valores calculados previamente pelo aluno, num formulário;
- passos de montagem e instrumentos a colocar;
- tabela «Cálculo ↔ Simulação» com o desvio percentual calculado automaticamente.

**Entrega**:

- Tinkercad: ligação partilhada do projeto e captura de ecrã;
- Multisim: ficheiro `.ms14` e captura com os instrumentos visíveis.

Inclui uma lista de verificação de boas práticas (massa colocada, designações e valores, instrumentos bem ligados) e uma pergunta de reflexão: «explica as diferenças entre o cálculo e a simulação».

---

## 8. Atividades de realização em bancada (Sala E3 do CTE)

### 8.1 Equipamentos disponíveis

Cria uma página por aparelho com:

- fotografia ou ilustração genérica, sem logótipos de marca recriados;
- para que serve e em que atividades se usa;
- ligações e procedimento básico, cuidados e segurança;
- ligação ao manual do fabricante.

As características abaixo foram confirmadas em fichas de fornecedores e do fabricante. **Antes de publicar, confirma cada valor no manual do fabricante** e indica a fonte na página.

| Equipamento | Características principais | Uso pedagógico |
|---|---|---|
| **Osciloscópio digital GW Instek GDS-2102E** | 2 canais, 100 MHz, 1 GSa/s, 10 Mpts de memória, USB/LAN | Caracterizar sinais (Vpp, T, f); observar a carga e descarga RC com onda quadrada; comparar formas de onda. |
| **Gerador de funções GW Instek AFG-2225** | gerador arbitrário de 2 canais, 25 MHz | Sinais sinusoidais, quadrados e triangulares para o osciloscópio; onda quadrada para o RC. |
| **Fonte de alimentação GW Instek SPD-3606** | 3 saídas: 2 × 0–30 V / 0–6 A (série até 60 V; paralelo) + 1 saída de baixa tensão até 3 A; 375 W | Alimentar circuitos CC. Os dois canais independentes servem para Kirchhoff e para a sobreposição com 2 fontes. **Limitar a corrente antes de ligar o circuito.** |
| **Multímetro digital Fluke 179 True-RMS** | portátil, TRMS | Medir tensão (paralelo), corrente (série) e resistência (sem tensão); medir Vef de sinais. |
| **Multímetro digital HT Instruments HT-62** (P/N HR000002) | portátil, TRMS, 6000 contagens, CAT IV | Segundo instrumento de medida (medir U e I em simultâneo) e comparação entre instrumentos. |
| **Multímetro de bancada Fluke 8808A** + software **FlukeView Forms Basic** (FVF-SC5) + cabo **RS-232 RS43** | 5½ dígitos, bancada | **Instrumento de referência** na análise de erros (Atividade 1.3). Registo automático de medições no PC (FlukeView Forms) para exportar para o site. |
| **Capacímetro digital Pro'sKit MT-5110** | 3½ dígitos (1999 contagens) | Medir a capacidade real de condensadores e compará-la com a marcação (códigos, tolerância). Condensador **descarregado** antes de medir. |

### 8.2 Estrutura de cada ficha de bancada

As fichas seguem as atividades do manual. Exemplos de equipamento por atividade:

| Atividade | Equipamento |
|---|---|
| 1.1 Lei de Ohm experimental | SPD-3606 + Fluke 179 (A) + HT-62 (V) |
| 1.2 Caracterização de sinais | AFG-2225 + GDS-2102E + Fluke 179 |
| 1.3 Análise de erros | Fluke 8808A como referência vs. Fluke 179 vs. HT-62, e efeito de carga do voltímetro |
| 2.1 Identificar e selecionar componentes | código de cores + MT-5110 |
| 2.2 Associações e divisores | SPD-3606 + multímetros |
| 2.3 Kirchhoff, sobreposição e Thévenin | SPD-3606 com 2 canais + multímetros |
| 2.4 Condensador em CC | SPD-3606 ou AFG-2225 + GDS-2102E + MT-5110 |
| 2.5 Mini-projeto (dimensionar a partir de especificação) | equipamento à escolha do aluno, justificado |

Cada ficha tem cinco passos.

1. **Segurança primeiro**: *checklist* obrigatória antes de desbloquear o registo. Inclui:
   - bancada arrumada;
   - fonte com a saída **OFF** e o limite de corrente definido;
   - escala do multímetro adequada;
   - nunca medir resistências com tensão;
   - pinça de massa do osciloscópio ligada só à massa do circuito;
   - condensadores descarregados.
2. **Pré-laboratório**:
   - previsões calculadas pelo aluno (formulário com unidades);
   - simulação prévia sempre que possível («simular antes de montar»), com ligação para S1–S9 ou para o Tinkercad/Multisim.
3. **Montagem**: esquema IEC, lista de material com os aparelhos da E3, passos numerados e fotografia da montagem (*upload*).
4. **Registo de medições**: tabela dinâmica com valor previsto, simulado e medido e o instrumento usado (lista com os aparelhos da E3). O site calcula:
   - erro absoluto e relativo;
   - gráficos (U–I, u<sub>C</sub>(t)).

   Permite importar o CSV exportado do FlukeView Forms.
5. **Análise e conclusão**: perguntas orientadas e reflexão sobre as diferenças entre o previsto e o medido (tolerâncias, resistência interna, efeito de carga, classe do instrumento).

**Estado da submissão**: `rascunho → submetida → validada pelo professor` (ou `a corrigir`). O professor pode **validar presencialmente** («visto em bancada») a partir do tablet ou telemóvel.

---

## 9. Avaliação e progresso

- **Grelha configurável pelo professor**. Por omissão segue a grelha da escola: Conhecimentos 40 %, Capacidades 40 %, Atitudes 20 %. Mapeamento:
  - testes → Conhecimentos;
  - simulação e bancada → Capacidades;
  - assiduidade, cumprimento de prazos e segurança → Atitudes (registo manual do professor).
- **Rubricas** para a bancada e a simulação, com 4 níveis por critério. Critérios: preparação, montagem e segurança, medição e registo, análise e conclusões. Pontuação automática a partir da rubrica.
- **Progresso por UC e por secção**: secções estudadas, quizzes feitos e média, simulações e bancadas concluídas.
- **Classificação final por UC**, na escala 0–20, com indicação «apto / não apto» segundo o critério que o professor definir.

---

## 10. Área do professor

- **Turmas**:
  - criar turmas com código de acesso;
  - importar a lista de alunos por CSV (só nome e n.º);
  - aprovar registos.
- **Atividades**:
  - abrir e fechar quizzes, testes e fichas de bancada por turma;
  - prazos;
  - número de tentativas;
  - mostrar ou ocultar soluções.
- **Painel da turma**:
  - tabela aluno × atividade com estado e nota, e filtros;
  - mapa de calor dos erros por pergunta, para identificar conceções erradas;
  - gráficos com Chart.js.
- **Correção**: fila de respostas abertas, ficheiros Multisim e fotografias de bancada. Classificação por rubrica e *feedback* escrito, que o aluno vê no seu painel.
- **Exportação**:
  - CSV/XLSX das classificações por UC, compatível com a pauta;
  - JSON de *backup*;
  - impressão em PDF de uma ficha individual.
- **Editor do banco de perguntas** (formulário que gera o JSON) e importação em lote.

---

## 11. Design, acessibilidade e qualidade

- Visual moderno e educativo:
  - cartões Bootstrap;
  - cores por UC e por secção;
  - ícones Bootstrap Icons;
  - tipografia legível (corpo ≥ 16 px; modo projeção ≥ 28 px);
  - modo escuro.
- **Acessibilidade WCAG 2.1 AA**:
  - contraste ≥ 4,5:1;
  - navegação completa por teclado;
  - `aria-*` nos simuladores e quizzes;
  - textos alternativos;
  - foco visível;
  - não usar só a cor para transmitir informação (código de cores com nome das cores).
- *Responsive*: PC da E3 (1920 × 1080), projetor e telemóvel (≥ 360 px).
- Desempenho:
  - imagens em SVG ou WebP;
  - p5.js carregado só nas páginas de simulação;
  - Lighthouse ≥ 90 em Desempenho, Acessibilidade e Boas práticas.
- Pode funcionar como PWA para consultar conteúdos sem rede; as submissões ficam em fila e sincronizam quando houver rede.
- Código:
  - comentado em português;
  - organizado em módulos;
  - sem dependências desnecessárias;
  - todas as bibliotecas com versão fixada.

---

## 12. Entregáveis e fases

**Estrutura de pastas sugerida**

```
/index.html  /aprender/  /quizzes/  /simular/  /bancada/  /equipamentos/  /professor/
/assets/css/app.css  /assets/js/{app,auth,db,quiz,progresso,professor}.js
/assets/js/sims/{s1-ohm,s2-cores,...,s9-gerador}.js
/data/{conteudos,quiz,bancada,equipamentos}/*.json
/supabase/{schema.sql,policies.sql,seed.sql}
/docs/{README.md,instalacao.md,guia-professor.md,alternativas.md}
```

**Modelo de dados mínimo** (`schema.sql`)

- `perfis` (id, nome, numero, turma_id, papel);
- `turmas` (id, nome, ano_letivo, codigo, professor_id);
- `atividades` (id, tipo: quiz | teste | simulacao | bancada, uc, secao, config jsonb, abre, fecha);
- `tentativas` (id, aluno_id, atividade_id, respostas jsonb, pontuacao, inicio, fim);
- `submissoes` (id, aluno_id, atividade_id, medicoes jsonb, ficheiros[], estado, nota, rubrica jsonb, feedback, validado_por, validado_em);
- `progresso` (aluno_id, secao, estado, atualizado_em).

Inclui as políticas RLS completas e testes que provem que um aluno não consegue ler dados de outro aluno.

**Fases** (no fim de cada uma, entregar o código e uma lista do que testar)

1. **Estrutura e conteúdos**: navegação, módulos A1–C3 a partir dos documentos, formulário, errata e modo projeção.
2. **Quizzes e testes**: banco JSON, motor de perguntas e modo formativo/teste (primeiro só em `localStorage`).
3. **Registo e base de dados**: Supabase, autenticação, perfis, turmas, RLS, gravação de tentativas e painel do aluno.
4. **Simuladores** S1–S9 em p5.js, com registo de resultados.
5. **Bancada**: fichas, *checklist* de segurança, registo de medições com cálculo de erros, importação de CSV do FlukeView Forms, *uploads* e fichas de equipamentos.
6. **Área do professor**: painéis, correção por rubrica, exportações e editor de perguntas.
7. **Testes de aceitação**:
   - registo de aluno, quiz, simulação e bancada de ponta a ponta;
   - validação pelo professor;
   - exportação CSV;
   - acessibilidade (teclado e leitor de ecrã);
   - telemóvel.

---

## 13. Critérios de aceitação

- [ ] Todo o conteúdo técnico vem dos dois documentos, com a errata aplicada (230 V, µF…), e a fonte está indicada.
- [ ] O aluno regista-se, entra, vê o seu progresso e só os seus dados. O professor vê as suas turmas.
- [ ] Os quizzes corrigem respostas numéricas com unidade e tolerância e aceitam a vírgula decimal.
- [ ] Os simuladores S1–S9 funcionam com rato, toque e teclado e gravam o resultado.
- [ ] Cada ficha de bancada só abre o registo depois da *checklist* de segurança, calcula os erros e aceita fotografia e CSV.
- [ ] As fichas de equipamentos referem os 7 aparelhos da Sala E3 com a fonte das características.
- [ ] O professor valida submissões, classifica por rubrica e exporta as classificações por UC.
- [ ] Português europeu sem brasileirismos; licença CC BY-NC 4.0 e créditos visíveis; WCAG 2.1 AA.

**Antes de escrever código**, apresenta o plano da fase 1 e as dúvidas que tenhas sobre o alojamento (GitHub Pages ou servidor da escola) e sobre a forma de login (email ou conta Microsoft da escola).
