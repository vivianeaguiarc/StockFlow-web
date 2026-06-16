import { vi } from "vitest";

export const mockRouterReplace = vi.fn();
export const mockRouterPush = vi.fn();

export function createNextNavigationMocks() {
  mockRouterReplace.mockReset();
  mockRouterPush.mockReset();

  return {
    useRouter: () => ({
      replace: mockRouterReplace,
      push: mockRouterPush,
      prefetch: vi.fn(),
      back: vi.fn(),
      forward: vi.fn(),
      refresh: vi.fn(),
    }),
    usePathname: () => "/dashboard",
    useSearchParams: () => new URLSearchParams(),
  };
}
