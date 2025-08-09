import { describe, expect, it } from "vitest";
import { inclusiveDayRange } from "./time.js";

describe(inclusiveDayRange.name, () => {
  it("lists days", () => {
    expect(
      inclusiveDayRange(new Date("2025-01-01"), new Date("2025-01-05")),
    ).toEqual([
      new Date("2025-01-01"),
      new Date("2025-01-02"),
      new Date("2025-01-03"),
      new Date("2025-01-04"),
      new Date("2025-01-05"),
    ]);
  });
});
