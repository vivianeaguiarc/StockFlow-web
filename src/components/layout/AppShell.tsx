"use client";

import { type ReactNode, useState } from "react";

import { Header } from "./Header";
import { MainContent } from "./MainContent";
import { MobileSidebar } from "./MobileSidebar";
import { Sidebar } from "./Sidebar";

export interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar className="hidden lg:flex" />

      <MobileSidebar open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenuClick={() => setMobileSidebarOpen(true)} />
        <MainContent>{children}</MainContent>
      </div>
    </div>
  );
}
