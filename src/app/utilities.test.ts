import { readFile } from "fs/promises";
import { resolve } from "path";
import { describe, expect, it } from "vitest";
import {
  buildCanonicalWordUrl,
  buildDefinitionUrl,
  createTitle,
  decodeWordSlug,
  generateWordDefinitionDescription,
  sanitizeInput,
} from "./utilities.js";
import configuration from "@/configuration.json.js";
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
    expect(decodeWordSlug("foo%3D", "bar")).toBe("foo=");
  });

  it("decodes é", () => {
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
        parseDefinition(
          await readFile(resolve(__dirname, `../../test/${word}.html`), "utf-8")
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
