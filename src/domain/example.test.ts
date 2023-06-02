import { describe, expect, it } from "vitest";
import { areExamplesValid } from "./example.js";

describe(areExamplesValid.name, () => {
  it("validates nothing", () => {
    expect(areExamplesValid("", [])).toBe(false);
  });

  it("validates a blank line", () => {
    expect(areExamplesValid("\n", [])).toBe(false);
  });

  it("validates an example with no word", () => {
    expect(areExamplesValid("foo", [])).toBe(false);
  });

  it("validates an example", () => {
    expect(areExamplesValid("foo", ["foo"])).toBe(true);
  });

  it("validates an example with a variant", () => {
    expect(areExamplesValid("apples", ["apple", "apples"])).toBe(true);
  });

  it("validates examples", () => {
    expect(areExamplesValid("foo bar\nbaz foo", ["foo"])).toBe(true);
  });

  it("validates examples with a blank line", () => {
    expect(areExamplesValid("foo bar\n\nbaz foo", ["foo"])).toBe(true);
  });

  it("validates invalid examples", () => {
    expect(areExamplesValid("foo bar\nbaz qux", ["foo"])).toBe(false);
  });
});
