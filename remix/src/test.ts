import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    vi.fn(function (this: IntersectionObserver) {
      this.disconnect = vi.fn(() => {});
      this.observe = vi.fn(() => {});
      this.takeRecords = vi.fn(() => []);
      this.unobserve = vi.fn(() => {});
    }),
  );
});

afterEach(() => {
  vi.resetAllMocks();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  cleanup();
});
