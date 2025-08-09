import type { Logger } from "./logger.js";

export class ConsoleLogger implements Logger {
  public log(...args: unknown[]): void {
    // biome-ignore lint/suspicious/noConsole: Critical output
    console.log(...args);
  }
}
