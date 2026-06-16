Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, autenticação JWT, formulários, validação com Zod, React Hook Form, React Query e UX profissional.

Quero implementar a tela de login do projeto StockFlow.

Contexto:

- O projeto já possui AuthProvider, AuthGuard, GuestGuard, Axios, React Query e Design System.
- O backend já possui endpoint de login.
- Agora quero criar uma tela real de login integrada à autenticação.

Fundamentos aplicados nesta tarefa:

1. Controlled Forms.
2. Form Validation.
3. Schema Validation.
4. Mutation Pattern.
5. UX de loading e erro.
6. Separação entre UI, validação, hook e serviço.
7. Tipagem forte com TypeScript.

Tarefas:

1. Instalar e configurar, caso ainda não exista:
   - react-hook-form
   - zod
   - @hookform/resolvers

2. Criar schema de validação:

src/features/auth/schemas/login-schema.ts

Campos:

- email obrigatório
- email válido
- password obrigatório
- password com mínimo de caracteres compatível com o backend

3. Criar componente:

src/features/auth/components/LoginForm.tsx

Responsável por:

- Renderizar formulário de login
- Usar React Hook Form
- Usar zodResolver
- Exibir erros por campo
- Exibir loading durante envio
- Desabilitar botão enquanto envia
- Chamar useLogin
- Redirecionar para /dashboard após sucesso

4. Criar página:

src/app/(public)/login/page.tsx

Responsável por:

- Renderizar LoginForm
- Usar layout público existente
- Exibir título e descrição do sistema

5. Garantir integração com:

- AuthProvider
- useLogin
- token-storage
- Axios interceptor

6. Tratar erro de login:

- Credenciais inválidas
- Erro inesperado
- Falha de conexão

7. Não criar cadastro ainda.
8. Não criar dashboard completo ainda.

Ao final:

- Explique os arquivos criados/alterados.
- Explique o fluxo completo do login.
- Explique o que é React Hook Form.
- Explique por que usar Zod.
- Explique o conceito de Mutation em React Query.
- Liste comandos para validar:
  - npm run lint
  - npm run typecheck
  - npm run dev
