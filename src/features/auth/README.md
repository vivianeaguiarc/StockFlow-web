# `src/features/auth/`

Módulo de autenticação e proteção de rotas.

## Hooks

| Hook         | Responsabilidade                                                   |
| ------------ | ------------------------------------------------------------------ |
| `useAuth`    | Acesso ao contexto completo (`AuthProvider`)                       |
| `useSession` | API simplificada: `user`, `isAuthenticated`, `isLoading`, `logout` |
| `useLogin`   | Mutation de login com React Query                                  |

## Guards

| Componente   | Responsabilidade                                                    |
| ------------ | ------------------------------------------------------------------- |
| `AuthGuard`  | Protege rotas privadas — redireciona para `/login` sem sessão       |
| `GuestGuard` | Protege rotas públicas — redireciona autenticados para `/dashboard` |

## Login

| Arquivo                       | Responsabilidade               |
| ----------------------------- | ------------------------------ |
| `schemas/login-schema.ts`     | Validação Zod do formulário    |
| `components/LoginForm.tsx`    | Formulário com React Hook Form |
| `utils/login-error.ts`        | Mensagens de erro amigáveis    |
| `app/(public)/login/page.tsx` | Página de login                |

## Uso nos layouts

- `src/app/(private)/layout.tsx` → `AuthGuard`
- `src/app/(public)/layout.tsx` → `GuestGuard`
