# Contrato da API

`stockflow-api.json` é um snapshot do contrato OpenAPI do [StockFlow-api](https://github.com/vivianeaguiarc/StockFlow-api), servido pela API em `/api/docs/openapi.json`.

Os tipos em `src/types/api/stockflow-api.d.ts` são gerados a partir dele com [`openapi-typescript`](https://openapi-ts.dev). Não edite esse arquivo à mão.

## Comandos

| Comando                               | O que faz                                                         |
| ------------------------------------- | ----------------------------------------------------------------- |
| `npm run api:spec -- <origem da API>` | Baixa o contrato atual da API e substitui o snapshot              |
| `npm run api:types`                   | Regenera os tipos a partir do snapshot                            |
| `npm run api:types:check`             | Falha se os tipos estiverem desatualizados em relação ao snapshot |

Exemplo: `npm run api:spec -- http://localhost:3333 && npm run api:types`.

## Como os tipos são usados

- `src/constants/api-paths.ts` usa `satisfies` contra os caminhos do contrato: um caminho que não exista no spec não compila.
- Testes de serviço usam `components["schemas"]` para montar respostas no formato do contrato. Se o contrato mudar, esses testes deixam de compilar.

## Origem do snapshot atual

Gerado a partir do código-fonte do StockFlow-api no commit `7b4a3ea`, com `getSwaggerSpec()` (o mesmo documento que a API serve). Antes de gerar, as 37 rotas do spec foram conferidas contra as rotas registradas no Express.
