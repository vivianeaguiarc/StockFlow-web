Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, TanStack Table, UX de tabelas administrativas, arquitetura frontend escalável e documentação técnica para projetos profissionais.

Quero implementar uma tabela profissional reutilizável no frontend do projeto StockFlow usando TanStack Table.

Contexto:

- O projeto já possui módulos de Produtos, Categorias e Movimentações de Estoque.
- Já existem tabelas simples nesses módulos.
- Agora quero padronizar a experiência de tabelas usando TanStack Table.
- O README principal deve continuar evoluindo junto com o projeto.

Fundamentos aplicados nesta tarefa:

1. Data Table Pattern.
2. Headless UI Pattern.
3. Column Definition.
4. Sorting.
5. Row Actions.
6. Reusable Components.
7. Table State Management.
8. Separation of Concerns.
9. Documentação incremental no README.

Tarefas:

1. Instalar TanStack Table:

npm install @tanstack/react-table

2. Criar componente reutilizável:

src/components/ui/DataTable.tsx

Esse componente deve:

- Receber data
- Receber columns
- Renderizar header e rows
- Suportar sorting
- Suportar estado vazio
- Suportar loading
- Suportar error
- Ser genérico com TypeScript
- Não ser acoplado a Produtos, Categorias ou Estoque

3. Criar componente auxiliar, se necessário:

src/components/ui/DataTableColumnHeader.tsx

Responsável por:

- Renderizar título da coluna
- Controlar ordenação
- Exibir indicador visual de sorting

4. Refatorar tabelas existentes para usar DataTable:

- ProductTable.tsx
- CategoryTable.tsx
- StockMovementTable.tsx, se já existir

5. Criar arquivos de colunas por feature:

src/features/products/components/product-columns.tsx
src/features/categories/components/category-columns.tsx
src/features/inventory/components/stock-movement-columns.tsx

6. Cada arquivo de colunas deve definir:

- colunas principais
- badges de status quando necessário
- ações por linha
- renderização customizada quando fizer sentido

7. Garantir que ações de editar/excluir continuem funcionando.

8. Garantir que loading, empty e error states continuem funcionando.

9. Não implementar seleção em massa ainda.
10. Não implementar exportação CSV ainda.
11. Não alterar endpoints da API.

12. Atualizar README principal.

Adicionar seção:

## Data Tables

O projeto utiliza TanStack Table para criação de tabelas reutilizáveis, performáticas e desacopladas das regras de negócio.

### Recursos implementados

- Colunas tipadas
- Ordenação
- Estados de loading, vazio e erro
- Ações por linha
- Reuso em múltiplas features

### Módulos que utilizam DataTable

- Produtos
- Categorias
- Movimentações de estoque

Ao final:

- Explique arquivos criados/alterados.
- Explique o que é TanStack Table.
- Explique o conceito de Headless UI.
- Explique por que separar columns por feature.
- Explique como o README foi atualizado.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
