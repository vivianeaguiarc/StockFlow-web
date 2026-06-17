import { resolveDemoLocale } from "@/demo/locale";
import { getDemoNotificationCopy } from "@/demo/messages";
import { DEMO_TENANT_IDS } from "@/demo/tenants";
import type { Notification } from "@/features/notifications/types/notification";

function daysAgo(days: number, hours = 10): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hours, 0, 0, 0);
  return date.toISOString();
}

const NOTIFICATION_SEEDS = [
  {
    id: "demo-notif-001",
    type: "SUCCESS" as const,
    priority: "MEDIUM" as const,
    source: "products" as const,
    read: false,
    createdAt: daysAgo(0, 9),
    href: "/products",
  },
  {
    id: "demo-notif-002",
    type: "INFO" as const,
    priority: "MEDIUM" as const,
    source: "inventory" as const,
    read: false,
    createdAt: daysAgo(0, 8),
    href: "/inventory",
  },
  {
    id: "demo-notif-003",
    type: "WARNING" as const,
    priority: "HIGH" as const,
    source: "audit" as const,
    read: false,
    createdAt: daysAgo(0, 7),
    href: "/audit",
  },
  {
    id: "demo-notif-004",
    type: "SUCCESS" as const,
    priority: "LOW" as const,
    source: "categories" as const,
    read: true,
    createdAt: daysAgo(1, 16),
    href: "/categories",
  },
  {
    id: "demo-notif-005",
    type: "SUCCESS" as const,
    priority: "MEDIUM" as const,
    source: "products" as const,
    read: true,
    createdAt: daysAgo(1, 14),
    href: "/products",
  },
  {
    id: "demo-notif-006",
    type: "INFO" as const,
    priority: "MEDIUM" as const,
    source: "inventory" as const,
    read: true,
    createdAt: daysAgo(1, 11),
    href: "/inventory",
  },
  {
    id: "demo-notif-007",
    type: "SUCCESS" as const,
    priority: "LOW" as const,
    source: "export" as const,
    read: true,
    createdAt: daysAgo(2, 15),
    href: "/products",
  },
  {
    id: "demo-notif-008",
    type: "SUCCESS" as const,
    priority: "MEDIUM" as const,
    source: "categories" as const,
    read: true,
    createdAt: daysAgo(2, 10),
    href: "/categories",
  },
  {
    id: "demo-notif-009",
    type: "WARNING" as const,
    priority: "HIGH" as const,
    source: "products" as const,
    read: true,
    createdAt: daysAgo(3, 9),
    href: "/products",
  },
  {
    id: "demo-notif-010",
    type: "INFO" as const,
    priority: "MEDIUM" as const,
    source: "inventory" as const,
    read: true,
    createdAt: daysAgo(3, 17),
    href: "/inventory",
  },
  {
    id: "demo-notif-011",
    type: "INFO" as const,
    priority: "LOW" as const,
    source: "audit" as const,
    read: true,
    createdAt: daysAgo(4, 13),
    href: "/audit",
  },
  {
    id: "demo-notif-012",
    type: "WARNING" as const,
    priority: "MEDIUM" as const,
    source: "products" as const,
    read: true,
    createdAt: daysAgo(4, 8),
    href: "/products",
  },
  {
    id: "demo-notif-013",
    type: "SUCCESS" as const,
    priority: "LOW" as const,
    source: "export" as const,
    read: true,
    createdAt: daysAgo(5, 12),
    href: "/categories",
  },
  {
    id: "demo-notif-014",
    type: "SUCCESS" as const,
    priority: "MEDIUM" as const,
    source: "inventory" as const,
    read: true,
    createdAt: daysAgo(5, 9),
    href: "/inventory",
  },
  {
    id: "demo-notif-015",
    type: "WARNING" as const,
    priority: "LOW" as const,
    source: "categories" as const,
    read: true,
    createdAt: daysAgo(6, 14),
    href: "/categories",
  },
  {
    id: "demo-notif-016",
    type: "ERROR" as const,
    priority: "MEDIUM" as const,
    source: "export" as const,
    read: true,
    createdAt: daysAgo(6, 11),
  },
  {
    id: "demo-notif-017",
    type: "INFO" as const,
    priority: "LOW" as const,
    source: "audit" as const,
    read: true,
    createdAt: daysAgo(7, 8),
    href: "/audit",
  },
  {
    id: "demo-notif-018",
    type: "SUCCESS" as const,
    priority: "MEDIUM" as const,
    source: "products" as const,
    read: true,
    createdAt: daysAgo(7, 16),
    href: "/products",
  },
  {
    id: "demo-notif-019",
    type: "INFO" as const,
    priority: "MEDIUM" as const,
    source: "inventory" as const,
    read: true,
    createdAt: daysAgo(8, 10),
    href: "/inventory",
  },
  {
    id: "demo-notif-020",
    type: "INFO" as const,
    priority: "LOW" as const,
    source: "system" as const,
    read: true,
    createdAt: daysAgo(9, 9),
    href: "/notifications",
  },
] as const;

const DEMO_NOTIFICATION_TENANTS: Record<string, string> = {
  "demo-notif-001": DEMO_TENANT_IDS.stockflow,
  "demo-notif-002": DEMO_TENANT_IDS.stockflow,
  "demo-notif-003": DEMO_TENANT_IDS.stockflow,
  "demo-notif-004": DEMO_TENANT_IDS.stockflow,
  "demo-notif-005": DEMO_TENANT_IDS.stockflow,
  "demo-notif-006": DEMO_TENANT_IDS.stockflow,
  "demo-notif-007": DEMO_TENANT_IDS.stockflow,
  "demo-notif-008": DEMO_TENANT_IDS.techSolutions,
  "demo-notif-009": DEMO_TENANT_IDS.techSolutions,
  "demo-notif-010": DEMO_TENANT_IDS.techSolutions,
  "demo-notif-011": DEMO_TENANT_IDS.techSolutions,
  "demo-notif-012": DEMO_TENANT_IDS.techSolutions,
  "demo-notif-013": DEMO_TENANT_IDS.techSolutions,
  "demo-notif-014": DEMO_TENANT_IDS.techSolutions,
  "demo-notif-015": DEMO_TENANT_IDS.globalWarehouse,
  "demo-notif-016": DEMO_TENANT_IDS.globalWarehouse,
  "demo-notif-017": DEMO_TENANT_IDS.globalWarehouse,
  "demo-notif-018": DEMO_TENANT_IDS.globalWarehouse,
  "demo-notif-019": DEMO_TENANT_IDS.globalWarehouse,
  "demo-notif-020": DEMO_TENANT_IDS.globalWarehouse,
};

/** Notificações de showcase — 3 não lidas por tenant no badge do sino. */
export function createDemoNotifications(locale?: string, tenantId?: string): Notification[] {
  const resolvedLocale = resolveDemoLocale(locale);

  const scopedSeeds = tenantId
    ? NOTIFICATION_SEEDS.filter((seed) => DEMO_NOTIFICATION_TENANTS[seed.id] === tenantId)
    : NOTIFICATION_SEEDS;

  return scopedSeeds.map((seed) => {
    const copy = getDemoNotificationCopy(seed.id, resolvedLocale);

    return {
      id: seed.id,
      title: copy?.title ?? seed.id,
      description: copy?.description ?? "",
      type: seed.type,
      priority: seed.priority,
      source: seed.source,
      read: seed.read,
      createdAt: seed.createdAt,
      href: "href" in seed ? seed.href : undefined,
    };
  });
}
