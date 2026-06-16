Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, UX para demonstrações, SaaS e arquitetura frontend.

Quero criar um Demo Data Mode para o projeto StockFlow.

Objetivo:
Popular todas as telas com dados realistas quando o modo demo estiver ativo.

Contexto:

- O projeto já possui:
  - Dashboard
  - Produtos
  - Categorias
  - Estoque
  - Auditoria
  - Perfil
- Já existe:
  NEXT_PUBLIC_ENABLE_DEMO_AUTH=true
- O sistema está publicado na Vercel.
- Quero que recrutadores possam visualizar o sistema funcionando mesmo sem backend.

Tarefas:

1. Criar estrutura:

src/demo/
├── products.ts
├── categories.ts
├── inventory.ts
├── audit.ts
├── dashboard.ts
└── profile.ts

2. Criar:
   src/demo/index.ts

3. Popular:

### Produtos

20 produtos

Exemplos:

- Mouse Gamer RGB
- Teclado Mecânico
- Monitor 27"
- Headset Wireless
- Webcam HD

Com:

- SKU
- estoque
- preço
- categoria

4. Categorias:

- Eletrônicos
- Periféricos
- Escritório
- Informática
- Acessórios

5. Dashboard:

- 120 produtos
- 8 alertas de estoque
- 15 categorias
- R$ 245.000 em estoque

6. Estoque:

30 movimentações

ENTRY
EXIT
ADJUSTMENT

7. Auditoria:

20 logs

CREATE_PRODUCT
UPDATE_PRODUCT
DELETE_PRODUCT
LOGIN
CREATE_CATEGORY

8. Perfil:

Nome:
Viviane Aguiar

Role:
Admin

Email:
demo@stockflow.com

9. Criar helper:

src/demo/is-demo-enabled.ts

10. Adaptar hooks:

use-products
use-categories
use-dashboard
use-inventory
use-audit

Quando:
NEXT_PUBLIC_ENABLE_DEMO_AUTH=true

retornar dados fake.

11. Exibir badge global:

"Demo Mode"

12. Adicionar informação no README:

## Demo Mode

O projeto possui modo demonstração com dados simulados para avaliação sem dependência da API.

13. Não remover integração real.
14. Não alterar contratos da API.
15. Não quebrar React Query.
