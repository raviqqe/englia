import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import {
  buildCanonicalWordUrl,
  buildDefinitionUrl,
  createTitle,
  decodeParameters,
  decodeWordSlug,
  generateWordDefinitionDescription,
  sanitizeInput,
} from "./utility.js";
import configuration from "@/configuration.json";
import { parseDefinition } from "@/infrastructure/wiktionary.js";

describe(createTitle.name, () => {
  it("creates a title", () => {
    expect(createTitle("Foo")).toBe(`Foo | ${configuration.name}`);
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
    expect(decodeWordSlug("foo%3D")).toBe("foo=");
  });

  it("decodes é", () => {
    expect(decodeWordSlug("%C3%A9")).toBe("é");
  });

  it("decodes a default word slug", () => {
    expect(decodeWordSlug(encodeURIComponent("[word]"))).toBe("");
  });
});

describe(generateWordDefinitionDescription.name, () => {
  it("generates description", async () => {
    const word = "apple";
    expect(
      generateWordDefinitionDescription(
        word,
        parseDefinition(
          await readFile(`test/wiktionary/definition/${word}.html`, "utf-8")
        )
      )
    ).toMatchSnapshot();
  });

  it("generates a not-found message", () => {
    expect(generateWordDefinitionDescription("foo", null)).toMatchSnapshot();
  });
});

it("builds a definition URL", () => {
  expect(buildDefinitionUrl("foo")).toBe("/definition/foo");
  expect(buildDefinitionUrl("foo bar")).toBe("/definition/foo%20bar");
});

describe(buildCanonicalWordUrl.name, () => {
  it("builds a canonical word URL for a normalized word", () => {
    expect(
      buildCanonicalWordUrl({
        etymologies: [
          {
            partsOfSpeech: [],
            pronunciation: "",
            word: "foo",
          },
        ],
      })
    ).toBe(`https://${configuration.domain}/definition/foo`);
  });

  it("builds a canonical word URL for a capitalized word", () => {
    expect(
      buildCanonicalWordUrl({
        etymologies: [
          {
            partsOfSpeech: [],
            pronunciation: "",
            word: "Foo",
          },
        ],
      })
    ).toBe(`https://${configuration.domain}/definition/Foo`);
  });
});

describe(decodeParameters.name, () => {
  it("decodes spaces", () => {
    expect(decodeParameters({ foo: "bar%20baz" })).toEqual({ foo: "bar baz" });
  });

  it("decodes nothing", () => {
    expect(decodeParameters({ foo: "" })).toEqual({ foo: "" });
  });

  it("decodes a placeholder", () => {
    expect(decodeParameters({ foo: "[foo]" })).toEqual({ foo: "" });
  });
});
