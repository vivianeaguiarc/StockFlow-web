Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, autenticação JWT, UX de configurações, privacidade de dados, React Hook Form, Zod e arquitetura frontend escalável.

Quero implementar a página de Perfil do Usuário e Configurações da Conta no frontend do projeto StockFlow.

Contexto:

- O projeto já possui autenticação, modo demo, integração com backend, layout privado, Dark Mode, notificações globais, auditoria visual e práticas de segurança/LGPD.
- O usuário autenticado já existe no AuthProvider.
- Quero criar uma tela onde o usuário possa visualizar os próprios dados e preparar futuras configurações.
- O README principal deve continuar evoluindo junto com o projeto.

Fundamentos aplicados nesta tarefa:

1. User Profile Pattern.
2. Account Settings.
3. Authenticated User State.
4. Form Validation.
5. Privacy by Design.
6. Data Minimization.
7. Documentação incremental.

Tarefas:

1. Criar estrutura:

src/features/profile/
├── components
├── hooks
├── schemas
├── services
├── types
└── constants

2. Criar tipos:

- UserProfile
- UpdateProfileDTO
- ChangePasswordDTO

3. Criar service:

src/features/profile/services/profile-service.ts

Com funções:

- getProfile()
- updateProfile()
- changePassword()

4. Criar hooks:

- use-profile.ts
- use-update-profile.ts
- use-change-password.ts

5. Criar schemas:

- profile-schema.ts
- change-password-schema.ts

6. Criar componentes:

- ProfileForm.tsx
- ChangePasswordForm.tsx
- AccountSecurityCard.tsx
- AccountPrivacyCard.tsx
- ProfileSummaryCard.tsx

7. Criar página:

src/app/(private)/profile/page.tsx

8. A página deve conter:

- resumo do usuário
- formulário de dados básicos
- formulário de alteração de senha
- card de segurança da conta
- card de privacidade de dados

9. Dados editáveis sugeridos:

- name
- email, se backend permitir
- avatarUrl, apenas como campo preparado/futuro se não houver upload

10. Alteração de senha:

- currentPassword
- newPassword
- confirmPassword

11. Garantir:

- validação com Zod
- mensagens amigáveis
- loading states
- erro sanitizado
- toast de sucesso/erro
- modo demo sem quebrar

12. Adicionar navegação:

Perfil → /profile

13. No UserMenu/Header:

- adicionar link para Perfil
- manter logout funcionando

14. LGPD/Privacidade:

- mostrar texto explicando que o sistema utiliza apenas dados necessários para autenticação e operação da conta.
- preparar card com opção futura de solicitação de exclusão/exportação de dados, sem implementar ação real.

15. Atualizar README principal com:

## User Profile

O projeto possui área de perfil do usuário e configurações básicas da conta.

### Recursos

- Visualização de dados do usuário
- Atualização de perfil
- Alteração de senha
- Cards de segurança e privacidade
- Preparação para direitos LGPD

### Conceitos aplicados

- User Profile Pattern
- Account Settings
- Privacy by Design
- Form Validation
- Authenticated User State

16. Não implementar upload real de avatar nesta tarefa.
17. Não implementar exclusão de conta nesta tarefa.
18. Não alterar regras de negócio do backend.

Ao final:

- Explique arquivos criados/alterados.
- Explique o fluxo de perfil.
- Explique por que essa tela é importante para privacidade/LGPD.
- Explique como o README foi atualizado.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
