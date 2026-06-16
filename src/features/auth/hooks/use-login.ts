"use client";

import type { MutationFunction } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";

import type { NormalizedApiError } from "@/services/api";
import type { LoginRequest, LoginResponse } from "@/types";

import { useAuth } from "./use-auth";

export function useLogin() {
  const { login } = useAuth();

  const mutationFn: MutationFunction<LoginResponse, LoginRequest> = (request) => login(request);

  return useMutation<LoginResponse, NormalizedApiError, LoginRequest>({
    mutationFn,
    retry: false,
  });
}
