import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export type MainContentProps = HTMLAttributes<HTMLElement>;

export function MainContent({ className, children, ...props }: MainContentProps) {
  return (
    <main
      className={cn(
        "flex-1 overflow-auto px-4 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-6 md:py-8 lg:px-8",
        className,
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </main>
  );
}
