"use client";

import { type ReactNode, useState } from "react";

import { usePathname } from "@/i18n/routing";

import { Header } from "./Header";
import { MainContent } from "./MainContent";
import { MobileSidebar } from "./MobileSidebar";
import { Sidebar } from "./Sidebar";

export interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const [mobileSidebarPath, setMobileSidebarPath] = useState<string | null>(null);
  const mobileSidebarOpen = mobileSidebarPath === pathname;

  const handleMobileSidebarOpenChange = (open: boolean) => {
    setMobileSidebarPath(open ? pathname : null);
  };

  return (
    <div className="flex min-h-screen w-full max-w-[100dvw] overflow-x-clip bg-background">
      <Sidebar />

      <MobileSidebar open={mobileSidebarOpen} onOpenChange={handleMobileSidebarOpenChange} />

      <div className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        <Header onMenuClick={() => handleMobileSidebarOpenChange(true)} />
        <MainContent>{children}</MainContent>
      </div>
    </div>
  );
}
