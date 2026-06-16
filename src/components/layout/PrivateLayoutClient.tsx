"use client";

import type { ReactNode } from "react";

import { AppShell } from "./AppShell";

export interface PrivateLayoutClientProps {
  children: ReactNode;
}

export function PrivateLayoutClient({ children }: PrivateLayoutClientProps) {
  return <AppShell>{children}</AppShell>;
}
