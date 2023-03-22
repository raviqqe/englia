import { expect, it } from "vitest";
import { SimpleWordDefinitionSearcher } from "./simple-word-definition-searcher";
import { wordSearcher } from "@/infrastructure/test";

const searcher = new SimpleWordDefinitionSearcher(wordSearcher);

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
