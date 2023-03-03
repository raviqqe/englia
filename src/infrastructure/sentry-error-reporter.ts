import * as Sentry from "@sentry/nextjs";
import { type IErrorReporter } from "./error-reporter.js";

export class SentryErrorReporter implements IErrorReporter {
  public report(error: unknown, metadata?: Record<string, unknown>): void {
    Sentry.captureException(error, { extra: metadata });
  }
}
