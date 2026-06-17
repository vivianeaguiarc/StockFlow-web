import * as Sentry from "@sentry/nextjs";

import { getServerSentryOptions } from "@/lib/sentry/init-options";

Sentry.init(getServerSentryOptions());
