Você é um Frontend Engineer Sênior especialista em React, Next.js, TypeScript, Design Systems, Accessibility e arquitetura de componentes escaláveis.

Quero iniciar o Design System do projeto StockFlow.

Contexto:

- O projeto utiliza Next.js + TypeScript.
- A autenticação e infraestrutura já estão configuradas.
- Quero criar uma base reutilizável antes de desenvolver páginas.

Objetivo:
Criar a primeira versão do Design System da aplicação.

Tarefas:

1. Criar estrutura:

src/components/ui

2. Criar componentes base:

- Button
- Input
- Label
- Card
- Badge
- Spinner
- Skeleton
- Modal
- Alert
- EmptyState

3. Cada componente deve:

- Ser tipado com TypeScript
- Possuir props bem definidas
- Possuir variantes quando fizer sentido
- Ser reutilizável
- Seguir boas práticas de acessibilidade

4. Criar design tokens:

src/styles/tokens.ts

Com:

- cores
- espaçamentos
- border radius
- shadows
- breakpoints

5. Criar barrel exports:

index.ts

6. Criar documentação simples em:

src/components/ui/README.md

Explicando:

- responsabilidade de cada componente
- exemplos de uso

7. Não criar páginas.
8. Não criar regras de negócio.
9. Não acoplar componentes à API.

Ao final:

- Explique cada componente criado.
- Explique os conceitos de Design System.
- Explique o conceito de composição de componentes.
- Explique como os componentes podem evoluir futuramente.
