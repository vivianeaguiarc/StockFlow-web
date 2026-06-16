import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export type MainContentProps = HTMLAttributes<HTMLElement>;

export function MainContent({ className, children, ...props }: MainContentProps) {
  return (
    <main className={cn("flex-1 overflow-auto p-4 md:p-6 lg:p-8", className)} {...props}>
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </main>
  );
}
