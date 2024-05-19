export interface ErrorReporter {
  report(error: unknown, metadata?: Record<string, unknown>): Promise<void>;
}
