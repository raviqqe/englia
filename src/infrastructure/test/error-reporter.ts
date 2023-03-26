import { type Mocked, vi } from "vitest";
import { ErrorReporter } from "../error-reporter";

export const errorReporter: Mocked<ErrorReporter> = {
  report: vi.fn(async (_: unknown) => {}),
};
