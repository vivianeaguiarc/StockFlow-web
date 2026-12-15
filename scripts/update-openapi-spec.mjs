/**
 * Atualiza o snapshot do contrato OpenAPI do StockFlow-api.
 *
 * Uso:
 *   npm run api:spec -- https://stockflow-api.exemplo.com
 *   OPENAPI_URL=http://localhost:3333 npm run api:spec
 *
 * Baixa `<origem>/api/docs/openapi.json`, grava em `openapi/stockflow-api.json`
 * e regenera os tipos em seguida (`npm run api:types`).
 */
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const origin = process.argv[2] ?? process.env.OPENAPI_URL;

if (!origin) {
  console.error("Informe a origem da API: npm run api:spec -- <url> (ou OPENAPI_URL).");
  process.exit(1);
}

const specUrl = new URL("/api/docs/openapi.json", origin);
const response = await fetch(specUrl);

if (!response.ok) {
  console.error(`Falha ao baixar ${specUrl}: HTTP ${response.status}`);
  process.exit(1);
}

const spec = await response.json();

if (typeof spec.openapi !== "string" || !spec.paths) {
  console.error(`${specUrl} não retornou um documento OpenAPI.`);
  process.exit(1);
}

const target = fileURLToPath(new URL("../openapi/stockflow-api.json", import.meta.url));
await writeFile(target, `${JSON.stringify(spec, null, 2)}\n`);

console.log(
  `Contrato atualizado a partir de ${specUrl} (${Object.keys(spec.paths).length} rotas).`,
);
console.log("Rode `npm run api:types` para regenerar os tipos.");
