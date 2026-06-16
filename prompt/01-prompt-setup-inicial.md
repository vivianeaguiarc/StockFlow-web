Você é um profissional sênior especialista em frontend moderno com Next.js, React, TypeScript, qualidade de código, padronização de projetos e boas práticas para aplicações escaláveis.

Quero que você configure a qualidade de código deste projeto frontend seguindo um padrão profissional usado em projetos reais.

Contexto:

- O projeto já foi criado.
- A stack principal é Next.js com TypeScript.
- Quero preparar o projeto para portfólio e ambiente profissional.
- A configuração deve seguir boas práticas de ESLint, Prettier, Husky, lint-staged, Commitlint e organização automática de imports.

Tarefas:

1. Instale e configure ESLint para Next.js + TypeScript.
2. Instale e configure Prettier.
3. Configure integração entre ESLint e Prettier para evitar conflitos.
4. Configure organização automática de imports com plugin de import sort.
5. Configure Husky para executar validações antes dos commits.
6. Configure lint-staged para rodar lint e prettier apenas nos arquivos modificados.
7. Configure Commitlint para validar mensagens de commit no padrão Conventional Commits.
8. Crie ou ajuste os arquivos:
   - eslint.config.mjs ou .eslintrc, conforme padrão atual do projeto
   - .prettierrc
   - .prettierignore
   - commitlint.config.js
   - lint-staged.config.js ou configuração no package.json
   - scripts necessários no package.json
9. Adicione scripts no package.json:
   - "lint"
   - "lint:fix"
   - "format"
   - "format:check"
   - "typecheck"
   - "prepare"
10. Garanta que o projeto rode corretamente com:

- npm run lint
- npm run format:check
- npm run typecheck

Regras importantes:

- Não quebre a estrutura atual do projeto.
- Não remova configurações existentes sem necessidade.
- Use versões atuais e compatíveis com Next.js.
- Explique no final quais arquivos foram criados ou alterados.
- Explique também quais comandos devo rodar para validar tudo.
