Você é um Staff Frontend Engineer especialista em Next.js, React, TypeScript, i18n, acessibilidade, SaaS global e arquitetura frontend escalável.

Quero implementar internacionalização no frontend do StockFlow.

Contexto:

- O projeto já possui Dashboard, Produtos, Categorias, Estoque, Auditoria, Perfil, Notificações, Dark Mode, PWA e modo demo.
- Quero preparar o sistema para português e inglês.
- O README principal deve continuar evoluindo.

Fundamentos aplicados:

1. Internationalization.
2. Localization.
3. Translation Dictionaries.
4. Locale Routing.
5. Accessibility.
6. Scalable UI Copy.

Tarefas:

1. Instalar biblioteca adequada para Next.js:

- next-intl

2. Criar estrutura:

src/i18n/
├── messages/
│ ├── pt-BR.json
│ └── en-US.json
├── config.ts
└── request.ts

3. Traduzir textos principais de:

- Login
- Register
- Dashboard
- Produtos
- Categorias
- Estoque
- Auditoria
- Perfil
- Notificações
- Privacidade
- Termos

4. Criar seletor de idioma:

src/components/layout/LanguageSwitcher.tsx

5. Adicionar no Header e, se fizer sentido, no layout público.

6. Garantir persistência da preferência de idioma.

7. Garantir que a aplicação continue funcionando em:

- pt-BR
- en-US

8. Atualizar README:

## Internationalization

### Locales

- pt-BR
- en-US

### Concepts

- i18n
- Localization
- Translation dictionaries
- Scalable UI copy

9. Não alterar regras de negócio.
10. Não quebrar modo demo.
11. Não quebrar PWA.
12. Não remover textos técnicos do README.

Ao final:

- Explique arquivos criados.
- Explique diferença entre i18n e l10n.
- Explique como adicionar novo idioma futuramente.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run build
