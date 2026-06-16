Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, React Query, React Hook Form, Zod, arquitetura frontend escalável e integração entre entidades de negócio.

Quero integrar Categorias ao formulário de Produtos no frontend do projeto StockFlow.

Contexto:

- O projeto já possui módulo de Produtos.
- O projeto já possui módulo de Categorias.
- Produtos possuem relacionamento com Categorias.
- O formulário de produtos já possui campo categoryId.
- Agora quero que esse campo use dados reais da API de Categorias.

Fundamentos aplicados nesta tarefa:

1. Relacionamento entre entidades no frontend.
2. Data Dependency.
3. Select dinâmico.
4. Reutilização de hooks.
5. Integração entre features.
6. Server State compartilhado.
7. UX de formulários.
8. Separation of Concerns.

Tarefas:

1. Atualizar ProductForm:

src/features/products/components/ProductForm.tsx

O campo categoryId deve deixar de ser input manual e virar um select dinâmico.

2. Usar hook de categorias:

src/features/categories/hooks/use-categories.ts

Para buscar categorias ativas.

3. Criar ou reutilizar componente Select do Design System:

src/components/ui/Select.tsx

Se ainda não existir, criar um Select reutilizável com:

- label
- placeholder
- error
- disabled
- options
- acessibilidade básica
- tipagem TypeScript

4. No ProductForm, o select de categorias deve:

- mostrar loading enquanto carrega categorias
- mostrar estado vazio caso não existam categorias
- desabilitar campo durante carregamento
- exibir mensagem amigável em caso de erro
- permitir selecionar categoryId

5. Garantir compatibilidade com:

- criação de produto
- edição de produto
- validação com Zod
- valores iniciais do formulário

6. Ajustar schema de produto se necessário:

- categoryId obrigatório
- mensagem amigável caso não selecione categoria

7. Não alterar o CRUD de Categorias.
8. Não alterar endpoints.
9. Não criar nova página nesta tarefa.

Ao final:

- Explique arquivos alterados/criados.
- Explique como uma feature pode consumir dados de outra sem acoplamento excessivo.
- Explique o conceito de data dependency.
- Explique por que o select dinâmico melhora a UX.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
