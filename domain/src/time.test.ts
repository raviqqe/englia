import { describe, expect, it } from "vitest";
import { inclusiveDayRange } from "./time.js";
import { startOfDay } from "date-fns";

describe(inclusiveDayRange.name, () => {
  it("lists days", () => {
    expect(
      inclusiveDayRange(new Date("2025-01-01"), new Date("2025-01-05")),
    ).toEqual(
      [
        "2025-01-01",
        "2025-01-02",
        "2025-01-03",
        "2025-01-04",
        "2025-01-05",
      ].map((date) => startOfDay(new Date(date))),
    );
  });
});
