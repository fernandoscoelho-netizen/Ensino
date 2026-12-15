// Configuração do site — edite este ficheiro antes de publicar na escola.
window.LAB_CONFIG = {
  // "local": tudo fica no browser deste computador (demonstração, ou PC partilhado da sala).
  //   Os alunos exportam o trabalho em JSON e o professor importa-o na Área do professor.
  // "supabase": registo e dados centralizados (recomendado). Preencha o URL e a chave pública "anon"
  //   do projeto e execute supabase/schema.sql e supabase/policies.sql no SQL Editor.
  modo: "local",
  supabaseUrl: "",
  supabaseAnonKey: "",

  // Só no modo local: acesso à Área do professor. Guarda-se apenas a impressão digital (SHA-256) do código,
  // para que o código não fique legível num repositório público. Para mudar o código, gere um novo valor
  // (ver docs/instalacao.md) ou escreva temporariamente  pinProfessor: "novo-codigo"  em vez desta linha.
  pinProfessorHash: "432ae5f760999d1224986acd89294ed9aae9ca2dcf891c1103e6eadb8c5c6861",

  anoLetivo: "2026/2027",
  escola: "Agrupamento de Escolas de Rio Tinto n.º 3",
  laboratorio: "Laboratório de Eletrónica · Sala E3 do CTE",
  // Pesos da classificação por UC (podem ser alterados na Área do professor)
  pesos: { conhecimentos: 40, capacidades: 40, atitudes: 20 }
};
