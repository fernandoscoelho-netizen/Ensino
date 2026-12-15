# Instalação

## 1. Alojamento
Qualquer servidor de ficheiros estáticos serve:
- **GitHub Pages**: criar um repositório, copiar o conteúdo da pasta `site/` e ativar Pages (ramo `main`, pasta raiz).
- **Servidor da escola** (Apache/Nginx/IIS): copiar a pasta para a raiz web.
- **Uso num só computador**: abrir `index.html` com duplo clique (não precisa de servidor nem de Python).

O site funciona sem Internet exceto: tipos de letra do Google Fonts (há alternativas do sistema), o Tinkercad e o Supabase.

## 2. Modo local (sem base de dados)
1. Mudar o código do professor. Em `config.js` guarda-se só a impressão digital do código (`pinProfessorHash`). Para gerar a de um código novo, abra a consola do browser (F12) no site e execute:
   ```js
   crypto.subtle.digest("SHA-256", new TextEncoder().encode("lab-e3:" + "NOVO-CODIGO")).then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("")))
   ```
   e cole o resultado em `pinProfessorHash`.
2. Na Área do professor › Turmas, criar as turmas e dar o código a cada turma.
3. Os alunos registam-se com o código. Os dados ficam no browser de cada aluno: no fim de cada atividade, «Exportar o meu trabalho» e entregar o `.json` (Teams).
4. Na Área do professor › Importar, selecionar os ficheiros recebidos.

> Num PC partilhado, todos os alunos que usarem o mesmo browser ficam no mesmo armazenamento: cada um entra com a sua conta e só vê o seu painel.

## 3. Modo Supabase (registo centralizado)
1. Criar um projeto em supabase.com, **região UE (Frankfurt ou Irlanda)**.
2. SQL Editor: executar `supabase/schema.sql` e depois `supabase/policies.sql`.
3. Authentication › Providers › Email: ativar. Opcional: desativar a confirmação de email para registos em aula.
4. Project Settings › API: copiar o **Project URL** e a chave **anon public** para `config.js`; mudar `modo: "supabase"`.
5. O professor regista-se como aluno (com qualquer código de turma ou nenhum) e é promovido no SQL Editor:
   ```sql
   update perfis set papel = 'professor', turma_id = null where email = 'professor@escola.pt';
   ```
6. Entrar como professor, criar as turmas e distribuir os códigos.

Verificações de segurança (no fim de `policies.sql`): um aluno não lê dados de outro, não altera a sua nota e não se promove a professor.

### Login com a conta Microsoft da escola (opcional)
Em Authentication › Providers › Azure, configurar uma aplicação no Entra ID da escola restrita ao domínio institucional. Ver `docs/alternativas.md`.

## 4. Proteção de dados
- Responsável pelo tratamento: o Agrupamento. Prazo de conservação: até ao fim do ano letivo seguinte.
- Apagar dados de uma turma (Supabase): `delete from auth.users where id in (select id from perfis where turma_id = '…');`
- No modo local: limpar os dados do site no browser.
