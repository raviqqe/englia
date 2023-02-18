import { ILogger } from "./logger";

export class ConsoleLogger implements ILogger {
  public log(...args: unknown[]): void {
    console.log(...args);
  }
}
