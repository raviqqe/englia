import { IErrorReporter } from "./error-reporter";

export class SentryErrorReporter implements IErrorReporter {
  public report(error: unknown, metadata?: Record<string, unknown>): void {
    // eslint-disable-next-line no-console
    console.error(error, { extra: metadata });
  }
}
