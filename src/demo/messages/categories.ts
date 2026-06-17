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
  "cat-ts-notebooks": loc(
    { name: "Notebooks", description: "Laptops corporativos e estações móveis" },
    { name: "Laptops", description: "Corporate laptops and mobile workstations" },
  ),
  "cat-ts-servidores": loc(
    { name: "Servidores", description: "Racks, blades e infraestrutura de datacenter" },
    { name: "Servers", description: "Racks, blades, and datacenter infrastructure" },
  ),
  "cat-ts-rede": loc(
    { name: "Equipamentos de rede", description: "Switches, roteadores e fibra óptica" },
    { name: "Network equipment", description: "Switches, routers, and fiber optics" },
  ),
  "cat-gw-embalagens": loc(
    { name: "Embalagens", description: "Caixas, envelopes e materiais de proteção" },
    { name: "Packaging", description: "Boxes, mailers, and protective materials" },
  ),
  "cat-gw-logistica": loc(
    { name: "Logística", description: "Paletes, stretch e itens de movimentação" },
    { name: "Logistics", description: "Pallets, stretch wrap, and handling items" },
  ),
  "cat-gw-materiais": loc(
    { name: "Materiais operacionais", description: "EPIs, consumíveis e suprimentos de armazém" },
    { name: "Operational supplies", description: "PPE, consumables, and warehouse supplies" },
  ),
} as const;

export function getDemoCategoryCopy(
  categoryId: string,
  locale: AppLocale,
): { name: string; description: string } {
  const entry = DEMO_CATEGORY_COPY[categoryId as keyof typeof DEMO_CATEGORY_COPY];
  return entry ? pickLocalized(entry, locale) : { name: categoryId, description: "" };
}
