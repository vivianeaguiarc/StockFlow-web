import { defineConfig, devices } from "@playwright/test";

import { E2E_DEFAULT_LOCALE } from "./e2e/constants";

const serverOrigin = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";
const isRemoteTarget = !serverOrigin.includes("localhost") && !serverOrigin.includes("127.0.0.1");

/** Origem + locale — rotas relativas nos testes usam `localePath()` em `e2e/helpers/paths.ts`. */
const baseURL = `${serverOrigin.replace(/\/$/, "")}/${E2E_DEFAULT_LOCALE}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [["html", { open: "never" }], ["list"]],
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    viewport: { width: 1280, height: 720 },
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: isRemoteTarget
    ? undefined
    : {
        command: "npm run dev",
        url: serverOrigin,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
        env: {
          ...process.env,
          NEXT_PUBLIC_ENABLE_DEMO_AUTH: "true",
          ENABLE_DEMO_AUTH: "true",
        },
      },
});
