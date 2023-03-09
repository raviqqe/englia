import { type IErrorReporter } from "@/infrastructure";
import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter";

export const errorReporter: IErrorReporter = new SentryErrorReporter();
