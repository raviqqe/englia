import { type IErrorReporter } from "./error-reporter";
import configuration from "@/configuration.json";

const initializationDelay = 10000;

export class SentryErrorReporter implements IErrorReporter {
  private sentry?:
    | typeof import("@sentry/nextjs")
    | typeof import("@sentry/browser");

  constructor() {
    if (typeof window === "object") {
      window.requestIdleCallback(
        () =>
          void (async () => {
            this.sentry ??= await import("@sentry/browser");
          })(),
        { timeout: initializationDelay }
      );
    }
  }

  public async report(
    error: unknown,
    extra?: Record<string, unknown>
  ): Promise<void> {
    const initialized = this.sentry;
    this.sentry ??=
      typeof window === "object"
        ? await import("@sentry/browser")
        : await import("@sentry/nextjs");

    if (!initialized) {
      this.sentry.init(configuration.sentry);
    }

    this.sentry.captureException(error, { extra });
  }
}
