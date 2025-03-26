import { describe, expect, it } from "vitest";
import { isSummaryValid } from "./summary.js";

describe(isSummaryValid.name, () => {
  it("validates nothing", () => {
    expect(isSummaryValid("", 1)).toBe(false);
  });

  it("validates a letter", () => {
    expect(isSummaryValid("a", 1)).toBe(true);
  });

  it("validates two letters", () => {
    expect(isSummaryValid("ab", 1)).toBe(true);
    expect(isSummaryValid("ab", 2)).toBe(true);
    expect(isSummaryValid("ab", 3)).toBe(false);
  });

  it("validates three letters", () => {
    expect(isSummaryValid("abc", 2)).toBe(true);
    expect(isSummaryValid("abc", 3)).toBe(true);
    expect(isSummaryValid("abc", 4)).toBe(false);
  });
});
