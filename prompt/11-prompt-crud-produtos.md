Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, React Query, React Hook Form, Zod, UX de CRUDs administrativos e arquitetura frontend escalável.

Quero implementar o CRUD visual de Produtos no frontend do projeto StockFlow.

Contexto:

- A tela inicial de login já está acessível.
- O projeto já possui layout privado, autenticação, React Query, Axios e página de produtos.
- O módulo de produtos já possui service, hooks, tipos e listagem inicial.
- Agora quero criar criação, edição e exclusão de produtos.

Fundamentos aplicados nesta tarefa:

1. CRUD Pattern.
2. Form Validation.
3. Schema Validation.
4. Mutation Pattern.
5. Cache Invalidation.
6. Modal/Dialog Pattern.
7. UX de loading, erro e confirmação.
8. Separation of Concerns.

Tarefas:

1. Criar schema:

src/features/products/schemas/product-schema.ts

Campos esperados:

- name
- sku
- description
- categoryId
- quantity
- minQuantity
- price
- status

2. Criar formulário reutilizável:

src/features/products/components/ProductForm.tsx

Responsável por:

- Criar produto
- Editar produto
- Usar React Hook Form
- Usar Zod
- Exibir erros por campo
- Desabilitar botão durante submit
- Aceitar initialData quando for edição

3. Criar mutations:

src/features/products/hooks/use-create-product.ts
src/features/products/hooks/use-update-product.ts
src/features/products/hooks/use-delete-product.ts

Cada mutation deve:

- Chamar product-service
- Tratar erro
- Invalidar query de produtos após sucesso
- Exibir feedback visual se já houver toast no projeto

4. Criar componentes:

src/features/products/components/CreateProductDialog.tsx
src/features/products/components/EditProductDialog.tsx
src/features/products/components/DeleteProductDialog.tsx

5. Atualizar ProductTable para incluir ações:

- Editar
- Excluir

6. Atualizar Products page para incluir:

- Botão “Novo produto”
- Modal de criação
- Integração com dialogs de edição/exclusão

7. Não implementar upload de imagem nesta tarefa.
8. Não implementar filtros avançados nesta tarefa.
9. Não implementar paginação ainda.

Ao final:

- Explique arquivos criados/alterados.
- Explique o fluxo de criação, edição e exclusão.
- Explique o que é cache invalidation.
- Explique por que ProductForm deve ser reutilizável.
- Liste comandos de validação:
  - npm run lint
  - npm run typecheck
  - npm run dev
