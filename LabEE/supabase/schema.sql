-- Laboratório de Eletricidade e Eletrónica (AERT3 · Sala E3) — esquema da base de dados (Supabase / PostgreSQL)
-- Executar no SQL Editor do projeto (região UE), antes de policies.sql.

create extension if not exists pgcrypto;

create table if not exists turmas (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  ano_letivo text not null,
  codigo text not null unique,
  professor_id uuid references auth.users(id) on delete set null,
  criado timestamptz default now()
);

create table if not exists perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null,
  numero text,
  email text,
  turma_id uuid references turmas(id) on delete set null,
  papel text not null default 'aluno' check (papel in ('aluno', 'professor')),
  criado timestamptz default now()
);

create table if not exists tentativas (
  id uuid primary key default gen_random_uuid(),
  aluno_id uuid not null references perfis(id) on delete cascade default auth.uid(),
  atividade text not null,           -- ex.: quiz-QA, teste-UC01988, sim-S4
  tipo text not null,                -- quiz | teste | simulacao
  uc text, secao text,
  respostas jsonb,
  pontuacao numeric, maximo numeric,
  inicio timestamptz, fim timestamptz default now()
);

create table if not exists submissoes (
  id uuid primary key default gen_random_uuid(),
  aluno_id uuid not null references perfis(id) on delete cascade default auth.uid(),
  atividade text not null,           -- ex.: lab-1-1, g-3-5
  tipo text not null,                -- bancada | guiada
  uc text,
  dados jsonb,                       -- checklist, previsões, medições, conclusões
  ficheiros jsonb,                   -- [{nome, tipo, caminho}]
  estado text not null default 'rascunho' check (estado in ('rascunho', 'submetida', 'validada', 'a_corrigir')),
  nota numeric, rubrica jsonb, feedback text,
  validado_por text, validado_em timestamptz,
  atualizado timestamptz default now()
);

create table if not exists progresso (
  aluno_id uuid references perfis(id) on delete cascade,
  secao text,
  estado text,
  atualizado timestamptz default now(),
  primary key (aluno_id, secao)
);

create table if not exists config_turma (
  turma_id uuid primary key,          -- o id 00000000-0000-0000-0000-000000000000 guarda os pesos globais
  config jsonb not null default '{}'::jsonb
);

create table if not exists notas (
  aluno_id uuid references perfis(id) on delete cascade,
  uc text,
  atitudes numeric, obs text,
  primary key (aluno_id, uc)
);

create table if not exists perguntas_extra (
  id uuid primary key default gen_random_uuid(),
  uc text, dados jsonb not null,
  autor uuid references auth.users(id)
);

-- Funções auxiliares (security definer para evitar recursão nas políticas)
create or replace function public.e_professor() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from perfis where id = auth.uid() and papel = 'professor');
$$;

create or replace function public.turma_do_professor(t uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from turmas where id = t and professor_id = auth.uid());
$$;

create or replace function public.aluno_do_professor(a uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from perfis p join turmas t on t.id = p.turma_id where p.id = a and t.professor_id = auth.uid());
$$;

create or replace function public.meu_papel() returns text
language sql stable security definer set search_path = public as $$
  select papel from perfis where id = auth.uid();
$$;

-- Ao criar uma conta, o perfil é criado a partir dos metadados do registo (nome, número, código de turma).
-- O papel é sempre 'aluno': um professor é promovido manualmente (ver docs/instalacao.md).
create or replace function public.novo_utilizador() returns trigger
language plpgsql security definer set search_path = public as $$
declare t uuid;
begin
  select id into t from turmas where upper(codigo) = upper(new.raw_user_meta_data->>'turma_codigo');
  insert into perfis (id, nome, numero, email, turma_id, papel)
  values (new.id, coalesce(new.raw_user_meta_data->>'nome', new.email), new.raw_user_meta_data->>'numero', new.email, t, 'aluno');
  return new;
end; $$;

drop trigger if exists ao_criar_utilizador on auth.users;
create trigger ao_criar_utilizador after insert on auth.users for each row execute function public.novo_utilizador();

-- Armazenamento de ficheiros (fotografias de bancada, .ms14)
insert into storage.buckets (id, name, public) values ('submissoes', 'submissoes', false) on conflict do nothing;
