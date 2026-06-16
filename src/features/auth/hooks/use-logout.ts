"use client";

import { useMutation } from "@tanstack/react-query";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import type { NormalizedApiError } from "@/services/api";

import { useAuth } from "./use-auth";

export function useLogout() {
  const { logout } = useAuth();

  return useMutation<void, NormalizedApiError, void>({
    mutationFn: () => logout(),
    retry: false,
    onSuccess: () => {
      showSuccess(TOAST_MESSAGES.auth.logoutSuccess);
    },
    onError: (error) => {
      showApiError(error, undefined, TOAST_MESSAGES.generic.actionFailed);
    },
  });
}
