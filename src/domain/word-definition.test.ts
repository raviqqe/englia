import { describe, expect, it } from "vitest";
import { type Attribute } from "./attribute.js";
import {
  getCanonicalForm,
  getDescriptions,
  getPartsOfSpeech,
  isDefinitionCommon,
} from "./word-definition.js";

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
    attributes,
  )}`, () => {
    expect(isDefinitionCommon(attributes)).toBe(common);
  });
}

describe(getCanonicalForm.name, () => {
  it("gets a canonical form", () => {
    expect(
      getCanonicalForm({
        etymologies: [
          {
            partsOfSpeech: [],
            pronunciation: null,
            word: "foo",
          },
        ],
      }),
    ).toBe("foo");
  });

  it("fails to get a canonical form", () => {
    expect(() => getCanonicalForm({ etymologies: [] })).toThrowError(
      "Canonical form not defined",
    );
  });
});

describe(getPartsOfSpeech.name, () => {
  const partOfSpeechDefinition = {
    attributes: [],
    description: "",
    examples: [],
    quotations: [],
    subDefinitions: [],
  };

  it("gets parts of speech", () => {
    expect(
      getPartsOfSpeech({
        etymologies: [
          {
            partsOfSpeech: [
              {
                attributes: [],
                definitions: [partOfSpeechDefinition],
                partOfSpeech: "noun",
              },
              {
                attributes: [],
                definitions: [partOfSpeechDefinition],
                partOfSpeech: "verb",
              },
            ],
            pronunciation: null,
            word: "",
          },
        ],
      }),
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
                definitions: [partOfSpeechDefinition],
                partOfSpeech: "verb",
              },
              {
                attributes: [],
                definitions: [partOfSpeechDefinition],
                partOfSpeech: "noun",
              },
            ],
            pronunciation: null,
            word: "",
          },
        ],
      }),
    ).toEqual(["verb", "noun"]);
  });

  it("de-duplicates parts of speech", () => {
    expect(
      getPartsOfSpeech({
        etymologies: [
          {
            partsOfSpeech: [
              {
                attributes: [],
                definitions: [partOfSpeechDefinition],
                partOfSpeech: "noun",
              },
              {
                attributes: [],
                definitions: [partOfSpeechDefinition],
                partOfSpeech: "noun",
              },
            ],
            pronunciation: null,
            word: "",
          },
        ],
      }),
    ).toEqual(["noun"]);
  });

  it("filters out uncommon parts of speech", () => {
    expect(
      getPartsOfSpeech({
        etymologies: [
          {
            partsOfSpeech: [
              {
                attributes: [],
                definitions: [
                  {
                    ...partOfSpeechDefinition,
                    attributes: [],
                  },
                ],
                partOfSpeech: "noun",
              },
              {
                attributes: [],
                definitions: [
                  {
                    ...partOfSpeechDefinition,
                    attributes: [{ name: "obsolete", values: [] }],
                  },
                ],
                partOfSpeech: "verb",
              },
            ],
            pronunciation: null,
            word: "",
          },
        ],
      }),
    ).toEqual(["noun"]);
  });

  it("does not fall back to an uncommon part of speech", () => {
    expect(
      getPartsOfSpeech({
        etymologies: [
          {
            partsOfSpeech: [
              {
                attributes: [],
                definitions: [
                  {
                    ...partOfSpeechDefinition,
                    attributes: [{ name: "obsolete", values: [] }],
                  },
                ],
                partOfSpeech: "noun",
              },
            ],
            pronunciation: null,
            word: "",
          },
        ],
      }),
    ).toEqual([]);
  });
});

describe(getDescriptions.name, () => {
  it("gets descriptions", () => {
    expect(
      getDescriptions({
        etymologies: [
          {
            partsOfSpeech: [
              {
                attributes: [],
                definitions: [
                  {
                    attributes: [],
                    description: "foo",
                    examples: [],
                    quotations: [],
                    subDefinitions: [],
                  },
                  {
                    attributes: [],
                    description: "bar",
                    examples: [],
                    quotations: [],
                    subDefinitions: [],
                  },
                ],
                partOfSpeech: "noun",
              },
            ],
            pronunciation: null,
            word: "",
          },
        ],
      }),
    ).toEqual(["foo", "bar"]);
  });

  it("gets nested descriptions", () => {
    expect(
      getDescriptions({
        etymologies: [
          {
            partsOfSpeech: [
              {
                attributes: [],
                definitions: [
                  {
                    attributes: [],
                    description: "foo",
                    examples: [],
                    quotations: [],
                    subDefinitions: [
                      {
                        attributes: [],
                        description: "bar",
                        examples: [],
                        quotations: [],
                        subDefinitions: [],
                      },
                    ],
                  },
                ],
                partOfSpeech: "noun",
              },
            ],
            pronunciation: null,
            word: "",
          },
        ],
      }),
    ).toEqual(["foo", "bar"]);
  });

  it("filters descriptions by a part of speech", () => {
    expect(
      getDescriptions(
        {
          etymologies: [
            {
              partsOfSpeech: [
                {
                  attributes: [],
                  definitions: [
                    {
                      attributes: [],
                      description: "foo",
                      examples: [],
                      quotations: [],
                      subDefinitions: [],
                    },
                  ],
                  partOfSpeech: "noun",
                },
                {
                  attributes: [],
                  definitions: [
                    {
                      attributes: [],
                      description: "bar",
                      examples: [],
                      quotations: [],
                      subDefinitions: [],
                    },
                  ],
                  partOfSpeech: "verb",
                },
              ],
              pronunciation: null,
              word: "",
            },
          ],
        },
        "noun",
      ),
    ).toEqual(["foo"]);
  });

  it("filters uncommon descriptions", () => {
    expect(
      getDescriptions(
        {
          etymologies: [
            {
              partsOfSpeech: [
                {
                  attributes: [],
                  definitions: [
                    {
                      attributes: [{ name: "rare", values: [] }],
                      description: "foo",
                      examples: [],
                      quotations: [],
                      subDefinitions: [],
                    },
                  ],
                  partOfSpeech: "noun",
                },
              ],
              pronunciation: null,
              word: "",
            },
          ],
        },
        "noun",
      ),
    ).toEqual([]);
  });

  it("formats a description", () => {
    expect(
      getDescriptions(
        {
          etymologies: [
            {
              partsOfSpeech: [
                {
                  attributes: [],
                  definitions: [
                    {
                      attributes: [],
                      description: "foo:",
                      examples: [],
                      quotations: [],
                      subDefinitions: [],
                    },
                  ],
                  partOfSpeech: "noun",
                },
              ],
              pronunciation: null,
              word: "",
            },
          ],
        },
        "noun",
      ),
    ).toEqual(["foo."]);
  });

  it("de-duplicates descriptions", () => {
    expect(
      getDescriptions(
        {
          etymologies: [
            {
              partsOfSpeech: [
                {
                  attributes: [],
                  definitions: [
                    {
                      attributes: [],
                      description: "foo",
                      examples: [],
                      quotations: [],
                      subDefinitions: [],
                    },
                    {
                      attributes: [],
                      description: "foo",
                      examples: [],
                      quotations: [],
                      subDefinitions: [],
                    },
                  ],
                  partOfSpeech: "noun",
                },
              ],
              pronunciation: null,
              word: "",
            },
          ],
        },
        "noun",
      ),
    ).toEqual(["foo"]);
  });

  it("gets descriptions with attributes", () => {
    expect(
      getDescriptions({
        etymologies: [
          {
            partsOfSpeech: [
              {
                attributes: [],
                definitions: [
                  {
                    attributes: [
                      {
                        name: "bar",
                        values: [{ attributes: [], value: "baz" }],
                      },
                      {
                        name: "qux",
                        values: [],
                      },
                    ],
                    description: "foo",
                    examples: [],
                    quotations: [],
                    subDefinitions: [],
                  },
                ],
                partOfSpeech: "noun",
              },
            ],
            pronunciation: null,
            word: "",
          },
        ],
      }),
    ).toEqual(["(bar: baz; qux) foo"]);
  });
});
