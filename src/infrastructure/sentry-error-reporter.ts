import { IErrorReporter } from "./error-reporter";
import * as Sentry from "@sentry/nextjs";

export class SentryErrorReporter implements IErrorReporter {
  public report(error: Error, metadata?: Record<string, unknown>): void {
    Sentry.captureException(error, { extra: metadata });
  }
}
