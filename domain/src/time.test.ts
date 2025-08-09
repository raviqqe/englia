import { describe, expect, it } from "vitest";
import { inclusiveDayRange } from "./time.js";
import dayjs from "dayjs";

describe(inclusiveDayRange.name, () => {
  it("lists days", () => {
    expect(
      inclusiveDayRange(new Date("2025-01-01"), new Date("2025-01-05")),
    ).toEqual([
      dayjs("2025-01-01").startOf("day").toDate(),
      dayjs("2025-01-02").startOf("day").toDate(),
      dayjs("2025-01-03").startOf("day").toDate(),
      dayjs("2025-01-04").startOf("day").toDate(),
      dayjs("2025-01-05").startOf("day").toDate(),
    ]);
  });
});
