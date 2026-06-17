"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

import { AppErrorFallback } from "@/components/feedback/AppErrorFallback";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return <AppErrorFallback digest={error.digest} onRetry={reset} />;
}
