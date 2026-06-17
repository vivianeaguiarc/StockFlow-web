import path from "node:path";
import { fileURLToPath } from "node:url";

import type { StorybookConfig } from "@storybook/nextjs-vite";

const dirname = path.dirname(fileURLToPath(import.meta.url));

const storybookMocks = path.resolve(dirname, "./mocks");

function storybookAlias(find: string, file: string) {
  return { find, replacement: path.resolve(storybookMocks, file) };
}

const storybookAliases = [
  storybookAlias("@/providers/auth-provider", "auth-provider.tsx"),
  storybookAlias("@/services/realtime/realtime-provider", "realtime-provider.tsx"),
  storybookAlias("@/features/auth/hooks/use-session", "use-session.ts"),
  storybookAlias("@/features/auth/hooks/use-auth", "use-auth.ts"),
  storybookAlias("@/hooks/use-realtime", "use-realtime.ts"),
  storybookAlias("@/i18n/routing", "i18n-routing.tsx"),
];

function normalizeViteAliases(
  alias: NonNullable<NonNullable<import("vite").UserConfig["resolve"]>["alias"]>,
) {
  if (Array.isArray(alias)) {
    return alias;
  }

  return Object.entries(alias).map(([find, replacement]) => ({
    find,
    replacement,
  }));
}

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "@storybook/addon-themes"],
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../public"],
  viteFinal: async (config) => {
    const { mergeConfig } = await import("vite");
    const existingAliases = normalizeViteAliases(config.resolve?.alias ?? []);

    return mergeConfig(config, {
      resolve: {
        alias: [...storybookAliases, ...existingAliases],
      },
    });
  },
};

export default config;
