import type { ErrorReporter } from "./error-reporter.js";

export class ConsoleErrorReporter implements ErrorReporter {
  
  public async report(
    error: unknown,
    extra?: Record<string, unknown>,
  ): Promise<void> {
    // biome-ignore lint/suspicious/noConsole: Critical output
    console.error({ error, extra });
  }
}
