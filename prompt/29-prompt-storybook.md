Você é um Frontend Engineer Sênior especialista em React, Next.js, TypeScript, Storybook, Design Systems, Component Driven Development e documentação técnica.

Quero implementar Storybook no frontend do projeto StockFlow.

Contexto:

- O projeto já possui Design System com componentes UI.
- Já possui testes frontend com Vitest e React Testing Library.
- Quero documentar componentes reutilizáveis para deixar o projeto mais profissional.
- O README principal deve continuar evoluindo junto com o projeto.

Fundamentos aplicados nesta tarefa:

1. Component Driven Development.
2. Design System Documentation.
3. UI Playground.
4. Visual Testing básico.
5. Reusabilidade.
6. Documentação incremental.

Tarefas:

1. Instalar e configurar Storybook para Next.js:

npx storybook@latest init

2. Garantir compatibilidade com:

- Next.js
- TypeScript
- CSS global
- ThemeProvider
- Dark Mode

3. Criar stories para componentes UI:

- Button
- Input
- Card
- Badge
- Alert
- Modal
- Spinner
- Skeleton
- EmptyState
- DataTable

4. Criar stories para componentes de feedback:

- SafeErrorMessage
- CookieConsentBanner

5. Criar stories para componentes de layout:

- Header
- Sidebar
- ThemeToggle

6. Criar configuração de decorators:

.storybook/preview.ts

Para envolver stories com:

- ThemeProvider
- ToastProvider, se necessário
- estilos globais

7. Adicionar scripts no package.json:

- "storybook"
- "build-storybook"

8. Garantir que rode:
   npm run storybook

9. Atualizar README principal com:

## Storybook

O projeto utiliza Storybook para documentação visual dos componentes.

### Recursos

- Catálogo de componentes
- Teste visual manual
- Suporte a ThemeProvider
- Stories para Design System
- Stories para layout e feedback

### Conceitos aplicados

- Component Driven Development
- Design System Documentation
- UI Playground

10. Não alterar regras de negócio.
11. Não alterar integração com API.

Ao final:

- Explique arquivos criados/alterados.
- Explique o que é Storybook.
- Explique o que é Component Driven Development.
- Explique como rodar o Storybook.
