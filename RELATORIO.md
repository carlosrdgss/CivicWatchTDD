# RELATÓRIO TÉCNICO — CivicWatch

## 1. Visão geral

O **CivicWatch** é uma plataforma de monitoramento político onde usuários acompanham perfis políticos, propostas, favoritos, notas pessoais, comentários e avaliações. Administradores possuem rotas protegidas para gerenciar perfis, propostas, usuários e moderação.

## 2. Arquitetura

```mermaid
flowchart LR
  Client[Cliente/Postman/Navegador] --> Routes[Routes Express]
  Routes --> Controller[Controllers]
  Controller --> Service[Services]
  Service --> Model[Models Sequelize]
  Model --> DB[(SQLite/MySQL via Sequelize)]
  Service --> External[API Pública Mockada]
  Unit[Vitest Unitário] --> Service
  Int[Supertest Integração] --> Controller
  Api[Nock API Tests] --> External
```

## 3. Funcionalidade principal escolhida para TDD

A funcionalidade principal é **Cadastro e Login de Usuários**.

### Regras de negócio

- Nome com no mínimo 3 caracteres.
- E-mail obrigatório e válido.
- Senha e confirmação devem coincidir.
- Senha com no mínimo 8 caracteres.
- E-mail não pode estar duplicado.
- Senha deve ser salva com hash bcrypt.
- Login rejeita usuário inexistente, senha incorreta e usuário bloqueado.
- Dados retornados nunca incluem senha.

## 4. Aplicação do ciclo Red-Green-Refactor

### Ciclo 1 — Senhas diferentes

**Red:** foi criado um teste esperando erro quando `password` e `confirmPassword` são diferentes.  
**Green:** foi implementado o `if (password !== confirmPassword)`.  
**Refactor:** a validação ficou dentro do Service, isolada do HTTP.

### Ciclo 2 — E-mail duplicado

**Red:** foi criado teste mockando `UserModel.findOne()` para retornar usuário existente.  
**Green:** o Service passou a consultar o Model injetado.  
**Refactor:** uso de injeção de dependência, permitindo trocar Model real por mock nos testes.

### Ciclo 3 — Login seguro

**Red:** testes para usuário inexistente, bloqueado e senha incorreta.  
**Green:** implementação de `bcrypt.compare()`.  
**Refactor:** criação de `sanitizeUser()` para impedir retorno de senha.

## 5. Exemplos de testes unitários

### Teste 1 — Senhas diferentes

Verifica que o cadastro falha quando a senha e confirmação são diferentes.

```js
await expect(service.register({ ...valid, confirmPassword: '87654321' }, UserModel))
  .rejects.toThrow('As senhas não coincidem.');
```

### Teste 2 — E-mail duplicado

Mocka o banco para simular um e-mail já cadastrado.

```js
UserModel.findOne.mockResolvedValue({ id: 9 });
await expect(service.register(valid, UserModel))
  .rejects.toThrow('Este e-mail já está cadastrado.');
```

### Teste 3 — Hash de senha

Garante que a senha salva não é o texto original e que o bcrypt consegue validá-la.

```js
expect(saved.password).not.toBe('12345678');
expect(await bcrypt.compare('12345678', saved.password)).toBe(true);
```

## 6. Mocks utilizados

- `vi.fn()` para simular Models Sequelize.
- `vi.mock()` para isolar Controllers dos Services em testes HTTP.
- `nock` para simular API externa pública.
- Injeção de dependência nos Services para facilitar testes.

## 7. Testes implementados

- Mais de 30 testes no total.
- Testes unitários de Service.
- Testes de integração HTTP com Supertest.
- Testes de API externa com Nock.

## 8. Refatorações realizadas

### Refatoração 1 — Separação Service/Controller

**Antes:** a tendência seria colocar validações diretamente nas rotas.  
**Depois:** regras ficaram em Services e HTTP ficou nos Controllers.  
**Benefício:** testes rápidos, isolados e sem servidor real.

### Refatoração 2 — Sanitização centralizada do usuário

**Antes:** cada retorno poderia montar manualmente os dados do usuário.  
**Depois:** criada função `sanitizeUser()`.  
**Benefício:** reduz risco de retornar senha por engano.

## 9. Cobertura de código

O comando `npm run coverage` gera relatório de cobertura. A cobertura foi usada para identificar Services e Controllers com caminhos não testados, guiando a criação de cenários de erro e sucesso.

## 10. Lições aprendidas

O TDD ajudou a transformar requisitos em comportamento verificável. A principal vantagem foi poder evoluir o código com confiança, principalmente nas validações, autenticação e moderação. O maior desafio foi organizar testes de integração sem depender de banco real, resolvido com mocks no Controller e Services isolados.
