import { readFile } from "fs/promises";
import { resolve } from "path";
import { describe, expect, it } from "vitest";
import {
  createTitle,
  decodeWordSlug,
  generateWordDefinitionDescription,
  sanitizeInput,
} from "./utilities";
import configuration from "@/configuration.json";
import { parse } from "@/infrastructure/wiktionary";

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

  it("decodes e`", () => {
    expect(decodeWordSlug("%C3%A9", "")).toBe("é");
  });

  it("decodes a default word slug", () => {
    expect(decodeWordSlug(encodeURIComponent("[word]"), "bar")).toBe("bar");
  });
});

describe(generateWordDefinitionDescription.name, () => {
  it("decodes a word slug", async () => {
    const word = "apple";
    expect(
      generateWordDefinitionDescription(
        word,
        parse(
          await readFile(resolve(__dirname, `../../test/${word}.html`), "utf-8")
        )
      )
    ).toMatchSnapshot();
  });

  it("generates a not-found message", () => {
    expect(generateWordDefinitionDescription("foo", null)).toMatchSnapshot();
  });
});
