import { test as base } from "@playwright/test";

const COOKIE_CONSENT_STORAGE_KEY = "stockflow_cookie_consent";

export const test = base.extend({
  context: async ({ context }, use) => {
    await context.addInitScript((storageKey) => {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({
          status: "accepted",
          analyticsEnabled: false,
          updatedAt: new Date().toISOString(),
        }),
      );
    }, COOKIE_CONSENT_STORAGE_KEY);

    await use(context);
  },
});

export { expect } from "@playwright/test";
