import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter.js";
import { type ErrorReporter } from "@/infrastructure.js";

export const errorReporter: ErrorReporter = new SentryErrorReporter();
