# Roteiro de gravação — CivicWatch

## Vídeo 1 — Explicação do código e testes, mínimo 8 minutos

### 1. Abertura

Diga: “Este é o CivicWatch, uma plataforma de monitoramento político desenvolvida em Node.js com Express, Sequelize, bcryptjs, Vitest, Supertest e Nock. O objetivo é permitir que usuários acompanhem políticos e propostas, enquanto administradores gerenciam dados e moderam conteúdos.”

Mostre no VS Code a raiz do projeto e o `package.json`.

### 2. Estrutura do projeto

Mostre `src/modules`. Diga: “O sistema foi organizado por módulos: auth, politician, proposal, comment, admin e external. Cada módulo possui Service, Controller, Rotas, Models e testes quando aplicável.”

### 3. Funcionalidade principal: cadastro e login

Abra `src/modules/auth/auth.service.js`.

Explique função por função:

- `register`: recebe dados puros, valida nome, e-mail, senha, duplicidade, gera hash com bcrypt e retorna usuário sanitizado.
- `login`: busca usuário por e-mail, valida bloqueio e compara a senha com bcrypt.
- `sanitizeUser`: remove a senha do retorno.

### 4. Demonstração de TDD

Abra `src/modules/auth/__tests__/auth.service.test.js`.

Diga: “Aqui estão os testes unitários que guiaram o desenvolvimento do cadastro e login. Primeiro foram escritos testes de falha, depois o código mínimo e depois a refatoração.”

Demonstre estes 5 testes:

1. Criação de usuário válido.
2. Rejeição de senhas diferentes.
3. Rejeição de e-mail duplicado.
4. Hash de senha antes de salvar.
5. Login com credenciais corretas.

### 5. Mocks

Mostre o `beforeEach` dos testes.

Diga: “O UserModel é um mock criado com `vi.fn()`. Assim eu testo regras de negócio sem depender de banco real.”

### 6. Controller e rotas

Abra `src/modules/auth/auth.controller.js` e `src/modules/auth/auth.routes.js`.

Diga: “O Controller recebe req e res, chama o Service e transforma o resultado em resposta HTTP. As rotas apenas direcionam cada endpoint para o Controller correto.”

### 7. Testes de integração

Abra `src/modules/auth/__tests__/auth.controller.test.js`.

Diga: “Os testes de integração usam Supertest para simular chamadas HTTP. O Service é mockado com `vi.mock()` para testar o comportamento da rota e do Controller.”

Execute:

```bash
npm test
```

Mostre todos os testes passando.

### 8. Cobertura

Execute:

```bash
npm run coverage
```

Diga: “A cobertura mostra quais arquivos foram exercitados pelos testes e ajuda a identificar caminhos ainda não testados.”

## Vídeo 2 — Demonstração com Postman/Insomnia, mínimo 10 minutos

### 1. Health check

Chamada: `GET http://localhost:3000/`

Diga: “Este endpoint confirma que a aplicação está online.”

### 2. Cadastro de usuário

Chamada: `POST /api/auth/register`

Body:

```json
{
  "name": "Administrador CivicWatch",
  "email": "admin@civicwatch.com",
  "password": "12345678",
  "confirmPassword": "12345678",
  "role": "admin"
}
```

Explique que o endpoint usa `auth.controller.js`, que chama `auth.service.js`, que aplica validações e hash bcrypt.

### 3. Login

Chamada: `POST /api/auth/login`

Body:

```json
{
  "email": "admin@civicwatch.com",
  "password": "12345678"
}
```

Mostre o retorno do usuário sem senha.

### 4. Cadastro de político

Chamada: `POST /api/politicians`

Body:

```json
{
  "name": "Ana Souza",
  "party": "ABC",
  "office": "Vereadora",
  "state": "RS",
  "categoryId": 1,
  "biography": "Atuação focada em transparência pública."
}
```

Explique que corresponde aos testes de `politician.service.test.js` e `politician.controller.test.js`.

### 5. Cadastro de proposta

Chamada: `POST /api/proposals`

Body:

```json
{
  "title": "Portal de Transparência Municipal",
  "summary": "Proposta para ampliar a publicação de dados públicos.",
  "politicianId": 1
}
```

### 6. Favoritar proposta

Chamada: `POST /api/proposals/favorite`

Body:

```json
{
  "targetType": "proposal",
  "targetId": 1
}
```

### 7. Comentários e avaliações

Chamada: `POST /api/comments`

Body:

```json
{
  "politicianId": 1,
  "text": "Atuação positiva na área de transparência.",
  "rating": 5
}
```

### 8. Notas pessoais

Chamada: `POST /api/notes`

Body:

```json
{
  "targetType": "politician",
  "targetId": 1,
  "content": "Acompanhar próximas votações.",
  "shared": true
}
```

### 9. Dashboard administrativo

Chamada: `GET /api/admin/dashboard`

Diga: “Este endpoint mostra estatísticas de engajamento: usuários, políticos, propostas e comentários pendentes.”

### 10. Encerramento

Diga: “O CivicWatch atende aos requisitos de arquitetura em camadas, TDD, testes unitários, integração HTTP, API externa mockada, cobertura e documentação técnica.”
