# Laboratório Virtual E3 — Eletricidade e Eletrónica

Website educativo para as UC01988, UC01992 e UC03116 (Agrupamento de Escolas de Rio Tinto n.º 3 · Laboratório de Eletrónica, Sala E3 do CTE).

**O que inclui**
- **Aprender**: 21 secções (A1–A8, B1–B10, C1–C3) convertidas do manual-apresentação, com objetivos, pergunta de arranque, teoria, figuras, exercícios com resolução escondida e modo de projeção; banco de 48 exercícios do manual.
- **Quizzes e testes**: 13 quizzes/testes (escolha múltipla, V/F, numéricas com tolerância e valores sorteados, código de cores, correspondência de símbolos IEC, ordenação, resposta aberta corrigida pelo professor).
- **Simular**: 9 simuladores em p5.js (lei de Ohm, código de cores, multímetro, gerador + osciloscópio, associações, divisor com carga, Kirchhoff/sobreposição/Thévenin, RC, gerador real) e 4 atividades guiadas no Tinkercad e no Multisim.
- **Bancada**: 8 fichas (Atividades 1.1–1.3 e 2.1–2.5) com lista de segurança, previsões, registo de medições com cálculo de erros e gráficos, importação de CSV do FlukeView Forms, fotografias e entrega.
- **Equipamentos**: fichas dos 7 aparelhos da Sala E3.
- **Área do professor**: turmas e códigos, atividades abertas/fechadas e prazos, painel da turma, perguntas com mais erros, correção por rubrica, respostas abertas, avaliação por UC (40/40/20 configurável), exportação CSV, perguntas próprias, importação e cópia de segurança.

## Arranque rápido (modo local)
Não é preciso instalar nada: **abra o ficheiro `index.html` com duplo clique** (Edge, Chrome ou Firefox). Funciona também a partir de uma pasta de rede ou de uma pen.

Para publicar para os alunos, copie a pasta para o servidor da escola ou para o GitHub Pages (ver `docs/instalacao.md`).

- Código da turma de demonstração: `DEMO01`.
- Código de acesso do professor: comunicado ao professor; em `config.js` fica só a sua impressão digital (`pinProfessorHash`). Para o mudar, ver `docs/instalacao.md`.
- No modo local os dados ficam no browser de cada computador. Os alunos exportam o trabalho («Exportar o meu trabalho») e o professor importa os ficheiros na Área do professor.

## Modo com base de dados (recomendado)
Ver `docs/instalacao.md`: criar um projeto Supabase na região UE, executar `supabase/schema.sql` e `supabase/policies.sql`, preencher `config.js` e promover a conta do professor.

## Estrutura
```
index.html  config.js
assets/css/app.css
assets/app.bundle.js            (o que o index.html carrega)
assets/js/{app,db,ui,quiz,sims,bancada,professor}.js  (código-fonte)
assets/vendor/  (Bootstrap 5.3.3, Chart.js 4.4.1, p5.js 1.9.4, supabase-js 2.45.4)
data/{conteudos,banco,lab,formulario}.js
img/  (figuras em WebP, logótipo e barra de financiamento)
supabase/{schema.sql,policies.sql}
docs/{instalacao,guia-professor,alternativas}.md
```

## Créditos e licença
Conteúdos: apresentações das UFCD 6007 e 6008 e Manual de Exploração e Aplicação — autoria dos originais: Fernando Coelho, licença CC BY-NC 4.0. Bibliotecas com as respetivas licenças (MIT / LGPL para p5.js).

## Alterar o código
O `index.html` carrega `assets/app.bundle.js`, gerado a partir de `assets/js/`. Depois de editar os ficheiros em `assets/js/` ou `data/`, gere de novo o bundle:
```bash
npx esbuild assets/js/app.js --bundle --format=iife --charset=utf8 --outfile=assets/app.bundle.js
```
(As alterações em `config.js` não precisam deste passo.)
