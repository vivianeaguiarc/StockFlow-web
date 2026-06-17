import * as Sentry from "@sentry/nextjs";

import { getEdgeSentryOptions } from "@/lib/sentry/init-options";

Sentry.init(getEdgeSentryOptions());
