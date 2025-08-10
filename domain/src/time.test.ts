import { TZDate } from "@date-fns/tz";
import {
  differenceInDays,
  formatDate as formatDateFnDate,
  startOfDay,
} from "date-fns";
import { describe, expect, it } from "vitest";
import { formatDate, inclusiveDayRange, today, yesterday } from "./time.js";

it("returns today", () => {
  expect(differenceInDays(today(), yesterday())).toBe(1);
});

describe(formatDate.name, () => {
  it("returns predefined dates", () => {
    expect(formatDate(today())).toBe("Today");
    expect(formatDate(yesterday())).toBe("Yesterday");
  });
});

describe(inclusiveDayRange.name, () => {
  it("lists a day", () => {
    expect(
      inclusiveDayRange(new Date("2025-01-01"), new Date("2025-01-01")),
    ).toEqual([startOfDay(new Date("2025-01-01"))]);
  });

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
      ).map((date) => formatDateFnDate(date, "yyyy-MM-dd")),
    ).toEqual(["2025-01-01", "2025-01-02", "2025-01-03"]);
  });
});
