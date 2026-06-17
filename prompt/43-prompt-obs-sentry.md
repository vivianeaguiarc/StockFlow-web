Você é um Staff Frontend Engineer especialista em Next.js, React, TypeScript, observabilidade, Sentry, error tracking, performance monitoring e produção SaaS.

Quero implementar observabilidade frontend no projeto StockFlow usando Sentry.

Contexto:

- O projeto já está publicado na Vercel.
- Possui autenticação, Dashboard, Produtos, Categorias, Estoque, Auditoria, Perfil, Notificações, PWA, i18n e modo demo.
- Quero monitorar erros reais de produção sem expor dados sensíveis.
- O README principal deve continuar evoluindo.

Fundamentos aplicados:

1. Observability.
2. Error Tracking.
3. Performance Monitoring.
4. Production Debugging.
5. Privacy-safe Logging.
6. Frontend Reliability.

Tarefas:

1. Instalar Sentry para Next.js:

npm install @sentry/nextjs

2. Configurar Sentry:

npx @sentry/wizard@latest -i nextjs

3. Criar/ajustar arquivos:

- sentry.client.config.ts
- sentry.server.config.ts
- sentry.edge.config.ts
- instrumentation.ts, se necessário
- next.config.ts

4. Criar variável de ambiente:

NEXT_PUBLIC_SENTRY_DSN=

5. Garantir que:

- erros sejam capturados em produção
- dados sensíveis não sejam enviados
- tokens nunca sejam enviados
- payloads completos não sejam enviados
- usuário seja identificado apenas com id/email quando seguro

6. Configurar beforeSend para sanitizar:

- Authorization headers
- accessToken
- refreshToken
- password
- stack sensível
- dados pessoais desnecessários

7. Criar página/componente de teste apenas em desenvolvimento:

src/app/(private)/sentry-test/page.tsx

Disponível somente se NODE_ENV !== "production".

8. Criar Error Boundary global, se ainda não existir:

src/components/feedback/AppErrorBoundary.tsx

9. Integrar com:

- SafeErrorMessage
- Toasts
- páginas de erro do Next.js

10. Criar páginas:

- src/app/error.tsx
- src/app/not-found.tsx

11. Atualizar README:

## Observability

### Tools

- Sentry

### Recursos

- Error tracking
- Performance monitoring
- Error Boundary
- Sanitização de dados sensíveis
- Páginas de erro customizadas

### Privacy

- Tokens não são enviados
- Senhas não são enviadas
- Dados sensíveis são filtrados

12. Atualizar docs/deployment.md com variável Sentry.

13. Não quebrar build.
14. Não remover modo demo.
15. Não expor credenciais.

Ao final:

- Explique arquivos criados.
- Explique o que é observabilidade.
- Explique o que é Error Boundary.
- Explique como evitar vazamento de dados sensíveis no Sentry.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run build
