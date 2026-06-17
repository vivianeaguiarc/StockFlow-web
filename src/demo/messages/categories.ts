import { loc, pickLocalized } from "@/demo/messages/types";
import type { AppLocale } from "@/i18n/config";

export const DEMO_CATEGORY_COPY = {
  "cat-eletronicos": loc(
    { name: "Eletrônicos", description: "Dispositivos eletrônicos e componentes" },
    { name: "Electronics", description: "Electronic devices and components" },
  ),
  "cat-perifericos": loc(
    { name: "Periféricos", description: "Mouses, teclados, headsets e acessórios de entrada" },
    { name: "Peripherals", description: "Mice, keyboards, headsets, and input accessories" },
  ),
  "cat-escritorio": loc(
    { name: "Escritório", description: "Material de escritório e organização" },
    { name: "Office", description: "Office supplies and organization" },
  ),
  "cat-informatica": loc(
    { name: "Informática", description: "Hardware, notebooks e componentes de TI" },
    { name: "Computing", description: "Hardware, laptops, and IT components" },
  ),
  "cat-acessorios": loc(
    { name: "Acessórios", description: "Cabos, adaptadores e acessórios diversos" },
    { name: "Accessories", description: "Cables, adapters, and assorted accessories" },
  ),
} as const;

export function getDemoCategoryCopy(
  categoryId: string,
  locale: AppLocale,
): { name: string; description: string } {
  const entry = DEMO_CATEGORY_COPY[categoryId as keyof typeof DEMO_CATEGORY_COPY];
  return entry ? pickLocalized(entry, locale) : { name: categoryId, description: "" };
}
