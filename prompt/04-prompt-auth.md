Você é um desenvolvedor Frontend Sênior especialista em Next.js, React, TypeScript, autenticação JWT, segurança frontend, Axios interceptors, React Query e arquitetura escalável.

Quero implementar a base de autenticação JWT no frontend do projeto StockFlow.

Contexto:

- O backend já possui autenticação com JWT.
- O frontend já tem infraestrutura com Axios e React Query.
- Quero aplicar conceitos importantes de frontend durante a evolução do projeto.

Fundamentos aplicados nesta tarefa:

1. Autenticação no frontend.
2. Gerenciamento de sessão.
3. Axios interceptors.
4. Separação entre camada de API, hooks e UI.
5. Tipagem de usuário autenticado.
6. Proteção inicial contra estado inconsistente.

Tarefas técnicas:

1. Criar os tipos:
   - AuthUser
   - AuthTokens
   - LoginRequest
   - LoginResponse

2. Criar service de autenticação em:
   src/features/auth/services/auth-service.ts

Com funções:

- login()
- logout()
- getMe(), se o backend tiver endpoint de usuário autenticado.

3. Criar módulo de armazenamento de tokens em:
   src/services/auth/token-storage.ts

Com funções:

- getAccessToken()
- getRefreshToken()
- setTokens()
- clearTokens()

4. Configurar interceptor do Axios para adicionar Authorization Bearer token nas requisições.

5. Criar AuthProvider em:
   src/providers/auth-provider.tsx

Responsável por:

- armazenar usuário autenticado
- controlar loading inicial da sessão
- expor login e logout
- limpar sessão em caso de erro

6. Criar hook:
   src/features/auth/hooks/use-auth.ts

Para acessar o contexto de autenticação.

7. Criar mutation de login com React Query:
   src/features/auth/hooks/use-login.ts

8. Não criar tela visual ainda.
9. Não implementar refresh token automático nesta tarefa, apenas preparar a estrutura para isso.
10. Garantir que o código esteja tipado e separado por responsabilidade.

Ao final:

- Explique quais arquivos foram criados.
- Explique o fluxo do login.
- Explique o que são interceptors.
- Explique por que o token-storage fica separado.
- Liste comandos para validar:
  - npm run lint
  - npm run typecheck
  - npm run dev
