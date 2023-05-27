import { describe, expect, it } from "vitest";
import { type Attribute } from "./attribute.js";
import { getPartsOfSpeech, isDefinitionCommon } from "./word-definition.js";

const cases: [Attribute[], boolean][] = [
  [[], true] as [Attribute[], boolean],
  [[{ name: "foo", values: [] }], true],
  [[{ name: "obsolete", values: [] }], false],
  [
    [
      { name: "foo", values: [] },
      { name: "obsolete", values: [] },
    ],
    false,
  ],
  [[{ name: "biology", values: [] }], false],
];

for (const [attributes, common] of cases) {
  it(`checks if a definition is common for attributes of ${JSON.stringify(
    attributes
  )}`, () => {
    expect(isDefinitionCommon(attributes)).toBe(common);
  });
}

describe(getPartsOfSpeech.name, () => {
  it("gets parts of speech", () => {
    expect(
      getPartsOfSpeech({
        etymologies: [
          {
            partsOfSpeech: [
              {
                attributes: [],
                definitions: [],
                partOfSpeech: "noun",
              },
              {
                attributes: [],
                definitions: [],
                partOfSpeech: "verb",
              },
            ],
            pronunciation: null,
            word: "",
          },
        ],
      })
    ).toEqual(["noun", "verb"]);
  });

  it("sorts parts of speech", () => {
    expect(
      getPartsOfSpeech({
        etymologies: [
          {
            partsOfSpeech: [
              {
                attributes: [],
                definitions: [],
                partOfSpeech: "verb",
              },
              {
                attributes: [],
                definitions: [],
                partOfSpeech: "noun",
              },
            ],
            pronunciation: null,
            word: "",
          },
        ],
      })
    ).toEqual(["noun", "verb"]);
  });

  it("de-duplicates parts of speech", () => {
    expect(
      getPartsOfSpeech({
        etymologies: [
          {
            partsOfSpeech: [
              {
                attributes: [],
                definitions: [],
                partOfSpeech: "noun",
              },
              {
                attributes: [],
                definitions: [],
                partOfSpeech: "noun",
              },
            ],
            pronunciation: null,
            word: "",
          },
        ],
      })
    ).toEqual(["noun"]);
  });
});
