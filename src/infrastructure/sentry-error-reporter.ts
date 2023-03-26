import { init, captureException } from "@sentry/nextjs";
import { type ErrorReporter } from "./error-reporter";
import configuration from "@/configuration.json";

export class SentryErrorReporter implements ErrorReporter {
  constructor() {
    init(configuration.sentry);
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async report(
    error: unknown,
    extra?: Record<string, unknown>
  ): Promise<void> {
    captureException(error, { extra });
  }
}
