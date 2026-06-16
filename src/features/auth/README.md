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

## Uso nos layouts

- `src/app/(private)/layout.tsx` → `AuthGuard`
- `src/app/(public)/layout.tsx` → `GuestGuard`
