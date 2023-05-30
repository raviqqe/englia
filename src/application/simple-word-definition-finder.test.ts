import { expect, it } from "vitest";
import { SimpleWordDefinitionFinder } from "./simple-word-definition-finder.js";
import { WordDefinitionFinder } from "./word-definition-finder.js";
import { dictionaryService } from "@/infrastructure/test.js";

const searcher = new SimpleWordDefinitionFinder(
  new WordDefinitionFinder(dictionaryService)
);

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

  expect(await searcher.find("foo")).toEqual({
    description: "it is that.",
    partOfSpeech: "noun",
  });
});
