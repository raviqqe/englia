import { captureException } from "@sentry/nextjs";
import { type ErrorReporter } from "./error-reporter.js";

export class SentryErrorReporter implements ErrorReporter {
  // eslint-disable-next-line @typescript-eslint/require-await
  public async report(
    error: unknown,
    extra?: Record<string, unknown>,
  ): Promise<void> {
    captureException(error, { extra });
  }
}
