export interface IErrorReporter {
  // TODO Accept unknown errors.
  report(error: Error, metadata?: Record<string, unknown>): void;
}
