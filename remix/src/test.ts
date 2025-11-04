import { cleanup } from "@testing-library/react";
import { afterEach, beforeAll, vi } from "vitest";

beforeAll(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    vi.fn(() => ({
      disconnect: vi.fn(() => undefined),
      observe: vi.fn(() => undefined),
      takeRecords: vi.fn(() => undefined),
      unobserve: vi.fn(() => undefined),
    })),
  );
});

afterEach(() => {
  vi.resetAllMocks();
  vi.restoreAllMocks();
  cleanup();
});
