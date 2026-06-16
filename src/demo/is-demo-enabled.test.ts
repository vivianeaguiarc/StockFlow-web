import { afterEach, describe, expect, it, vi } from "vitest";

import { shouldUseDemoData } from "@/demo/is-demo-enabled";
import { DEMO_SESSION_STORAGE_KEY } from "@/features/auth/constants/demo-auth";

describe("shouldUseDemoData", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    window.localStorage.clear();
  });

  it("retorna false sem flag de ambiente", () => {
    expect(shouldUseDemoData(false)).toBe(false);
  });

  it("retorna false com flag de ambiente mas sem sessão demo", () => {
    expect(shouldUseDemoData(true)).toBe(false);
  });

  it("retorna true com flag de ambiente e marcador de sessão demo", () => {
    window.localStorage.setItem(DEMO_SESSION_STORAGE_KEY, "true");
    expect(shouldUseDemoData(true)).toBe(true);
  });
});
