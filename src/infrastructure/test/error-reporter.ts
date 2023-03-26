import { type Mocked, vi } from "vitest";
import { type ErrorReporter } from "../error-reporter";

export const errorReporter: Mocked<ErrorReporter> = {
  report: vi.fn(async (_: unknown) => {}),
};
