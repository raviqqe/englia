import type { ErrorReporter } from "./error-reporter.js";

export class ConsoleErrorReporter implements ErrorReporter {
  // eslint-disable-next-line @typescript-eslint/require-await
  public async report(
    error: unknown,
    extra?: Record<string, unknown>,
  ): Promise<void> {
    // eslint-disable-next-line no-console
    console.error({ error, extra });
  }
}
