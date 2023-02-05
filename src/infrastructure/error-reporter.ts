export interface IErrorReporter {
  report(error: unknown, metadata?: Record<string, unknown>): void;
}
