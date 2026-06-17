"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { flushSync } from "react-dom";
import { useForm } from "react-hook-form";

import { SafeErrorMessage } from "@/components/feedback/SafeErrorMessage";
import { showInfo, TOAST_MESSAGES } from "@/components/feedback/toast";
import { DataPrivacyNotice } from "@/components/privacy/DataPrivacyNotice";
import { Button, Input, Label } from "@/components/ui";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useLogin } from "@/features/auth/hooks/use-login";
import {
  createLoginSchema,
  LOGIN_MIN_PASSWORD_LENGTH,
  type LoginFormValues,
} from "@/features/auth/schemas/login-schema";
import { getLoginErrorMessage } from "@/features/auth/utils/login-error";
import { useRouter } from "@/i18n/routing";
import { useIsDemoAuthEnabled } from "@/providers/env-config-provider";

function resolveRedirectPath(redirect: string | null): string {
  if (!redirect || !redirect.startsWith("/") || redirect.startsWith("//")) {
    return "/dashboard";
  }

  return redirect;
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { enterDemoMode } = useAuth();
  const { mutate, isPending, error, reset: resetMutation } = useLogin();
  const isDemoAuthEnabled = useIsDemoAuthEnabled();
  const showDevDemoDebug = process.env.NODE_ENV !== "production";
  const t = useTranslations("auth");

  const loginSchema = useMemo(
    () =>
      createLoginSchema({
        emailRequired: t("validation.emailRequired"),
        emailInvalid: t("validation.emailInvalid"),
        passwordRequired: t("validation.passwordRequired"),
        passwordMinLength: t("validation.passwordMinLength", { min: LOGIN_MIN_PASSWORD_LENGTH }),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    resetMutation();

    mutate(values, {
      onSuccess: () => {
        router.replace(resolveRedirectPath(searchParams.get("redirect")));
      },
    });
  };

  const handleDemoLogin = () => {
    resetMutation();
    flushSync(() => {
      enterDemoMode();
    });
    showInfo(TOAST_MESSAGES.auth.demoEntered);
    router.replace(resolveRedirectPath(searchParams.get("redirect")));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
      <SafeErrorMessage
        error={error}
        title={t("loginErrorTitle")}
        resolveMessage={getLoginErrorMessage}
      />

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="email" required>
            {t("email")}
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="voce@empresa.com"
            inputSize="lg"
            hasError={Boolean(errors.email)}
            disabled={isPending}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className="text-sm text-destructive" role="alert">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="password" required>
            {t("password")}
          </Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            inputSize="lg"
            hasError={Boolean(errors.password)}
            disabled={isPending}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />
          {errors.password ? (
            <p id="password-error" className="text-sm text-destructive" role="alert">
              {errors.password.message}
            </p>
          ) : null}
        </div>
      </div>

      <Button type="submit" size="lg" fullWidth isLoading={isPending} disabled={isPending}>
        {isPending ? t("signingIn") : t("signIn")}
      </Button>

      {showDevDemoDebug ? (
        <p
          className="text-center text-[11px] text-muted-foreground"
          data-testid="demo-auth-debug"
          aria-live="polite"
        >
          Demo Auth: {isDemoAuthEnabled ? "enabled" : "disabled"}
        </p>
      ) : null}

      {isDemoAuthEnabled ? (
        <div className="flex flex-col gap-2">
          <p className="text-center text-xs text-muted-foreground">{t("demoHelp")}</p>
          <Button
            type="button"
            variant="outline"
            size="lg"
            fullWidth
            disabled={isPending}
            onClick={handleDemoLogin}
          >
            {t("demoLogin")}
          </Button>
        </div>
      ) : null}

      <DataPrivacyNotice compact />
    </form>
  );
}
