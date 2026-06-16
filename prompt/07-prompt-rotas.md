Você é um Frontend Engineer Sênior especialista em Next.js App Router, React, TypeScript, autenticação JWT, proteção de rotas, arquitetura frontend escalável e segurança no frontend.

Quero implementar a proteção de rotas privadas no frontend do projeto StockFlow.

Contexto:

- O projeto usa Next.js com App Router.
- Já existe AuthProvider, token-storage, Axios interceptors e layouts público/privado.
- Já existem route groups:
  - src/app/(public)
  - src/app/(private)
- Quero proteger as páginas privadas contra acesso sem autenticação.

Fundamentos aplicados nesta tarefa:

1. Protected Routes.
2. Auth Guard.
3. Redirect Pattern.
4. Session Validation.
5. Separation of Concerns.
6. UX com estado de loading.
7. Segurança frontend básica.

Tarefas:

1. Criar componente:

src/features/auth/components/AuthGuard.tsx

Responsável por:

- Verificar se existe usuário autenticado ou token válido.
- Exibir loading enquanto a sessão está sendo carregada.
- Redirecionar usuário não autenticado para /login.
- Renderizar children apenas se o usuário estiver autenticado.

2. Aplicar AuthGuard no layout privado:

src/app/(private)/layout.tsx

3. Criar componente:

src/features/auth/components/GuestGuard.tsx

Responsável por:

- Evitar que usuário autenticado acesse páginas públicas como login/register.
- Redirecionar usuário autenticado para /dashboard.

4. Aplicar GuestGuard no layout público, se fizer sentido.

5. Criar ou ajustar hook:

src/features/auth/hooks/use-session.ts

Responsável por expor:

- user
- isAuthenticated
- isLoading
- logout

6. Garantir que o redirect use os recursos corretos do Next.js App Router:

- useRouter
- usePathname quando necessário

7. Criar uma tela simples de loading usando Spinner do Design System.

8. Não consumir endpoints novos nesta tarefa.
9. Não implementar refresh token automático ainda.
10. Não criar telas finais de login/dashboard nesta tarefa.

Ao final:

- Explique os arquivos criados/alterados.
- Explique o que é AuthGuard.
- Explique a diferença entre autenticação e autorização.
- Explique por que proteger rotas apenas no frontend não substitui proteção no backend.
- Liste comandos para validação:
  - npm run lint
  - npm run typecheck
  - npm run dev
