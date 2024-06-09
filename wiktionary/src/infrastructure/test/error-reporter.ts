import { type Mocked, vi } from "vitest";
import { type ErrorReporter } from "../error-reporter.js";

export const errorReporter: Mocked<ErrorReporter> = {
  report: vi.fn(async (_: unknown) => {}),
};
