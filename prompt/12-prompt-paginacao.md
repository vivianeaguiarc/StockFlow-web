Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, React Query, UX de tabelas administrativas, paginação, filtros, busca com debounce e arquitetura frontend escalável.

Quero implementar paginação, busca e filtros na listagem de produtos do projeto StockFlow.

Contexto:

- O projeto já possui módulo de produtos.
- Já existe listagem de produtos com React Query.
- Já existe CRUD visual de produtos.
- Agora quero melhorar a experiência da listagem para uso real.

Fundamentos aplicados nesta tarefa:

1. Pagination Pattern.
2. Search Pattern.
3. Filter State.
4. URL State.
5. Debounce.
6. Query Params.
7. Query Keys dinâmicas.
8. UX para tabelas administrativas.
9. Separation of Concerns.

Tarefas:

1. Criar tipos para filtros:

src/features/products/types/product-filters.ts

Campos:

- page
- limit
- search
- status
- categoryId
- minStock
- maxStock

2. Ajustar product-service:

src/features/products/services/product-service.ts

A função findAll deve aceitar filtros e enviar query params para API.

Exemplo:
GET /products?page=1&limit=10&search=mouse&status=active

3. Ajustar query keys:

src/features/products/constants/query-keys.ts

A query key deve considerar os filtros.

Exemplo:
['products', filters]

4. Criar hook de debounce:

src/hooks/use-debounce.ts

5. Criar hook para controlar filtros:

src/features/products/hooks/use-product-filters.ts

Responsável por:

- controlar search
- controlar status
- controlar página
- controlar limit
- opcionalmente sincronizar com URL search params

6. Atualizar use-products:

src/features/products/hooks/use-products.ts

Para receber filtros e usar React Query com query key dinâmica.

7. Criar componentes:

src/features/products/components/ProductFilters.tsx
src/features/products/components/ProductPagination.tsx

8. Atualizar Products page para usar:

- campo de busca
- filtro por status
- filtro por categoria, se já houver dados disponíveis
- paginação
- reset de filtros

9. Melhorar estados visuais:

- loading ao trocar página
- empty state considerando filtros
- error state amigável

10. Não implementar ordenação avançada ainda.
11. Não implementar TanStack Table ainda.
12. Não quebrar CRUD existente.

Ao final:

- Explique arquivos criados/alterados.
- Explique o que é debounce.
- Explique por que filtros devem entrar na query key.
- Explique a diferença entre estado local e estado na URL.
- Explique como paginação melhora performance.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
