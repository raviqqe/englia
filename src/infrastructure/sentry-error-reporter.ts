import { type IErrorReporter } from "./error-reporter";

export class SentryErrorReporter implements IErrorReporter {
  public async report(
    error: unknown,
    metadata?: Record<string, unknown>
  ): Promise<void> {
    (await import("@sentry/nextjs")).captureException(error, {
      extra: metadata,
    });
  }
}
