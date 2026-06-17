import type { NavigationIcon } from "@/constants/navigation";
import { cn } from "@/utils/cn";

export interface NavigationIconSvgProps {
  name: NavigationIcon;
  className?: string;
}

export function NavigationIconSvg({ name, className }: NavigationIconSvgProps) {
  const base = cn("size-5 shrink-0", className);

  switch (name) {
    case "dashboard":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"
            fill="currentColor"
          />
        </svg>
      );
    case "products":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M21 8l-9-5-9 5v8l9 5 9-5V8zm-9 10L6 14.5V9.5l6 3.3 6-3.3v5l-6 3.5z"
            fill="currentColor"
          />
        </svg>
      );
    case "categories":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 6h8v8H3V6zm10 0h8v5h-8V6zM13 13h8v5h-8v-5zM3 16h8v2H3v-2z"
            fill="currentColor"
          />
        </svg>
      );
    case "inventory":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 4h16v2H4V4zm0 7h10v2H4v-2zm0 7h16v2H4v-2z" fill="currentColor" />
        </svg>
      );
    case "reports":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 19V9h3v10H5zm5 0V5h3v14h-3zm5 0v-7h3v7h-3z" fill="currentColor" />
        </svg>
      );
    case "audit":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "notifications":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15 17H9m9 0a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2m11 0V11a5 5 0 0 0-10 0v6m5-9V5a2 2 0 1 0-4 0v2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "settings":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 8a4 4 0 100 8 4 4 0 000-8zm8.94 4.5a7.96 7.96 0 00-.17-1.5l2.03-1.58-1.92-3.32-2.39.96a8.03 8.03 0 00-1.3-1.13l-.36-2.54H9.27l-.36 2.54c-.47.2-.9.47-1.3.77l-2.39-.96-1.92 3.32 2.03 1.58c-.05.5-.08 1-.08 1.5s.03 1 .08 1.5l-2.03 1.58 1.92 3.32 2.39-.96c.4.3.83.57 1.3.77l.36 2.54h5.46l.36-2.54c.47-.2.9-.47 1.3-.77l2.39.96 1.92-3.32-2.03-1.58c.11-.5.17-1 .17-1.5z"
            fill="currentColor"
          />
        </svg>
      );
  }
}
