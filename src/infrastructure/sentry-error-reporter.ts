import { init } from "@sentry/nextjs";
import { type IErrorReporter } from "./error-reporter";
import configuration from "@/configuration.json";

export class SentryErrorReporter implements IErrorReporter {
  private sentry?: typeof import("@sentry/nextjs");

  public async report(
    error: unknown,
    extra?: Record<string, unknown>
  ): Promise<void> {
    const initialized = this.sentry;
    this.sentry ??= await import("@sentry/nextjs");

    if (!initialized) {
      init(configuration.sentry);
    }

    this.sentry.captureException(error, { extra });
  }
}
