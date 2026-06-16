import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const rootAppDir = path.join(root, "app");
const srcAppDir = path.join(root, "src", "app");

if (!fs.existsSync(srcAppDir)) {
  console.error(
    "\n[stockflow] ERRO: src/app/ não encontrado. Este projeto usa src/app como App Router.\n",
  );
  process.exit(1);
}

if (fs.existsSync(rootAppDir)) {
  const entries = fs.readdirSync(rootAppDir);

  if (entries.length > 0) {
    console.error("\n[stockflow] ERRO: conflito de App Router detectado.\n");
    console.error("Existe uma pasta app/ na raiz do projeto:", entries.join(", "));
    console.error("Quando app/ existe, o Next.js IGNORA src/app/ e as rotas retornam 404/500.\n");
    console.error("Solução:");
    console.error("  1. Mova arquivos de app/ para src/app/");
    console.error("  2. Remova a pasta app/ da raiz");
    console.error("  3. Rode novamente: npm run dev\n");
    process.exit(1);
  }
}

console.log("[stockflow] App Router OK (src/app/)");
