Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, Design Systems, Theme Provider, CSS Variables, acessibilidade e interfaces SaaS modernas.

Quero implementar Dark Mode no frontend do projeto StockFlow.

Contexto:

- O projeto já possui layout público e privado.
- Já possui Design System.
- Já possui autenticação, modo demo e integração com backend.
- Já possui páginas de Dashboard, Produtos, Categorias, Estoque, Privacidade e Termos.
- O README principal deve continuar evoluindo junto com o projeto.

Fundamentos aplicados nesta tarefa:

1. Theme Provider.
2. Context API.
3. Design Tokens.
4. CSS Variables.
5. Persistência de preferências.
6. Accessibility.
7. Documentação incremental.

Tarefas:

1. Criar ThemeProvider:

src/providers/theme-provider.tsx

Responsável por:

- controlar tema light/dark
- persistir preferência no localStorage
- aplicar classe no html ou body
- evitar hydration mismatch no Next.js
- respeitar preferência do sistema quando não houver tema salvo

2. Criar hook:

src/hooks/use-theme.ts

Deve expor:

- theme
- setTheme
- toggleTheme
- isDarkMode

3. Atualizar globals.css para usar CSS variables:

:root {
--background: ...
--foreground: ...
--card: ...
--border: ...
--primary: ...
}

.dark {
--background: ...
--foreground: ...
--card: ...
--border: ...
--primary: ...
}

4. Ajustar componentes do Design System para usarem tokens/variables:

- Button
- Input
- Card
- Badge
- Alert
- Skeleton
- Modal
- DataTable

5. Criar componente:

src/components/layout/ThemeToggle.tsx

Responsável por alternar tema claro/escuro.

6. Adicionar ThemeToggle no Header e, se fizer sentido, na tela de login.

7. Garantir acessibilidade:

- aria-label no botão
- contraste adequado
- focus visible
- não depender apenas de cor para comunicar status

8. Garantir que o tema funcione em:

- /login
- /dashboard
- /products
- /categories
- /inventory
- /privacy-policy
- /terms-of-use

9. Atualizar README principal com:

## Theme System

O projeto possui suporte a tema claro e escuro com ThemeProvider.

### Recursos

- Dark Mode
- Persistência da preferência
- CSS Variables
- Design Tokens
- Acessibilidade visual

### Conceitos aplicados

- Context API
- Theme Provider
- CSS Variables
- Responsive UI

10. Não alterar regras de negócio.
11. Não alterar integração com API.
12. Não remover modo demo.

Ao final:

- Explique arquivos criados/alterados.
- Explique o que é Theme Provider.
- Explique por que usar CSS Variables.
- Explique como evitar hydration mismatch no Next.js.
- Explique como o README foi atualizado.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
