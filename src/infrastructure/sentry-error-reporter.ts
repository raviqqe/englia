import { type ErrorReporter } from "./error-reporter.js";

export class SentryErrorReporter implements ErrorReporter {
  constructor() {}

  // eslint-disable-next-line @typescript-eslint/require-await
  public async report(
    error: unknown,
    extra?: Record<string, unknown>
  ): Promise<void> {}
}
