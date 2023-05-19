import { expect, it } from "vitest";
import { SimpleWordDefinitionFinder } from "./simple-word-definition-finder";
import { dictionaryService } from "@/infrastructure/test";

const searcher = new SimpleWordDefinitionFinder(dictionaryService);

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
    definition: "it is that.",
    partOfSpeech: "noun",
  });
});
