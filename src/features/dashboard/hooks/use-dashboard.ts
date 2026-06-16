"use client";

import { useEffect, useState } from "react";

import {
  DASHBOARD_MOCK_LOADING_MS,
  DASHBOARD_MOCK_SCENARIO,
  dashboardMockData,
  dashboardMockErrorMessage,
} from "@/features/dashboard/mocks/dashboard-mock";
import type { DashboardState } from "@/features/dashboard/types/dashboard";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/**
 * Hook temporário que simula carregamento assíncrono com mocks.
 * Futuramente: substituir por useQuery + dashboardService.getSummary().
 */
export function useDashboard() {
  const [state, setState] = useState<DashboardState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      setState({ status: "loading" });
      await delay(DASHBOARD_MOCK_LOADING_MS);

      if (cancelled) return;

      if (DASHBOARD_MOCK_SCENARIO === "error") {
        setState({ status: "error", message: dashboardMockErrorMessage });
        return;
      }

      if (DASHBOARD_MOCK_SCENARIO === "empty") {
        setState({ status: "empty" });
        return;
      }

      setState({ status: "success", data: dashboardMockData });
    }

    void loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  const retry = () => {
    setState({ status: "loading" });

    void (async () => {
      await delay(DASHBOARD_MOCK_LOADING_MS);
      setState({ status: "success", data: dashboardMockData });
    })();
  };

  return { state, retry };
}
