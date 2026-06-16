Você é um Frontend Engineer Sênior especialista em Next.js App Router, React, TypeScript, arquitetura frontend escalável, Design System, layouts protegidos, responsividade e experiência do usuário.

Quero implementar a estrutura de layouts do frontend do projeto StockFlow.

Contexto:

- O projeto usa Next.js com App Router e TypeScript.
- Já existe uma infraestrutura inicial de API, autenticação JWT, providers e Design System.
- Agora quero criar a base visual da aplicação, separando páginas públicas e privadas.
- Não quero implementar regras de negócio nesta tarefa.

Fundamentos que devem ser aplicados:

1. Layout Pattern.
2. Composition Pattern.
3. Separation of Concerns.
4. Responsive Design.
5. Protected Layouts.
6. Public Layouts.
7. App Router Route Groups.
8. Componentização reutilizável.

Tarefas:

1. Criar route groups no App Router:

src/app/(public)
src/app/(private)

2. Criar layout público:

src/app/(public)/layout.tsx

Responsável por páginas como:

- login
- cadastro
- recuperação de senha

3. Criar layout privado:

src/app/(private)/layout.tsx

Responsável por páginas autenticadas como:

- dashboard
- produtos
- categorias
- estoque

4. Criar componentes de layout:

src/components/layout/AppShell.tsx
src/components/layout/Sidebar.tsx
src/components/layout/Header.tsx
src/components/layout/MainContent.tsx
src/components/layout/NavItem.tsx
src/components/layout/UserMenu.tsx
src/components/layout/MobileSidebar.tsx

5. O layout privado deve conter:

- Sidebar desktop
- Header
- Área principal de conteúdo
- Menu mobile responsivo
- Espaço para informações do usuário
- Botão de logout preparado, mas sem regra complexa

6. O layout público deve conter:

- Estrutura centralizada
- Área para branding do StockFlow
- Área para formulário
- Responsividade

7. Criar constante de navegação:

src/constants/navigation.ts

Com itens:

- Dashboard
- Produtos
- Categorias
- Estoque
- Relatórios
- Configurações

8. Usar componentes do Design System criados anteriormente quando fizer sentido.

9. Garantir responsividade básica:

- Desktop com sidebar fixa
- Mobile com menu recolhível
- Conteúdo fluido

10. Não criar páginas completas ainda.
11. Não consumir API nesta tarefa.
12. Não implementar autenticação avançada nesta tarefa.

Ao final:

- Explique os arquivos criados.
- Explique a diferença entre layout público e privado.
- Explique o que são route groups no App Router.
- Explique como o layout favorece escalabilidade.
- Liste os comandos para validar:
  - npm run lint
  - npm run typecheck
  - npm run dev
