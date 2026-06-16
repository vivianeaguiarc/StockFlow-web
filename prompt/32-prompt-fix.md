Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, UX de autenticação, LGPD, privacidade de dados e fluxos de onboarding.

Na tela de login do StockFlow existem pontos faltando:

1. Não aparece o banner/aviso para aceitar ou recusar coleta de dados/cookies.
2. Não existe link ou chamada para "Criar conta".
3. Não existe tela de criação de conta acessível pelo login.

Quero corrigir esses pontos mantendo a arquitetura atual.

Contexto:

- O projeto usa Next.js App Router.
- Já existe layout público.
- Já existe tela /login.
- Já existem componentes de privacidade como CookieConsentBanner e DataPrivacyNotice, se foram criados.
- Já existe preocupação com LGPD.
- Existe autenticação real e modo demo.

Tarefas:

1. Verificar se o componente CookieConsentBanner existe em:

src/components/privacy/CookieConsentBanner.tsx

ou

src/components/feedback/CookieConsentBanner.tsx

2. Garantir que o CookieConsentBanner seja renderizado globalmente no app, preferencialmente em:

src/app/layout.tsx

ou dentro de um provider global.

3. O banner deve:

- aparecer na primeira visita
- permitir aceitar
- permitir recusar
- salvar a decisão no localStorage
- não aparecer novamente após escolha
- ser compatível com Dark Mode
- ter links para /privacy-policy e /terms-of-use

4. Criar ou ajustar componente:

src/components/privacy/DataPrivacyNotice.tsx

Para aparecer na tela de login explicando:

- quais dados são coletados
- finalidade
- tratamento seguro
- link para Política de Privacidade

5. Atualizar LoginForm ou página /login para exibir:

- texto "Ainda não tem uma conta?"
- link/botão "Criar conta"
- redirecionamento para /register

6. Criar página pública:

src/app/(public)/register/page.tsx

7. Criar estrutura de cadastro:

src/features/auth/components/RegisterForm.tsx
src/features/auth/schemas/register-schema.ts
src/features/auth/hooks/use-register.ts

8. RegisterForm deve conter:

- nome
- e-mail
- senha
- confirmar senha
- checkbox obrigatório de aceite dos Termos de Uso e Política de Privacidade
- link para /terms-of-use
- link para /privacy-policy
- validação com Zod
- feedback de erro/loading

9. Criar função no auth-service:

register()

ou

signup()

conforme contrato do backend.

10. Se o backend ainda não tiver endpoint de cadastro funcionando:

- criar interface visual completa
- bloquear envio real com mensagem amigável:
  "Cadastro ainda não disponível nesta versão."
- deixar comentário técnico indicando endpoint futuro.

11. Ajustar GuestGuard para permitir acesso a:

- /login
- /register
- /privacy-policy
- /terms-of-use

12. Garantir que usuários autenticados sejam redirecionados de /login e /register para /dashboard.

13. Atualizar README principal com:

## Authentication UX

### Login

- Login com JWT
- Modo demo
- Aviso de privacidade

### Register

- Tela de criação de conta
- Validação com Zod
- Aceite de Termos e Política de Privacidade
- Preparado para integração com API

### LGPD

- Banner de consentimento
- Data Privacy Notice
- Links para termos e política

14. Não remover autenticação real.
15. Não remover modo demo.
16. Não quebrar layout público.

Ao final:

- Explique arquivos criados/alterados.
- Explique o fluxo de consentimento LGPD.
- Explique o fluxo de criação de conta.
- Explique como validar no navegador.
