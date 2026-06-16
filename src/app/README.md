# `src/app/`

Rotas e layouts do **Next.js App Router**.

## Estrutura

```
src/app/
├── layout.tsx              # Root layout (providers, fontes, metadata)
├── page.tsx                # Página inicial temporária
├── globals.css             # Estilos globais e tokens Tailwind
├── (public)/               # Route group — páginas públicas
│   └── layout.tsx          # Layout para login, cadastro, recuperação de senha
└── (private)/              # Route group — páginas autenticadas
    └── layout.tsx          # Layout com sidebar, header e proteção básica
```

## Route groups

Pastas entre parênteses — `(public)` e `(private)` — **não afetam a URL**. Servem para organizar layouts distintos sem prefixar rotas.

Exemplos:

- `(public)/login/page.tsx` → `/login`
- `(private)/dashboard/page.tsx` → `/dashboard`
- `(private)/products/page.tsx` → `/products`

## Importante

O App Router do Next.js usa **apenas um** diretório de rotas:

- `src/app/` (este projeto), **ou**
- `app/` na raiz do repositório

Se existir `app/` na raiz (mesmo só com `favicon.ico`), o Next.js **ignora** `src/app/` e as rotas retornam 404. Mantenha todas as rotas em `src/app/`.

## Convenções

- Layouts **não** contêm regras de negócio.
- Componentes visuais de estrutura ficam em `src/components/layout/`.
- Páginas futuras ficam dentro dos route groups apropriados.
