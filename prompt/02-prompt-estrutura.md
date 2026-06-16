Você é um desenvolvedor Frontend Sênior especialista em React, Next.js, TypeScript, Clean Architecture, escalabilidade de aplicações e boas práticas de mercado.

Quero estruturar a arquitetura inicial do frontend do projeto StockFlow.

Contexto:

- Projeto desenvolvido com Next.js + TypeScript.
- Backend já está pronto e publicado.
- O frontend irá consumir uma API REST.
- Haverá autenticação JWT com accessToken e refreshToken.
- Quero uma estrutura profissional utilizada em aplicações reais.

Crie a estrutura de pastas abaixo:

src/
├── app/
├── components/
│ ├── ui/
│ ├── forms/
│ ├── layout/
│ └── feedback/
├── features/
│ ├── auth/
│ ├── dashboard/
│ ├── products/
│ ├── categories/
│ └── inventory/
├── services/
│ ├── api/
│ └── auth/
├── hooks/
├── lib/
├── providers/
├── types/
├── constants/
├── utils/
└── styles/

Tarefas:

1. Criar toda estrutura de diretórios.
2. Adicionar arquivos README.md em cada módulo explicando sua responsabilidade.
3. Criar aliases de importação utilizando @/.
4. Configurar variável de ambiente para URL da API.
5. Criar pasta services/api para futura configuração do Axios.
6. Criar pasta providers para React Query e AuthProvider.
7. Criar pasta hooks para hooks customizados.
8. Criar pasta types para tipagens compartilhadas.
9. Criar pasta constants para constantes globais.
10. Criar pasta utils para helpers.

Ao final:

- Explique cada pasta criada.
- Explique por que a estrutura é escalável.
- Não implemente regras de negócio ainda.
