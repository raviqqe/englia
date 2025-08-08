import { readFile } from "node:fs/promises";
import configuration from "@dictionary/application/configuration";
import { parseDefinition } from "@dictionary/wiktionary";
import { describe, expect, it } from "vitest";
import {
  buildCanonicalWordUrl,
  buildDefinitionUrl,
  createTitle,
  decodeParameters,
  generateWordDefinitionDescription,
  mergeMeta,
  sanitizeInput,
} from "./utility.js";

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

describe(generateWordDefinitionDescription.name, () => {
  it("generates description", async () => {
    const word = "apple";
    expect(
      generateWordDefinitionDescription(
        word,
        parseDefinition(
          await readFile(`test/wiktionary/definition/${word}.html`, "utf-8"),
        ),
      ),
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
      }),
    ).toBe(`https://${configuration.domain.main}/definition/foo`);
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
      }),
    ).toBe(`https://${configuration.domain.main}/definition/Foo`);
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

const defaultMatch = {
  data: {},
  id: "",
  loaderData: {},
  params: {},
  pathname: "",
};

describe(mergeMeta.name, () => {
  it("merges descriptors", () => {
    expect(
      mergeMeta(
        [{ ...defaultMatch, meta: [{ title: "foo" }] }],
        [{ content: "bar", name: "description" }],
      ),
    ).toEqual([{ content: "bar", name: "description" }, { title: "foo" }]);
  });

  it("merges titles", () => {
    expect(
      mergeMeta(
        [{ ...defaultMatch, meta: [{ title: "foo" }] }],
        [{ title: "bar" }],
      ),
    ).toEqual([{ title: "bar" }]);
  });

  it("merges descriptions", () => {
    expect(
      mergeMeta(
        [{ ...defaultMatch, meta: [{ content: "bar", name: "description" }] }],
        [{ content: "baz", name: "description" }],
      ),
    ).toEqual([{ content: "baz", name: "description" }]);
  });
});
