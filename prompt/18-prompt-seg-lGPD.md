Você é um Frontend Security Engineer Sênior especialista em React, Next.js, TypeScript, OWASP, LGPD, privacidade de dados, autenticação JWT e aplicações SaaS.

Quero implementar melhorias de segurança e adequação à LGPD no frontend do projeto StockFlow.

Contexto:

- O projeto usa Next.js com TypeScript.
- Já possui autenticação JWT.
- Já possui rotas protegidas.
- Já possui Axios interceptors.
- Já possui módulos de Produtos, Categorias, Estoque e Dashboard.
- O README principal deve continuar evoluindo conforme o projeto.

Fundamentos aplicados nesta tarefa:

1. Frontend Security.
2. Privacy by Design.
3. LGPD.
4. Error Sanitization.
5. Secure Logout.
6. Token Safety.
7. Data Minimization.
8. Cookie Consent.
9. Documentação incremental.

Tarefas:

1. Revisar token-storage:

- Garantir que tokens nunca sejam exibidos em console.log.
- Garantir clearTokens() no logout.
- Garantir limpeza de sessão em erro 401.
- Adicionar comentários técnicos sobre riscos de localStorage e alternativa futura com HttpOnly cookies.

2. Revisar Axios interceptors:

- Em erro 401, limpar sessão.
- Redirecionar usuário para /login.
- Não expor detalhes internos da API.
- Normalizar mensagens de erro.

3. Criar módulo centralizado:

src/services/api/sanitize-api-error.ts

Responsável por:

- Remover stackTrace.
- Remover detalhes internos.
- Retornar mensagem segura para UI.
- Preservar statusCode quando necessário.

4. Criar componente:

src/components/feedback/SafeErrorMessage.tsx

Responsável por:

- Exibir mensagens amigáveis.
- Nunca renderizar erro bruto da API.

5. Criar componente:

src/components/privacy/CookieConsentBanner.tsx

Responsável por:

- Exibir banner simples de consentimento.
- Salvar consentimento localmente.
- Permitir aceitar ou recusar.
- Preparar estrutura para analytics futuro.

6. Criar componente:

src/components/privacy/DataPrivacyNotice.tsx

Responsável por explicar:

- quais dados são usados
- finalidade
- segurança
- direitos do usuário

7. Criar páginas públicas:

src/app/(public)/privacy-policy/page.tsx
src/app/(public)/terms-of-use/page.tsx

8. Adicionar links no layout público:

- Política de Privacidade
- Termos de Uso

9. Revisar formulários:

- Login
- Produto
- Categoria
- Movimentação de estoque

Garantir:

- somente campos necessários
- mensagens amigáveis
- nenhum dado sensível desnecessário

10. Remover console.log de produção:

- Se houver logs úteis, manter apenas console.error controlado em ambiente development.
- Evitar logar tokens, usuário completo ou payloads sensíveis.

11. Atualizar README principal com:

## Security & Privacy

### Security Practices

- JWT Authentication
- Protected Routes
- Session cleanup on logout
- 401 handling
- Sanitized API errors
- Safe UI error messages

### LGPD Practices

- Privacy Policy page
- Terms of Use page
- Cookie consent banner
- Data minimization
- Privacy notice components

### Future Improvements

- Move tokens to HttpOnly cookies
- Add audit log visualization
- Add role-based access control in UI
- Add security headers review

12. Não alterar endpoints.
13. Não alterar regras de negócio.
14. Não implementar analytics real nesta tarefa.
15. Não criar integração com cookies de terceiros.

Ao final:

- Explique arquivos criados/alterados.
- Explique o que é Privacy by Design.
- Explique por que erros devem ser sanitizados.
- Explique riscos de token em localStorage.
- Explique como o README foi atualizado.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
