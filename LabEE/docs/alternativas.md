# Alternativas de backend (documentadas, não implementadas)

## Firebase (Google)
- Authentication (email/palavra-passe ou Microsoft) + Cloud Firestore na região `europe-west`.
- Coleções equivalentes às tabelas: `perfis`, `turmas`, `tentativas`, `submissoes`, `progresso`, `config_turma`, `notas`, `perguntas_extra`.
- As regras de segurança do Firestore têm de reproduzir as políticas RLS: `request.auth.uid == resource.data.aluno_id` para alunos; papel de professor guardado em *custom claims*.
- Implementar uma classe `FirebaseDB` em `assets/js/db.js` com a mesma interface de `LocalDB`/`SupabaseDB`.

## Conta Microsoft da escola (Entra ID)
- No Supabase: Authentication › Providers › Azure. Registar uma aplicação no Entra ID do Agrupamento, com *redirect URI* do Supabase, e restringir ao *tenant* da escola.
- No site: substituir o formulário de login por `sb.auth.signInWithOAuth({ provider: "azure", options: { scopes: "email" } })` e pedir o número e o código de turma no primeiro acesso.

## Modo sem servidor (o atual modo local)
- Dados em `localStorage`; o aluno exporta um pacote JSON e o professor importa-o.
- Vantagens: zero configuração, funciona offline. Limitações: o armazenamento é por browser (~5 MB; as fotografias são reduzidas), e a entrega depende do envio do ficheiro.
