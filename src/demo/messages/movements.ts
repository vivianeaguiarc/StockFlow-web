import { loc, pickLocalized } from "@/demo/messages/types";
import type { AppLocale } from "@/i18n/config";

export const DEMO_OPERATORS = {
  viviane: loc("Viviane Aguiar", "Viviane Aguiar"),
  inventory: loc("Operador Estoque", "Inventory Operator"),
} as const;

export type DemoOperatorKey = keyof typeof DEMO_OPERATORS;

export function getDemoOperatorName(key: DemoOperatorKey, locale: AppLocale): string {
  return pickLocalized(DEMO_OPERATORS[key], locale);
}

export const DEMO_MOVEMENT_REASONS = {
  "mov-001": loc("Reposição fornecedor", "Supplier restock"),
  "mov-002": loc("Venda B2B", "B2B sale"),
  "mov-003": loc("Entrada NF 4582", "Invoice 4582 inbound"),
  "mov-004": loc("Inventário cíclico", "Cycle count"),
  "mov-005": loc("Saída e-commerce", "E-commerce outbound"),
  "mov-006": loc("Últimas unidades vendidas", "Last units sold"),
  "mov-007": loc("Compra emergencial", "Emergency purchase"),
  "mov-008": loc("Correção pós-auditoria", "Post-audit correction"),
  "mov-009": loc("Recebimento importação", "Import receipt"),
  "mov-010": loc("Consumo interno", "Internal consumption"),
  "mov-011": loc("NF 4570", "Invoice 4570"),
  "mov-012": loc("Pedido corporativo", "Corporate order"),
  "mov-013": loc("Ajuste inventário", "Inventory adjustment"),
  "mov-014": loc("Reposição", "Restock"),
  "mov-015": loc("Projeto rede", "Network project"),
  "mov-016": loc("Esgotamento", "Stock depletion"),
  "mov-017": loc("NF 4555", "Invoice 4555"),
  "mov-018": loc("Contagem física", "Physical count"),
  "mov-019": loc("Showroom", "Showroom"),
  "mov-020": loc("NF 4540", "Invoice 4540"),
  "mov-021": loc("Campanha promocional", "Promotional campaign"),
  "mov-022": loc("NF 4532", "Invoice 4532"),
  "mov-023": loc("Cliente premium", "Premium customer"),
  "mov-024": loc("Reconciliação WMS", "WMS reconciliation"),
  "mov-025": loc("Marketplace", "Marketplace"),
  "mov-026": loc("Venda direta", "Direct sale"),
  "mov-027": loc("Upgrade parque TI", "IT fleet upgrade"),
  "mov-028": loc("NF 4510", "Invoice 4510"),
  "mov-029": loc("Compra mensal", "Monthly purchase"),
  "mov-030": loc("Kit onboarding", "Onboarding kit"),
} as const;

export const DEMO_MOVEMENT_CREATORS: Record<string, DemoOperatorKey> = {
  "mov-001": "viviane",
  "mov-002": "viviane",
  "mov-003": "inventory",
  "mov-004": "viviane",
  "mov-005": "inventory",
  "mov-006": "viviane",
  "mov-007": "inventory",
  "mov-008": "viviane",
  "mov-009": "inventory",
  "mov-010": "viviane",
  "mov-011": "inventory",
  "mov-012": "viviane",
  "mov-013": "inventory",
  "mov-014": "viviane",
  "mov-015": "inventory",
  "mov-016": "viviane",
  "mov-017": "inventory",
  "mov-018": "viviane",
  "mov-019": "inventory",
  "mov-020": "viviane",
  "mov-021": "inventory",
  "mov-022": "viviane",
  "mov-023": "inventory",
  "mov-024": "viviane",
  "mov-025": "inventory",
  "mov-026": "viviane",
  "mov-027": "inventory",
  "mov-028": "viviane",
  "mov-029": "inventory",
  "mov-030": "viviane",
};

export function getDemoMovementReason(movementId: string, locale: AppLocale): string {
  const entry = DEMO_MOVEMENT_REASONS[movementId as keyof typeof DEMO_MOVEMENT_REASONS];
  return entry ? pickLocalized(entry, locale) : movementId;
}
