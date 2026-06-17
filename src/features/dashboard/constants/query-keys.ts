export const dashboardKeys = {
  all: ["dashboard"] as const,
  metrics: (locale: string, tenantId?: string | null) =>
    [...dashboardKeys.all, "metrics", locale, tenantId ?? "default"] as const,
};
