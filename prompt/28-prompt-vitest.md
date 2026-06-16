Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, Vitest, React Testing Library, testes de componentes e qualidade de software.

Quero implementar a base de testes frontend no projeto StockFlow.

Fundamentos aplicados:

1. Testes unitários.
2. Testes de componentes.
3. Testes de hooks.
4. Testing Library.
5. Mock de API.
6. Testabilidade.
7. README evolutivo.

Tarefas:

1. Instalar dependências:
   npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom

2. Criar configuração:

- vitest.config.ts
- src/test/setup.ts

3. Adicionar scripts no package.json:

- "test"
- "test:watch"
- "test:coverage"

4. Criar testes para componentes UI:

- Button
- Input
- Card
- Badge
- SafeErrorMessage

5. Criar testes para Auth:

- AuthGuard
- GuestGuard
- LoginForm

6. Criar testes para Produtos:

- ProductForm
- ProductTable
- hooks de create/update/delete usando mocks

7. Criar testes para Categorias:

- CategoryForm
- CategoryTable

8. Criar mocks de providers:

- ReactQueryProvider
- AuthProvider mockado
- ThemeProvider, se necessário

9. Criar helper:
   src/test/test-utils.tsx

Responsável por renderizar componentes com providers.

10. Garantir que testes rodem com:
    npm run test

11. Atualizar README principal com:

## Frontend Testing

### Tools

- Vitest
- React Testing Library
- Jest DOM
- User Event

### Test Coverage

- UI Components
- Auth Flow
- Forms
- Tables
- Hooks

12. Não alterar regras de negócio.
13. Não alterar layout visual.

Ao final:

- Explique arquivos criados/alterados.
- Explique diferença entre teste unitário e teste de componente.
- Explique por que Testing Library testa comportamento e não implementação.
- Explique como rodar os testes.
