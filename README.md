# Portal Acadêmico — Prof. Dr. Arlindo GSB Neto

Portal público (IFPB · Campus Esperança) para os alunos encontrarem **slides, materiais de aula e provas anteriores**, organizados por curso, disciplina, ano/período e turma.

Site estático feito com React + Vite + Tailwind. Não precisa de servidor nem de banco de dados, então roda de graça no **GitHub Pages**.

## Publicar no GitHub (passo a passo)

1. Crie um repositório novo no GitHub (ex.: `portal-academico`). Pode ser público.
2. Envie estes arquivos para a branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Portal acadêmico"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/portal-academico.git
   git push -u origin main
   ```
3. No repositório, abra **Settings → Pages** e em **Source** escolha **GitHub Actions**.
4. Abra a aba **Actions** e aguarde o workflow "Publicar no GitHub Pages" ficar verde (≈1 min).
5. O site estará em `https://SEU-USUARIO.github.io/portal-academico/`.

A partir daí, **todo `git push` na `main` republica o site sozinho**.

> Dica: se o repositório se chamar `SEU-USUARIO.github.io`, o site fica direto em `https://SEU-USUARIO.github.io/`.

## Como atualizar o conteúdo

Todo o catálogo está em **`src/data/disciplines.ts`** (há instruções comentadas no topo do arquivo).

Para publicar um material, preencha o `url` do item:

```ts
{ title: "Diodos e retificadores", url: "https://drive.google.com/..." }          // link externo
{ title: "Diodos e retificadores", url: "arquivos/eletronica/diodos.pdf" }        // arquivo do site
{ title: "Lista 1", url: "...", levels: ["2º ano"], turmas: ["Turma A"] }         // só 2º ano, Turma A
```

- Itens **sem `url`** aparecem como "Em breve".
- Arquivos próprios vão na pasta `public/arquivos/`.
- Para criar uma disciplina nova, copie um bloco do catálogo e mude `slug`, `name` e `code`.
- Pode editar direto no site do GitHub (ícone de lápis no arquivo) e fazer *commit*: o site atualiza sozinho.

## Rodar no seu computador

Requer [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install
npm run dev       # abre em http://localhost:5173
npm run build     # gera a pasta dist/ (é o que vai ao ar)
npm run preview   # testa o build
```

## Detalhes técnicos

- **Rotas com `#`** (ex.: `/#/disciplina/projeto-integrador`): o GitHub Pages não tem servidor para redirecionar rotas, e assim o botão "recarregar" e os links compartilhados nunca dão erro 404.
- **`base: "./"`** no `vite.config.ts`: o site funciona em qualquer endereço, sem configurar o nome do repositório.
- Conteúdo vem de `src/data/disciplines.ts`; a busca da Home ignora acentos e também procura nos títulos dos materiais.

## Atenção sobre privacidade

O GitHub Pages é **público**: qualquer pessoa com o link vê e baixa tudo. Não publique aqui provas que ainda serão aplicadas, gabaritos de avaliações futuras ou dados pessoais de alunos. Se precisar restringir o acesso, o GitHub Pages privado exige plano Enterprise; a alternativa é manter os arquivos sensíveis no Google Drive (com permissão por e-mail) e publicar só o link.
