Você é um Frontend Engineer Sênior especialista em Next.js App Router, autenticação JWT, UX de desenvolvimento, feature flags e integração frontend-backend.

No projeto StockFlow, atualmente só consigo acessar a tela de login. As rotas privadas como /dashboard, /products, /categories e /inventory estão bloqueadas porque o login real com a API ainda não está funcionando.

Quero criar um modo demo/desenvolvimento para conseguir navegar pelas telas privadas enquanto a integração com backend é corrigida.

Objetivo:
Permitir acessar as telas internas em ambiente local sem remover a arquitetura de autenticação.

Tarefas:

1. Criar variável no .env.local.example:

NEXT_PUBLIC_ENABLE_DEMO_AUTH=true

2. Criar ou ajustar .env.local com:

NEXT_PUBLIC_ENABLE_DEMO_AUTH=true

3. Ajustar AuthProvider/AuthGuard para:

- Se NEXT_PUBLIC_ENABLE_DEMO_AUTH for "true", considerar um usuário demo autenticado.
- Permitir acesso a /dashboard, /products, /categories e /inventory.
- Manter o fluxo real de autenticação preservado.
- Não remover login real.
- Não remover token-storage.
- Não remover interceptors.

4. Criar usuário demo:

{
id: "demo-user",
name: "Usuário Demo",
email: "demo@stockflow.com",
role: "ADMIN"
}

5. Na tela de login, adicionar botão:

"Entrar em modo demo"

Esse botão deve:

- ativar sessão demo
- redirecionar para /dashboard

6. Criar aviso visual discreto no Header quando estiver em modo demo:

"Modo demo"

7. Garantir que isso só funcione quando:

NEXT_PUBLIC_ENABLE_DEMO_AUTH=true

8. Se a variável estiver false, usar apenas autenticação real.

9. Testar as rotas:

- /dashboard
- /products
- /categories
- /inventory
- /privacy-policy
- /terms-of-use

10. Não remover nenhuma proteção de rota.
11. Não transformar isso em solução de produção.
12. Adicionar comentário técnico indicando que modo demo é apenas para desenvolvimento e apresentação.

Ao final:

- Explique o que foi alterado.
- Explique como ativar/desativar o modo demo.
- Explique quais rotas agora podem ser acessadas.
