Você é um Frontend Engineer Sênior especialista em React, Next.js, TypeScript, React Query, Server State Management e arquitetura escalável.

Quero iniciar o módulo de Produtos consumindo dados reais da API do StockFlow.

Contexto:

- O projeto já possui autenticação JWT.
- Axios está configurado.
- React Query está configurado.
- Existe dashboard funcional.
- Agora quero criar o primeiro módulo de negócio da aplicação.

Fundamentos aplicados:

1. Server State.
2. Query Pattern.
3. Cache.
4. Feature-based architecture.
5. DTO Pattern.
6. Service Pattern.
7. Custom Hooks.
8. Separation of Concerns.

Tarefas:

1. Criar estrutura:

src/features/products/
├── services
├── hooks
├── types
├── components
└── pages

2. Criar tipos:

Product
CreateProductDTO
UpdateProductDTO
ProductResponse

3. Criar service:

src/features/products/services/product-service.ts

Funções:

- findAll()
- findById()
- create()
- update()
- delete()

Consumindo a API real.

4. Criar hook:

src/features/products/hooks/use-products.ts

Usando:

useQuery()

5. Criar query keys:

src/features/products/constants/query-keys.ts

6. Criar página:

src/app/(private)/products/page.tsx

7. Criar componente:

ProductTable.tsx

8. Exibir:

- nome
- sku
- categoria
- quantidade
- status

9. Implementar:

- loading state
- error state
- empty state

10. Utilizar:

- Card
- Table
- Skeleton
- EmptyState
- Alert

11. Não implementar criação ainda.
12. Apenas listagem de produtos.

Ao final:

- Explicar os arquivos criados.
- Explicar React Query Cache.
- Explicar Query Keys.
- Explicar diferença entre Client State e Server State.
- Explicar porque hooks encapsulam lógica.
