"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

import { type AppLocale, localeLabels, locales } from "@/i18n/config";
import { usePathname, useRouter } from "@/i18n/routing";
import { cn } from "@/utils/cn";

type LanguageSwitcherProps = {
  className?: string;
  compact?: boolean;
};

export function LanguageSwitcher({ className, compact = false }: LanguageSwitcherProps) {
  const t = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleChange = (nextLocale: AppLocale) => {
    if (nextLocale === locale) return;

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <label className={cn("inline-flex flex-col gap-1", className)}>
      {!compact ? (
        <span className="text-xs font-medium text-muted-foreground">{t("language")}</span>
      ) : null}
      <select
        className={cn(
          "h-9 rounded-md border border-border bg-surface px-2.5 text-sm text-foreground",
          isPending && "opacity-70",
        )}
        value={locale}
        onChange={(event) => handleChange(event.target.value as AppLocale)}
        aria-label={t("language")}
        disabled={isPending}
      >
        {locales.map((item) => (
          <option key={item} value={item}>
            {localeLabels[item]}
          </option>
        ))}
      </select>
    </label>
  );
}
