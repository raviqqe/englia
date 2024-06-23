import {
  ConsoleErrorReporter,
  type ErrorReporter,
} from "@dictionary/application/infrastructure";

export const errorReporter: ErrorReporter = new ConsoleErrorReporter();
