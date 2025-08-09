import { type Logger } from "./logger.js";

export class ConsoleLogger implements Logger {
  public log(...args: unknown[]): void {
    // biome-ignore lint/suspicious/noConsole: critical output
    console.log(...args);
  }
}
