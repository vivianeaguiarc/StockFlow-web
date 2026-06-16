Você é um Staff Frontend Engineer especialista em Next.js, Vercel, CI/CD, DevOps Frontend, Deploy em Produção e observabilidade.

Quero preparar o frontend do projeto StockFlow para deploy profissional na Vercel.

Contexto:

- O backend já está publicado na Render.
- O frontend utiliza Next.js + TypeScript.
- O frontend possui autenticação, dashboard, produtos, categorias, estoque, auditoria, perfil, dark mode, Storybook e testes.
- Quero disponibilizar o sistema online para recrutadores.

Fundamentos aplicados:

1. Frontend Deployment.
2. Environment Management.
3. CI/CD.
4. Production Readiness.
5. Release Management.
6. Observability.
7. Documentação incremental.

Tarefas:

1. Auditar variáveis de ambiente.

Criar:

.env.example

Com:

NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_ENABLE_DEMO_AUTH=

2. Garantir que:

- .env.local esteja no .gitignore
- Nenhuma credencial esteja commitada

3. Verificar build:

npm run build

Corrigir:

- erros de lint
- erros de typecheck
- erros de build

4. Verificar:

- páginas públicas
- páginas privadas
- modo demo
- integração real com backend

5. Revisar:

- loading states
- error states
- empty states

6. Verificar:

- Dark Mode
- Storybook
- Auth Guards
- Toasts

7. Criar documento:

docs/deployment.md

Explicando:

- deploy frontend
- deploy backend
- variáveis de ambiente
- troubleshooting

8. Atualizar README:

## Live Demo

Frontend:
[URL_VERCEL]

Backend:
[URL_RENDER]

Swagger:
[URL_SWAGGER]

Storybook:
[URL_STORYBOOK]

9. Criar seção:

## Deployment

### Frontend

- Vercel

### Backend

- Render

### Database

- PostgreSQL

### Cache

- Redis

10. Criar checklist:

docs/release-checklist.md

Itens:

- Build passando
- Testes passando
- Storybook funcionando
- Variáveis configuradas
- README atualizado
- Deploy validado

11. Explicar como realizar deploy na Vercel.

12. Não remover modo demo.
13. Não alterar regras de negócio.

Ao final:

- Gerar relatório de prontidão para produção.
- Informar possíveis problemas encontrados.
- Informar o que ainda falta antes do deploy.
