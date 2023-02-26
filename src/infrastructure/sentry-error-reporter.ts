import { IErrorReporter } from "./error-reporter";

export class SentryErrorReporter implements IErrorReporter {
  public report(_error: unknown, _metadata?: Record<string, unknown>): void {
    // Do nothing.
  }
}
