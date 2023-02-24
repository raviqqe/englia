import { expect, it } from "vitest";
import { createTitle, sanitizeInput } from "./utilities";
import configuration from "@/configuration.json";

it("creates a title", () => {
  expect(createTitle(["Foo"])).toBe(`Foo | ${configuration.name}`);
});

it("creates a title with multiple sections", () => {
  expect(createTitle(["Foo", "Bar"])).toBe(`Foo | Bar | ${configuration.name}`);
});

it("sanitizes user input", () => {
  expect(sanitizeInput("foo/bar")).toBe("foobar");
  expect(sanitizeInput("foo[bar")).toBe("foobar");
  expect(sanitizeInput("foo]bar")).toBe("foobar");
});
