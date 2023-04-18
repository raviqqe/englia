import { expect, it } from "vitest";
import { SimpleWordDefinitionFinder } from "./simple-word-definition-finder";
import { wordSearcher } from "@/infrastructure/test";

const searcher = new SimpleWordDefinitionFinder(wordSearcher);

it("picks the first definition", async () => {
  wordSearcher.search.mockResolvedValue({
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

  expect(await searcher.search("foo")).toEqual({
    definition: "it is that.",
    partOfSpeech: "noun",
  });
});
