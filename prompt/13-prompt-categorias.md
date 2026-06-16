Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, React Query, React Hook Form, Zod, arquitetura frontend escalável e UX de sistemas administrativos.

Quero implementar o módulo de Categorias no frontend do projeto StockFlow.

Contexto:

- O projeto já possui autenticação, layout privado, Design System, React Query, Axios e módulo de Produtos.
- Produtos possuem relacionamento com Categorias.
- Agora quero criar o CRUD visual de Categorias.

Fundamentos aplicados nesta tarefa:

1. Feature-Based Architecture.
2. CRUD Pattern.
3. Schema Validation.
4. Form Reuse.
5. React Query Mutations.
6. Cache Invalidation.
7. Relacionamento entre entidades.
8. Separation of Concerns.

Tarefas:

1. Criar estrutura:

src/features/categories/
├── components
├── hooks
├── schemas
├── services
├── types
└── constants

2. Criar tipos:

Category
CreateCategoryDTO
UpdateCategoryDTO
CategoryResponse
CategoryFilters

3. Criar query keys:

src/features/categories/constants/query-keys.ts

4. Criar service:

src/features/categories/services/category-service.ts

Com funções:

- findAll()
- findById()
- create()
- update()
- delete()

5. Criar hooks:

- use-categories.ts
- use-create-category.ts
- use-update-category.ts
- use-delete-category.ts

6. Criar schema:

src/features/categories/schemas/category-schema.ts

Campos:

- name
- description
- status

7. Criar componentes:

- CategoryForm.tsx
- CategoryTable.tsx
- CategoryFilters.tsx
- CreateCategoryDialog.tsx
- EditCategoryDialog.tsx
- DeleteCategoryDialog.tsx
- CategoryPagination.tsx

8. Criar página:

src/app/(private)/categories/page.tsx

9. A página deve ter:

- título e descrição
- botão “Nova categoria”
- busca
- filtro de status
- tabela
- paginação
- estados de loading, error e empty
- ações de editar e excluir

10. Atualizar navegação caso necessário para apontar para /categories.

11. Não alterar o módulo de produtos nesta tarefa, exceto se for necessário reaproveitar tipos ou componentes genéricos.

Ao final:

- Explique arquivos criados/alterados.
- Explique como Categorias se relacionam com Produtos.
- Explique por que cada feature tem services, hooks, schemas e components próprios.
- Explique cache invalidation no CRUD.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
