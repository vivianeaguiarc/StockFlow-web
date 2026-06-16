Você é um desenvolvedor Frontend Sênior especialista em Next.js, React, TypeScript, arquitetura frontend, consumo de APIs REST, React Query, autenticação JWT e boas práticas profissionais.

Quero configurar a infraestrutura inicial de comunicação do frontend com a API do projeto StockFlow.

Contexto:

- O projeto usa Next.js com TypeScript.
- O backend já existe e será consumido via API REST.
- Quero aplicar fundamentos importantes de frontend conforme a evolução do projeto.
- Nesta tarefa, o foco é infraestrutura, não criação de telas.

Fundamentos que devem ser aplicados:

1. Separação de responsabilidades.
2. Centralização da configuração HTTP.
3. Uso de variáveis de ambiente.
4. Provider Pattern.
5. Gerenciamento de estado assíncrono com React Query.
6. Tratamento inicial de erros.
7. Tipagem forte com TypeScript.

Tarefas técnicas:

1. Instale e configure:
   - axios
   - @tanstack/react-query
   - @tanstack/react-query-devtools

2. Crie o arquivo de variável de ambiente:
   - .env.local.example

Com a variável:

NEXT_PUBLIC_API_URL=http://localhost:3000

3. Crie uma instância centralizada do Axios em:

src/services/api/api-client.ts

Essa instância deve:

- Usar baseURL vinda de NEXT_PUBLIC_API_URL.
- Definir timeout.
- Definir headers padrão.
- Ter uma estrutura preparada para interceptors.

4. Crie um arquivo para tratamento padronizado de erros:

src/services/api/api-error.ts

Esse arquivo deve:

- Criar uma função para normalizar erros da API.
- Retornar uma mensagem amigável.
- Preservar statusCode quando existir.
- Ser tipado com TypeScript.

5. Crie o provider do React Query em:

src/providers/react-query-provider.tsx

Esse provider deve:

- Criar o QueryClient.
- Configurar staleTime.
- Configurar retry de forma controlada.
- Incluir ReactQueryDevtools apenas em ambiente de desenvolvimento.

6. Registre o provider no layout principal da aplicação.

7. Crie um arquivo:

src/services/api/index.ts

Para exportar os serviços da camada de API.

8. Adicione scripts ou ajustes necessários caso o projeto precise.

9. Não implemente autenticação JWT ainda.
10. Não crie telas nesta tarefa.

Ao final:

- Explique quais arquivos foram criados.
- Explique o que é React Query.
- Explique por que Axios deve ficar centralizado.
- Explique a diferença entre estado de servidor e estado de interface.
- Liste os comandos para validar:
  - npm run lint
  - npm run typecheck
  - npm run dev
