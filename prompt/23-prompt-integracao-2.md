Você é um Fullstack Engineer Sênior especialista em Next.js, NestJS, React Query, Axios, JWT, integração frontend-backend, debug de APIs REST e arquitetura escalável.

Quero integrar o frontend do StockFlow com a API real do backend, mantendo o modo demo apenas como fallback de desenvolvimento.

Contexto:

- O frontend já possui modo demo e consigo acessar todas as páginas.
- O backend publicado está em:
  https://stockflow-api-l4x4.onrender.com/api/docs
- A base provável da API é:
  https://stockflow-api-l4x4.onrender.com/api
- O frontend usa NEXT_PUBLIC_API_URL.
- Quero validar login real, dashboard, produtos, categorias e estoque consumindo a API.

Fundamentos aplicados nesta tarefa:

1. Fullstack Integration.
2. API Contract Validation.
3. JWT Flow.
4. Response Mapping.
5. Error Handling.
6. Environment Configuration.
7. Debugging HTTP.
8. README evolutivo.

Tarefas:

1. Configurar .env.local:

NEXT_PUBLIC_API_URL=https://stockflow-api-l4x4.onrender.com/api
NEXT_PUBLIC_ENABLE_DEMO_AUTH=true

2. Garantir que api-client use:

process.env.NEXT_PUBLIC_API_URL

3. Validar o endpoint real de login consultando a documentação Swagger.

Verificar:

- rota correta
- payload correto
- formato da response
- nomes dos tokens
- dados do usuário

4. Ajustar auth-service para o contrato real do backend.

Validar se o login é:

POST /auth/login

E se o payload é:

{
"email": "email@example.com",
"password": "senha"
}

5. Ajustar response mapping caso o backend retorne algo como:

{
"accessToken": "...",
"refreshToken": "...",
"user": {...}
}

ou

{
"tokens": {
"accessToken": "...",
"refreshToken": "..."
},
"user": {...}
}

6. Validar endpoints reais de:

- produtos
- categorias
- movimentações de estoque
- dashboard, se existir

7. Ajustar services para os endpoints reais:

src/features/products/services/product-service.ts
src/features/categories/services/category-service.ts
src/features/inventory/services/stock-movement-service.ts
src/features/dashboard/services/dashboard-service.ts

8. Garantir que as URLs não dupliquem /api.

Correto:
https://stockflow-api-l4x4.onrender.com/api/auth/login

Errado:
https://stockflow-api-l4x4.onrender.com/api/api/auth/login

9. Garantir que Authorization Bearer token seja enviado nas rotas privadas.

10. Melhorar mensagens de erro:

- API offline
- credenciais inválidas
- erro de CORS
- endpoint não encontrado
- token expirado

11. Criar documento:

docs/frontend-backend-integration.md

Com:

- variável de ambiente usada
- endpoints consumidos
- payloads
- responses
- problemas encontrados
- ajustes feitos
- como testar local e produção

12. Atualizar README principal com:

## Frontend ↔ Backend Integration

### API Base URL

- Local API
- Production API

### Integrated Modules

- Authentication
- Products
- Categories
- Inventory
- Dashboard

### Demo Mode

O modo demo permite navegar pela interface sem depender da API durante desenvolvimento ou apresentação.

### Validation

- Login real
- JWT Bearer Token
- React Query cache
- CRUD modules

13. Não remover modo demo.
14. Não remover AuthGuard.
15. Não alterar layout visual nesta tarefa.

Ao final:

- Explique o que foi integrado.
- Explique quais endpoints estão funcionando.
- Explique o que ainda depende do backend.
- Explique como alternar entre modo demo e modo real.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
