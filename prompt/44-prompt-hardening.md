Você é um Staff Software Engineer especialista em segurança frontend, Next.js, produção, OWASP, LGPD, performance e revisão final de aplicações SaaS.

Quero fazer o hardening final do frontend do StockFlow antes de considerar o projeto pronto para divulgação.

Contexto:

- O projeto já está publicado na Vercel.
- Possui autenticação, modo demo, dashboard, produtos, categorias, estoque, auditoria, perfil, notificações, RBAC visual, PWA, i18n, Sentry, Storybook e testes.
- Quero revisar segurança, qualidade, performance e documentação.

Tarefas:

1. Revisar variáveis de ambiente:

- garantir que .env.local não esteja versionado
- garantir que .env.example esteja atualizado
- garantir que variáveis sensíveis não usem NEXT*PUBLIC* sem necessidade

2. Revisar logs:

- remover console.log
- nunca logar tokens
- nunca logar senhas
- nunca logar payloads sensíveis

3. Revisar segurança:

- evitar dangerouslySetInnerHTML
- sanitizar mensagens de erro
- validar formulários com Zod
- garantir logout seguro
- limpar sessão em 401

4. Revisar LGPD:

- banner de cookies
- política de privacidade
- termos de uso
- aviso de dados
- minimização de dados nos formulários

5. Revisar headers de segurança no Next.js:

- X-Frame-Options
- X-Content-Type-Options
- Referrer-Policy
- Permissions-Policy
- Content-Security-Policy básica, se possível sem quebrar o app

6. Revisar performance:

- build production
- imagens otimizadas
- imports desnecessários
- bundles muito grandes
- lazy loading quando fizer sentido

7. Revisar acessibilidade:

- aria-label
- contraste
- navegação por teclado
- botões com texto acessível
- formulários com labels

8. Revisar README:

- links da Vercel
- Swagger
- Storybook
- tecnologias
- screenshots
- funcionalidades
- comandos de execução

9. Criar documento:

docs/production-readiness.md

Com checklist:

- Segurança
- LGPD
- Performance
- Acessibilidade
- Testes
- Deploy
- Observabilidade

10. Rodar:

- npm run lint
- npm run typecheck
- npm run test
- npm run build

Ao final:

- Gere um relatório de prontidão.
- Liste correções feitas.
- Liste pendências futuras.
