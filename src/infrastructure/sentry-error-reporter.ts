import { type ErrorReporter } from "./error-reporter";
import configuration from "@/configuration.json";
import Sentry from "@sentry/nextjs";

export class SentryErrorReporter implements ErrorReporter {
  constructor() {
    Sentry.init(configuration.sentry);
  }

  public async report(
    error: unknown,
    extra?: Record<string, unknown>
  ): Promise<void> {
    Sentry.captureException(error, { extra });
  }
}
