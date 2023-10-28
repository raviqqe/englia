import { ErrorReporter } from "@/infrastructure.js";
import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter.js";

export const errorReporter: ErrorReporter = new SentryErrorReporter();
