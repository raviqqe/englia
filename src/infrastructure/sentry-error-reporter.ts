import { IErrorReporter } from "./error-reporter";

export class SentryErrorReporter implements IErrorReporter {
  public report(error: Error): void {
    setTimeout(() => {
      throw error;
    }, 0);
  }
}
