"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { stockMovementKeys } from "@/features/inventory/constants/query-keys";
import type {
  CreateStockMovementDTO,
  StockMovementResponse,
} from "@/features/inventory/types/stock-movement";
import { getStockMovementErrorMessage } from "@/features/inventory/utils/stock-movement-error";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";
import { productKeys } from "@/features/products/constants/query-keys";
import type { NormalizedApiError } from "@/services/api";
import { useRepositories } from "@/services/repositories";

export function useCreateStockMovement() {
  const queryClient = useQueryClient();
  const { stockMovements } = useRepositories();

  return useMutation<StockMovementResponse, NormalizedApiError, CreateStockMovementDTO>({
    mutationFn: (payload) => stockMovements.create(payload),
    onSuccess: (movement) => {
      void queryClient.invalidateQueries({ queryKey: stockMovementKeys.all });
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      showSuccess(TOAST_MESSAGES.stockMovement.created);
      const movementLabels = {
        ENTRY: "Entrada",
        EXIT: "Saída",
        ADJUSTMENT: "Ajuste",
      } as const;
      recordNotificationEvent({
        title: "Movimentação registrada",
        description: `${movementLabels[movement.movementType]} de ${movement.quantity} unidade(s) registrada no estoque.`,
        type: "INFO",
        priority: "MEDIUM",
        source: "inventory",
        href: "/inventory",
      });
    },
    onError: (error) => {
      showApiError(error, getStockMovementErrorMessage, TOAST_MESSAGES.generic.actionFailed);
    },
    retry: false,
  });
}
