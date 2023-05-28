import { it, expect } from "vitest";
import { convertToSimpleDefinition } from "./simple-word-definition.js";

it("coverts a definition to a simple one", () => {
  expect(
    convertToSimpleDefinition({
      etymologies: [
        {
          partsOfSpeech: [
            {
              attributes: [],
              definitions: [
                {
                  attributes: [],
                  description: "it is that.",
                  examples: [],
                  quotations: [],
                  subDefinitions: [],
                },
              ],
              partOfSpeech: "noun",
            },
          ],
          pronunciation: null,
          word: "foo",
        },
      ],
    })
  ).toEqual({
    definition: "it is that.",
    partOfSpeech: "noun",
  });
});

it("coverts a definition with an empty definition with sub-definitions", () => {
  expect(
    convertToSimpleDefinition({
      etymologies: [
        {
          partsOfSpeech: [
            {
              attributes: [],
              definitions: [
                {
                  attributes: [],
                  description: "",
                  examples: [],
                  quotations: [],
                  subDefinitions: [
                    {
                      attributes: [],
                      description: "it is that.",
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
          word: "foo",
        },
      ],
    })
  ).toEqual({
    definition: "it is that.",
    partOfSpeech: "noun",
  });
});

it("coverts a definition with a formatted description", () => {
  expect(
    convertToSimpleDefinition({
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
          word: "foo",
        },
      ],
    })
  ).toEqual({
    definition: "foo.",
    partOfSpeech: "noun",
  });
});
