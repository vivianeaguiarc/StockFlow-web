import { vi } from "vitest";

import type { AuthUser } from "@/types";

export type MockSessionState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isDemoMode?: boolean;
  logout?: () => Promise<void>;
};

export function createMockSession(overrides: Partial<MockSessionState> = {}): MockSessionState {
  return {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    isDemoMode: false,
    logout: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}
