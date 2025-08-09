import { expect, it } from "vitest";
import { dictionaryService } from "~/infrastructure/test.js";
import { SimpleWordDefinitionFinder } from "./simple-word-definition-finder.js";

const finder = new SimpleWordDefinitionFinder(dictionaryService);

it("picks the first definition", async () => {
  dictionaryService.search.mockResolvedValue({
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
  });

  expect(await finder.find("foo")).toEqual({
    description: "it is that.",
    partOfSpeech: "noun",
  });
});
