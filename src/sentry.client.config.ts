import * as Sentry from "@sentry/nextjs";

import { getBrowserSentryOptions } from "@/lib/sentry/init-options";

Sentry.init(getBrowserSentryOptions());
