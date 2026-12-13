# Pasta de arquivos do portal

Coloque aqui os PDFs, slides e provas que quiser hospedar no próprio site.
Tudo que estiver nesta pasta fica disponível em `arquivos/...`.

Exemplo: o arquivo `public/arquivos/eletronica/diodos.pdf` é referenciado em
`src/data/disciplines.ts` como:

    { title: "Diodos e retificadores", url: "arquivos/eletronica/diodos.pdf" }

Dicas:
- Use nomes sem espaços nem acentos (`lista-1-circuitos.pdf`).
- O GitHub recusa arquivos acima de 100 MB e recomenda repositórios abaixo de 1 GB.
  Para vídeos ou arquivos grandes, use o Google Drive/YouTube e cole o link em `url`.
- Provas anteriores ficam visíveis para qualquer pessoa com o link do site.
