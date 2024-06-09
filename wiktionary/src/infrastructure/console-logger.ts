import { type Logger } from "./logger.js";

export class ConsoleLogger implements Logger {
  public log(...args: unknown[]): void {
    // eslint-disable-next-line no-console
    console.log(...args);
  }
}
