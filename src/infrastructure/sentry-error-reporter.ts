import { sleep } from "@raviqqe/hidash/promise.js";
import { type ErrorReporter } from "./error-reporter.js";
import { isIdleCallbackAvailable } from "@/app/utilities.js";
import configuration from "@/configuration.json.js";

const waitInterval = 10;

export class SentryErrorReporter implements ErrorReporter {
  private sentry?: typeof import("@sentry/nextjs");

  constructor() {
    if (isIdleCallbackAvailable()) {
      window.requestIdleCallback(() => this.initialize());
    } else {
      this.initialize();
    }
  }

  public async report(
    error: unknown,
    extra?: Record<string, unknown>
  ): Promise<void> {
    while (!this.sentry) {
      await sleep(waitInterval);
    }

    this.sentry.captureException(error, { extra });
  }

  private initialize(): void {
    void (async () => {
      this.sentry ??= await import("@sentry/nextjs");
      this.sentry.init(configuration.sentry);
    })();
  }
}
