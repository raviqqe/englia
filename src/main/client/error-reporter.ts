import { ConsoleErrorReporter } from "@/infrastructure/console-error-reporter.js";
import { type ErrorReporter } from "@/infrastructure.js";

export const errorReporter: ErrorReporter = new ConsoleErrorReporter();
