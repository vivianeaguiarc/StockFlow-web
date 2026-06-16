"use client";

import type { MutationFunction } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import { getLoginErrorMessage } from "@/features/auth/utils/login-error";
import type { NormalizedApiError } from "@/services/api";
import type { LoginRequest, LoginResponse } from "@/types";

import { useAuth } from "./use-auth";

export function useLogin() {
  const { login } = useAuth();

  const mutationFn: MutationFunction<LoginResponse, LoginRequest> = (request) => login(request);

  return useMutation<LoginResponse, NormalizedApiError, LoginRequest>({
    mutationFn,
    retry: false,
    onSuccess: () => {
      showSuccess(TOAST_MESSAGES.auth.loginSuccess);
    },
    onError: (error) => {
      showApiError(error, getLoginErrorMessage, TOAST_MESSAGES.generic.actionFailed);
    },
  });
}
