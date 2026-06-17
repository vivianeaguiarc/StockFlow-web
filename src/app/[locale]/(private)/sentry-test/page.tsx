import { notFound } from "next/navigation";

import { SentryTestPage } from "@/features/sentry/pages/SentryTestPage";

export default function SentryTestRoutePage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <SentryTestPage />;
}
