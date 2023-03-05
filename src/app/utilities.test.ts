import { describe, expect, it } from "vitest";
import { createTitle, decodeWordSlug, sanitizeInput } from "./utilities";
import configuration from "@/configuration.json";

describe(createTitle.name, () => {
  it("creates a title", () => {
    expect(createTitle(["Foo"])).toBe(`Foo | ${configuration.name}`);
  });

  it("creates a title with multiple sections", () => {
    expect(createTitle(["Foo", "Bar"])).toBe(
      `Foo | Bar | ${configuration.name}`
    );
  });
});

describe(sanitizeInput.name, () => {
  it("sanitizes user input", () => {
    expect(sanitizeInput("foo/bar")).toBe("foobar");
    expect(sanitizeInput("foo[bar")).toBe("foobar");
    expect(sanitizeInput("foo]bar")).toBe("foobar");
  });
});

describe(decodeWordSlug.name, () => {
  it("decodes a word slug", () => {
    expect(decodeWordSlug("foo%3D", "bar")).toBe("foo=");
  });

  it("decodes a default word slug", () => {
    expect(decodeWordSlug(encodeURIComponent("[word]"), "bar")).toBe("bar");
  });
});

describe(decodeWordSlug.name, () => {
  it("decodes a word slug", () => {
    expect(decodeWordSlug("foo%3D", "bar")).toBe("foo=");
  });
});
