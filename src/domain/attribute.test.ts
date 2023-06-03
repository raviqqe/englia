import { it, expect } from "vitest";
import { stringifyAttributes } from "./attribute.js";

it("stringify an attribute", () => {
  expect(stringifyAttributes([])).toBe(null);
  expect(stringifyAttributes([{ name: "foo", values: [] }])).toBe("(foo)");
  expect(
    stringifyAttributes([
      { name: "foo", values: [] },
      { name: "bar", values: [] },
    ])
  ).toBe("(foo; bar)");
});
