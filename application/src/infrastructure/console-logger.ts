import type { Logger } from "./logger.js";

export class ConsoleLogger implements Logger {
  log(...args: unknown[]): void {
    // biome-ignore lint/suspicious/noConsole: Critical output
    console.log(...args);
  }
}
