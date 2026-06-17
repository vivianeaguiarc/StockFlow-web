import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintConfigPrettier from "eslint-config-prettier";
import simpleImportSort from "eslint-plugin-simple-import-sort";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: {
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
    },
  },
  {
    // eslint-config-prettier disables conflicting formatting rules so that
    // Prettier remains the single source of truth.
    rules: eslintConfigPrettier?.rules ?? {},
  },
  {
    files: ["e2e/**/*.ts"],
    rules: {
      // Playwright fixtures usam o parâmetro `use` — não é React Hook.
      "react-hooks/rules-of-hooks": "off",
    },
  },
  {
    files: ["src/app/layout.tsx"],
    rules: {
      // App Router: beforeInteractive é suportado no root layout (Next.js docs).
      "@next/next/no-before-interactive-script-outside-document": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "storybook-static/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
