import { type ErrorReporter } from "./error-reporter.js";

export class ConsoleErrorReporter implements ErrorReporter {
  // eslint-disable-next-line @typescript-eslint/require-await
  public async report(
    error: unknown,
    extra?: Record<string, unknown>,
  ): Promise<void> {
    console.error({ error, extra });
  }
}
