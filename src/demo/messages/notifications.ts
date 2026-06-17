import { loc, pickLocalized } from "@/demo/messages/types";
import type { AppLocale } from "@/i18n/config";

type NotificationCopy = { title: string; description: string };

export const DEMO_NOTIFICATION_COPY: Record<string, ReturnType<typeof loc<NotificationCopy>>> = {
  "demo-notif-001": loc(
    {
      title: "Produto criado",
      description: "Mouse Gamer RGB foi adicionado ao catálogo.",
    },
    {
      title: "Product created",
      description: "RGB Gaming Mouse was added to the catalog.",
    },
  ),
  "demo-notif-002": loc(
    {
      title: "Movimentação registrada",
      description: "Entrada de 20 unidades do produto Mouse Gamer RGB.",
    },
    {
      title: "Movement recorded",
      description: "Inbound of 20 units of RGB Gaming Mouse.",
    },
  ),
  "demo-notif-003": loc(
    {
      title: "Alerta de auditoria",
      description: "Novo log de exportação registrado no sistema.",
    },
    {
      title: "Audit alert",
      description: "New export log recorded in the system.",
    },
  ),
  "demo-notif-004": loc(
    {
      title: "Categoria atualizada",
      description: 'A categoria "Periféricos" teve sua descrição alterada.',
    },
    {
      title: "Category updated",
      description: 'The "Peripherals" category description was changed.',
    },
  ),
  "demo-notif-005": loc(
    {
      title: "Produto atualizado",
      description: "Teclado Mecânico — preço e estoque mínimo revisados.",
    },
    {
      title: "Product updated",
      description: "Mechanical Keyboard — price and minimum stock reviewed.",
    },
  ),
  "demo-notif-006": loc(
    {
      title: "Saída de estoque",
      description: "5 unidades do Teclado Mecânico expedidas (venda B2B).",
    },
    {
      title: "Stock outbound",
      description: "5 units of Mechanical Keyboard shipped (B2B sale).",
    },
  ),
  "demo-notif-007": loc(
    {
      title: "Exportação concluída",
      description: "Relatório de produtos exportado em PDF com sucesso.",
    },
    {
      title: "Export completed",
      description: "Products report exported to PDF successfully.",
    },
  ),
  "demo-notif-008": loc(
    {
      title: "Categoria criada",
      description: 'Nova categoria "Informática" disponível no catálogo.',
    },
    {
      title: "Category created",
      description: 'New "Computing" category available in the catalog.',
    },
  ),
  "demo-notif-009": loc(
    {
      title: "Estoque baixo",
      description: "Cadeira Ergonômica atingiu o estoque mínimo configurado.",
    },
    {
      title: "Low stock",
      description: "Ergonomic Chair reached the configured minimum stock.",
    },
  ),
  "demo-notif-010": loc(
    {
      title: "Ajuste de inventário",
      description: "Ajuste registrado para Suporte Monitor após inventário cíclico.",
    },
    {
      title: "Inventory adjustment",
      description: "Adjustment recorded for Articulated Monitor Mount after cycle count.",
    },
  ),
  "demo-notif-011": loc(
    {
      title: "Log de auditoria",
      description: "Ação UPDATE em PRODUCT registrada por Viviane Aguiar.",
    },
    {
      title: "Audit log",
      description: "UPDATE action on PRODUCT recorded by Viviane Aguiar.",
    },
  ),
  "demo-notif-012": loc(
    {
      title: "Produto removido",
      description: "Item descontinuado removido do catálogo.",
    },
    {
      title: "Product removed",
      description: "Discontinued item removed from the catalog.",
    },
  ),
  "demo-notif-013": loc(
    {
      title: "Exportação Excel",
      description: "Planilha de categorias gerada e baixada.",
    },
    {
      title: "Excel export",
      description: "Categories spreadsheet generated and downloaded.",
    },
  ),
  "demo-notif-014": loc(
    {
      title: "Entrada de estoque",
      description: 'Monitor 27" — 6 unidades recebidas (NF 4582).',
    },
    {
      title: "Stock inbound",
      description: '27" Monitor — 6 units received (Invoice 4582).',
    },
  ),
  "demo-notif-015": loc(
    {
      title: "Categoria inativada",
      description: 'Categoria "Promoções" marcada como inativa.',
    },
    {
      title: "Category deactivated",
      description: '"Promotions" category marked as inactive.',
    },
  ),
  "demo-notif-016": loc(
    {
      title: "Falha simulada",
      description: "Tentativa de exportação CSV cancelada pelo usuário.",
    },
    {
      title: "Simulated failure",
      description: "CSV export attempt canceled by the user.",
    },
  ),
  "demo-notif-017": loc(
    {
      title: "Login registrado",
      description: "Sessão iniciada em modo demonstração.",
    },
    {
      title: "Login recorded",
      description: "Session started in demonstration mode.",
    },
  ),
  "demo-notif-018": loc(
    {
      title: "Produto criado",
      description: "Webcam HD cadastrada com SKU WC-HD-108.",
    },
    {
      title: "Product created",
      description: "HD Webcam registered with SKU WC-HD-108.",
    },
  ),
  "demo-notif-019": loc(
    {
      title: "Movimentação registrada",
      description: "Saída de 4 unidades do Headset Wireless (e-commerce).",
    },
    {
      title: "Movement recorded",
      description: "Outbound of 4 units of Wireless Headset (e-commerce).",
    },
  ),
  "demo-notif-020": loc(
    {
      title: "Bem-vindo ao StockFlow",
      description: "Central de notificações ativa — acompanhe eventos do sistema aqui.",
    },
    {
      title: "Welcome to StockFlow",
      description: "Notification center is active — follow system events here.",
    },
  ),
};

export function getDemoNotificationCopy(
  notificationId: string,
  locale: AppLocale,
): NotificationCopy | undefined {
  const entry = DEMO_NOTIFICATION_COPY[notificationId];
  return entry ? pickLocalized(entry, locale) : undefined;
}

export const DEMO_AUDIT_COPY = {
  discontinuedProduct: loc("Produto descontinuado", "Discontinued product"),
  draftDiscarded: loc("Rascunho descartado", "Draft discarded"),
  obsoleteCategory: loc("Categoria obsoleta", "Obsolete category"),
  promotionsCategory: loc("Promoções", "Promotions"),
} as const;

export function getDemoAuditCopy(key: keyof typeof DEMO_AUDIT_COPY, locale: AppLocale): string {
  return pickLocalized(DEMO_AUDIT_COPY[key], locale);
}

export const DEMO_MISC = {
  product: loc("Produto", "Product"),
  noCategory: loc("Sem categoria", "Uncategorized"),
  noDate: loc("Sem data", "No date"),
} as const;

export function getDemoMisc(key: keyof typeof DEMO_MISC, locale: AppLocale): string {
  return pickLocalized(DEMO_MISC[key], locale);
}
