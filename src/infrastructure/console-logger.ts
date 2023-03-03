import { type ILogger } from "./logger.js";

export class ConsoleLogger implements ILogger {
  public log(...args: unknown[]): void {
    // eslint-disable-next-line no-console
    console.log(...args);
  }
}
