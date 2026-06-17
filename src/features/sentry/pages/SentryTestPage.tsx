"use client";

import * as Sentry from "@sentry/nextjs";

import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { captureSafeException } from "@/lib/sentry/capture-safe-error";

export function SentryTestPage() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 py-6">
      <header className="flex flex-col gap-2">
        <p className="text-sm font-medium text-primary">Observability</p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Sentry test</h1>
        <p className="text-sm text-muted-foreground">
          Disponível apenas em desenvolvimento. Use para validar captura de erros sem expor dados
          sensíveis.
        </p>
      </header>

      <Card elevated>
        <CardHeader>
          <CardTitle>Client errors</CardTitle>
          <CardDescription>
            Clique nos botões abaixo para gerar eventos de teste no Sentry (requer DSN configurado).
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button
            type="button"
            variant="destructive"
            onClick={() => {
              throw new Error("Sentry test error — client render");
            }}
          >
            Throw render error
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              captureSafeException(new Error("Sentry test error — manual capture"), "sentry-test");
            }}
          >
            Capture exception
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              Sentry.captureMessage("Sentry test message", "info");
            }}
          >
            Capture message
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
