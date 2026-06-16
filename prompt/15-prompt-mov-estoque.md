Você é um Frontend Engineer Sênior especialista em React, Next.js, TypeScript, sistemas ERP, gestão de estoque, React Query e arquitetura escalável.

Quero implementar o módulo de Movimentação de Estoque do projeto StockFlow.

Contexto:

- O projeto já possui autenticação.
- Possui produtos.
- Possui categorias.
- Produtos possuem quantidade em estoque.
- O backend já possui endpoints de movimentação.

Fundamentos aplicados:

1. Domain Driven Frontend.
2. Transaction UX.
3. Conditional Forms.
4. Business Rules Visualization.
5. React Query Mutations.
6. Data Consistency.
7. Separation of Concerns.

Estrutura:

src/features/inventory/
├── components
├── hooks
├── schemas
├── services
├── types
└── constants

Tarefas:

1. Criar tipos:

- StockMovement
- CreateStockMovementDTO
- StockMovementResponse

2. Criar service:

- findAll()
- create()

3. Criar query keys.

4. Criar hooks:

- use-stock-movements.ts
- use-create-stock-movement.ts

5. Criar schema de movimentação.

Campos:

- productId
- movementType
- quantity
- reason
- notes

6. Tipos de movimentação:

- ENTRY
- EXIT
- ADJUSTMENT

7. Criar formulário:

StockMovementForm.tsx

8. Criar página:

src/app/(private)/inventory/page.tsx

9. A página deve conter:

- Histórico de movimentações
- Filtros
- Paginação
- Botão "Nova movimentação"

10. O formulário deve:

- carregar produtos reais
- validar quantidade
- mostrar feedback visual
- adaptar interface conforme movementType

11. Atualizar navegação.

12. Criar loading, error e empty states.

13. Não implementar transferência entre depósitos ainda.

14. Atualizar README principal.

Adicionar:

# Módulo de Estoque

## Funcionalidades

- Entrada de estoque
- Saída de estoque
- Ajustes de estoque
- Histórico de movimentações

## Conceitos aplicados

- React Query
- Form Validation
- Domain Driven Frontend
- Business Forms

15. Ao final explicar:

- arquitetura criada
- fluxo da movimentação
- como React Query atualiza os dados
