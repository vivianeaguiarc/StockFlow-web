import { createElement, type ReactNode } from "react";

type LinkProps = {
  children: ReactNode;
  href: string;
  [key: string]: unknown;
};

export function Link({ children, href, ...props }: LinkProps) {
  return createElement("a", { href, ...props }, children);
}

export function redirect() {}

export function useRouter() {
  return {
    replace: () => {},
    push: () => {},
    prefetch: () => {},
    back: () => {},
    forward: () => {},
    refresh: () => {},
  };
}

export function usePathname() {
  return "/dashboard";
}

export function getPathname() {
  return "/dashboard";
}

export const routing = {};
