import { sleep } from "@raviqqe/hidash";
import { type ErrorReporter } from "./error-reporter";
import { isIdleCallbackAvailable } from "@/app/utilities";
import configuration from "@/configuration.json";

const waitInterval = 10;

export class SentryErrorReporter implements ErrorReporter {
  private sentry?: typeof import("@sentry/nextjs");

  constructor() {
    if (typeof window === "object" && isIdleCallbackAvailable()) {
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
