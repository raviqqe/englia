import { type ErrorReporter } from "./error-reporter";
import configuration from "@/configuration.json";

export class SentryErrorReporter implements ErrorReporter {
  private sentry?: typeof import("@sentry/nextjs");

  constructor() {
    if (typeof window === "object") {
      window.requestIdleCallback(() => this.initialize());
    } else {
      this.initialize();
    }
  }

  public async report(
    error: unknown,
    extra?: Record<string, unknown>
  ): Promise<void> {
    const initialized = this.sentry;
    this.sentry ??= await import("@sentry/nextjs");

    if (!initialized) {
      this.sentry.init(configuration.sentry);
    }

    this.sentry.captureException(error, { extra });
  }

  private initialize(): void {
    void (async () => {
      this.sentry ??= await import("@sentry/nextjs");
    })();
  }
}
