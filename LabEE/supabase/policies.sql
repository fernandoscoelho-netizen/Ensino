-- Row Level Security: cada aluno só vê os seus registos; cada professor vê os das suas turmas.
-- Executar depois de schema.sql.

alter table turmas enable row level security;
alter table perfis enable row level security;
alter table tentativas enable row level security;
alter table submissoes enable row level security;
alter table progresso enable row level security;
alter table config_turma enable row level security;
alter table notas enable row level security;
alter table perguntas_extra enable row level security;

-- TURMAS: o aluno lê a sua; o professor gere as suas
create policy turmas_aluno_le on turmas for select using (id = (select turma_id from perfis where id = auth.uid()));
create policy turmas_prof_tudo on turmas for all using (professor_id = auth.uid()) with check (professor_id = auth.uid() and e_professor());

-- PERFIS: o próprio lê (e só altera nome/número — o papel não muda pelo cliente); o professor lê os alunos das suas turmas
create policy perfis_proprio_le on perfis for select using (id = auth.uid());
create policy perfis_proprio_atualiza on perfis for update using (id = auth.uid())
  with check (id = auth.uid() and papel = meu_papel());
create policy perfis_prof_le on perfis for select using (e_professor() and turma_do_professor(turma_id));

-- TENTATIVAS: o aluno insere e lê as suas; o professor lê as dos seus alunos
create policy tent_aluno_insere on tentativas for insert with check (aluno_id = auth.uid());
create policy tent_aluno_le on tentativas for select using (aluno_id = auth.uid());
create policy tent_prof_le on tentativas for select using (e_professor() and aluno_do_professor(aluno_id));
create policy tent_prof_corrige on tentativas for update using (e_professor() and aluno_do_professor(aluno_id));  -- correção das respostas abertas

-- SUBMISSÕES: o aluno cria e altera as suas enquanto não estiverem validadas; o professor lê e avalia as dos seus alunos
create policy sub_aluno_insere on submissoes for insert with check (aluno_id = auth.uid() and estado in ('rascunho', 'submetida'));
create policy sub_aluno_le on submissoes for select using (aluno_id = auth.uid());
create policy sub_aluno_atualiza on submissoes for update using (aluno_id = auth.uid() and estado in ('rascunho', 'submetida', 'a_corrigir'))
  with check (aluno_id = auth.uid() and estado in ('rascunho', 'submetida') and nota is null);
create policy sub_prof_le on submissoes for select using (e_professor() and aluno_do_professor(aluno_id));
create policy sub_prof_avalia on submissoes for update using (e_professor() and aluno_do_professor(aluno_id));

-- PROGRESSO
create policy prog_aluno on progresso for all using (aluno_id = auth.uid()) with check (aluno_id = auth.uid());
create policy prog_prof_le on progresso for select using (e_professor() and aluno_do_professor(aluno_id));

-- CONFIGURAÇÃO DAS TURMAS (atividades abertas/fechadas, prazos; o id nulo guarda os pesos)
create policy cfg_le on config_turma for select using (auth.uid() is not null);
create policy cfg_prof on config_turma for all using (e_professor()) with check (e_professor());

-- NOTAS (atitudes): o aluno lê as suas; o professor gere as dos seus alunos
create policy notas_aluno_le on notas for select using (aluno_id = auth.uid());
create policy notas_prof on notas for all using (e_professor() and aluno_do_professor(aluno_id)) with check (e_professor() and aluno_do_professor(aluno_id));

-- PERGUNTAS EXTRA: todos os utilizadores autenticados leem; só professores escrevem
create policy perg_le on perguntas_extra for select using (auth.uid() is not null);
create policy perg_prof on perguntas_extra for all using (e_professor()) with check (e_professor());

-- STORAGE: cada utilizador escreve na pasta com o seu id; o professor lê as pastas dos seus alunos
create policy st_aluno_escreve on storage.objects for insert to authenticated
  with check (bucket_id = 'submissoes' and (storage.foldername(name))[1] = auth.uid()::text);
create policy st_aluno_le on storage.objects for select to authenticated
  using (bucket_id = 'submissoes' and (storage.foldername(name))[1] = auth.uid()::text);
create policy st_prof_le on storage.objects for select to authenticated
  using (bucket_id = 'submissoes' and e_professor() and aluno_do_professor(((storage.foldername(name))[1])::uuid));

-- ------------------------------------------------------------------ testes (executar como verificação)
-- 1) Com a sessão de um aluno A: select count(*) from tentativas where aluno_id <> auth.uid();  -- deve dar 0
-- 2) Com a sessão de um aluno A: update submissoes set nota = 20 where aluno_id = auth.uid(); -- deve falhar (check)
-- 3) Com a sessão de um aluno A: update perfis set papel = 'professor' where id = auth.uid(); -- deve falhar (check)
-- 4) Com a sessão de um professor P: select * from perfis; -- só devolve P e os alunos das turmas de P
