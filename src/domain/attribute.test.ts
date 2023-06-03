import { it, expect } from "vitest";
import { stringifyAttributes } from "./attribute.js";

it("stringify an attribute", () => {
  expect(stringifyAttributes([])).toBe(null);
});
