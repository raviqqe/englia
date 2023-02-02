export interface IErrorReporter {
  report(error: Error, metadata?: Record<string, unknown>): void;
}
