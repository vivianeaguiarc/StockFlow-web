import { THEME_INIT_SCRIPT } from "@/constants/theme";

/** Script anti-flash — deve ser Server Component (não importar de theme-provider). */
export function ThemeScript() {
  return (
    <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} suppressHydrationWarning />
  );
}
