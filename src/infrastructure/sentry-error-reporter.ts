import { IErrorReporter } from "./error-reporter";
import * as sentry from "@sentry/nextjs";

export class SentryErrorReporter implements IErrorReporter {
  public report(error: Error, metadata?: Record<string, unknown>): void {
    sentry.captureException(error, { extra: metadata });
  }
}
