import { describe, expect, it } from "vitest";
import { inclusiveDayRange, today, yesterday } from "./time.js";
import { differenceInDays, formatDate, startOfDay } from "date-fns";
import { TZDate } from "@date-fns/tz";

it("returns today", () => {
  expect(differenceInDays(today(), yesterday())).toBe(1);
});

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

  it("lists local days", () => {
    const timezone = "Asia/Tokyo";

    expect(
      inclusiveDayRange(
        new TZDate("2025-01-01", timezone),
        new TZDate("2025-01-03", timezone),
      ).map((date) => formatDate(date, "yyyy-MM-dd")),
    ).toEqual(["2025-01-01", "2025-01-02", "2025-01-03"]);
  });
});
