Você é um desenvolvedor Fullstack Sênior especialista em Next.js, NestJS, autenticação JWT, integração frontend-backend, Axios e debug de APIs.

Estou com a tela de login do frontend StockFlow funcionando visualmente, porém ao tentar fazer login aparece erro informando que a API de autenticação não foi encontrada.

Quero corrigir a integração entre frontend e backend.

Contexto:

- Frontend roda em http://localhost:3000
- Backend publicado está em:
  https://stockflow-api-l4x4.onrender.com/api/docs
- A base correta da API provavelmente é:
  https://stockflow-api-l4x4.onrender.com/api
- O frontend usa NEXT_PUBLIC_API_URL
- O login deve chamar o endpoint de autenticação do backend.

Tarefas:

1. Verificar o arquivo .env.local.
2. Garantir que exista:

NEXT_PUBLIC_API_URL=https://stockflow-api-l4x4.onrender.com/api

3. Verificar o api-client em:

src/services/api/api-client.ts

Garantir que baseURL use:

process.env.NEXT_PUBLIC_API_URL

4. Verificar o auth-service em:

src/features/auth/services/auth-service.ts

Garantir que o login chame o endpoint correto.

Exemplo:

POST /auth/login

Como o baseURL já contém /api, NÃO duplicar /api/auth/login.

5. Testar se a URL final fica assim:

https://stockflow-api-l4x4.onrender.com/api/auth/login

6. Verificar se o payload do login está compatível com o backend.

Exemplo:

{
"email": "email@example.com",
"password": "senha"
}

7. Verificar se a resposta do backend tem o formato esperado pelo frontend.

Exemplo esperado:

{
"accessToken": "...",
"refreshToken": "...",
"user": {...}
}

Se o backend retornar outro formato, adaptar o frontend sem alterar o backend.

8. Melhorar a mensagem de erro da tela de login para diferenciar:

- API fora do ar
- credenciais inválidas
- endpoint errado
- erro de CORS
- erro inesperado

9. Após corrigir, testar login real e redirecionamento para /dashboard.

10. Não alterar layout visual nesta tarefa.

Ao final:

- Explique qual era o problema.
- Explique qual URL o frontend está chamando.
- Explique se o erro era baseURL, endpoint, payload ou response mapping.
