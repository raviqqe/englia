import { it, expect } from "vitest";
import { sanitizeName } from "./sanitization";

it("normalizes spaces", () => {
  expect(sanitizeName(" a ")).toBe("a");
});

it("throws an error with an empty name", () => {
  expect(() => sanitizeName(" ")).toThrowError();
});
