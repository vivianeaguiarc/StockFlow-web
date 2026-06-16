import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const nextDir = path.join(root, ".next");
const DEV_PORTS = [3000, 3001, 3002, 3003, 3004, 3005];

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function isNodeProcess(pid) {
  try {
    const output = execSync(`tasklist /FI "PID eq ${pid}" /FO CSV /NH`, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });

    return output.toLowerCase().includes("node.exe");
  } catch {
    return false;
  }
}

function killNodeProcessesOnPortWindows(port) {
  try {
    const output = execSync(`netstat -ano | findstr :${port}`, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });

    const pids = new Set();

    for (const line of output.split("\n")) {
      if (!line.includes("LISTENING")) continue;

      const parts = line.trim().split(/\s+/);
      const pid = parts.at(-1);

      if (!pid || !/^\d+$/.test(pid) || pid === "0") continue;
      if (!isNodeProcess(pid)) continue;

      pids.add(pid);
    }

    for (const pid of pids) {
      try {
        execSync(`taskkill /F /PID ${pid}`, { stdio: "ignore" });
        console.log(`[stockflow] Processo Node ${pid} (porta ${port}) encerrado.`);
      } catch {
        // processo já finalizado
      }
    }
  } catch {
    // nenhum processo na porta
  }
}

function killNodeProcessesOnPortUnix(port) {
  try {
    execSync(`lsof -ti :${port} | xargs kill -9 2>/dev/null`, {
      stdio: "ignore",
      shell: true,
    });
    console.log(`[stockflow] Processos na porta ${port} encerrados.`);
  } catch {
    // nenhum processo na porta
  }
}

function killDevServers() {
  console.log("[stockflow] Encerrando servidores Next.js órfãos (portas 3000-3005)...");

  for (const port of DEV_PORTS) {
    if (process.platform === "win32") {
      killNodeProcessesOnPortWindows(port);
    } else {
      killNodeProcessesOnPortUnix(port);
    }
  }
}

async function removeNextCache(retries = 6) {
  if (!fs.existsSync(nextDir)) {
    console.log("[stockflow] Pasta .next não encontrada — nada a limpar.");
    return;
  }

  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      fs.rmSync(nextDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
      console.log("[stockflow] Cache .next removido com sucesso.");
      return;
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }

      console.log(
        `[stockflow] Tentativa ${attempt}/${retries} falhou — aguardando liberação de arquivos...`,
      );
      await sleep(700);
    }
  }
}

async function main() {
  killDevServers();
  await sleep(900);
  await removeNextCache();
}

main().catch((error) => {
  console.error("\n[stockflow] ERRO ao limpar cache de desenvolvimento:");
  console.error(error instanceof Error ? error.message : error);
  console.error("\nTente manualmente:");
  console.error("  1. Feche todos os terminais com npm run dev");
  console.error("  2. Remova a pasta .next");
  console.error("  3. Rode novamente: npm run dev\n");
  process.exit(1);
});
