import { init } from "@sentry/nextjs";
import { type IErrorReporter } from "./error-reporter";

export class SentryErrorReporter implements IErrorReporter {
  private sentry?: typeof import("@sentry/nextjs");

  public async report(
    error: unknown,
    metadata?: Record<string, unknown>
  ): Promise<void> {
    const initialized = this.sentry;
    this.sentry ??= await import("@sentry/nextjs");

    if (!initialized) {
      init({
        dsn: "https://579c529647e74e0caf89c54fb7b11859@o260574.ingest.sentry.io/4504559868116992",
      });
    }

    this.sentry.captureException(error, {
      extra: metadata,
    });
  }
}
