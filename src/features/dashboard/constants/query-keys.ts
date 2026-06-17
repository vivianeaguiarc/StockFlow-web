export const dashboardKeys = {
  all: ["dashboard"] as const,
  metrics: (locale: string) => [...dashboardKeys.all, "metrics", locale] as const,
};
