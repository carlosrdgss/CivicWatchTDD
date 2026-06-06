# CivicWatch - Plataforma de Monitoramento Político

Sistema Node.js/Express desenvolvido com arquitetura modular e foco em TDD.

## Como executar

```bash
npm install
cp .env.example .env
npm test
npm run coverage
npm start
```

Acesse: `http://localhost:3000`

## Credenciais de demonstração

Após rodar a aplicação, cadastre um usuário pela interface ou pela API `POST /api/auth/register`.
Para demonstrar painel administrativo, use o endpoint de cadastro com `role: "admin"` no corpo da requisição.

## Funcionalidades

- Cadastro e login com hash de senha via bcryptjs.
- Perfis políticos por categoria.
- Favoritos de políticos e propostas.
- Notas pessoais e opiniões compartilháveis.
- Comentários e avaliações.
- Dashboard administrativo com estatísticas.
- Gerenciamento de políticos, propostas, categorias e usuários.
- Moderação de conteúdos.
- Testes unitários, integração HTTP e API externa mockada.

## Comandos principais

```bash
npm test          # executa todos os testes
npm run coverage  # gera cobertura de código
npm run lint      # análise estática
npm start         # inicia o servidor
```
