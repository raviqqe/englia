import { ConsoleErrorReporter } from "@dictionary/application/infrastructure";
import { type ErrorReporter } from "@dictionary/application/infrastructure";

export const errorReporter: ErrorReporter = new ConsoleErrorReporter();
