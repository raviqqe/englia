import { it, expect } from "vitest";
import { normalizeText } from "./normalization.js";

it("normalizes inner spaces", () => {
  expect(normalizeText("a  b")).toBe("a b");
});

it("normalizes outer spaces", () => {
  expect(normalizeText(" a ")).toBe("a");
});
