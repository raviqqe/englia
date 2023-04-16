import { expect, it } from "vitest";
import { WordVariantLister } from "./word-variant-lister";
import { wordSearcher } from "@/infrastructure/test";

const lister = new WordVariantLister(wordSearcher);

it("lists word variants", async () => {
  wordSearcher.search.mockResolvedValue({
    etymologies: [
      {
        partsOfSpeech: [
          {
            attributes: [
              { name: "", values: [{ attributes: [], value: "foo" }] },
            ],
            definitions: [
              {
                attributes: [],
                description: "",
                examples: [],
                subDefinitions: [],
              },
            ],
            partOfSpeech: "",
          },
        ],
        pronunciation: null,
        word: "",
      },
    ],
  });

  expect(await lister.list("foo")).toEqual(["foo"]);
});
