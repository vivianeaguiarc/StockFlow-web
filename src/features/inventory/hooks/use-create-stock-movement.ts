"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { stockMovementKeys } from "@/features/inventory/constants/query-keys";
import { stockMovementService } from "@/features/inventory/services/stock-movement-service";
import type {
  CreateStockMovementDTO,
  StockMovementResponse,
} from "@/features/inventory/types/stock-movement";
import { getStockMovementErrorMessage } from "@/features/inventory/utils/stock-movement-error";
import { productKeys } from "@/features/products/constants/query-keys";
import type { NormalizedApiError } from "@/services/api";

export function useCreateStockMovement() {
  const queryClient = useQueryClient();

  return useMutation<StockMovementResponse, NormalizedApiError, CreateStockMovementDTO>({
    mutationFn: (payload) => stockMovementService.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: stockMovementKeys.all });
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      showSuccess(TOAST_MESSAGES.stockMovement.created);
    },
    onError: (error) => {
      showApiError(error, getStockMovementErrorMessage, TOAST_MESSAGES.generic.actionFailed);
    },
    retry: false,
  });
}
