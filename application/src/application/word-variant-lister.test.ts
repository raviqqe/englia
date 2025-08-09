import { expect, it } from "vitest";
import { dictionaryService } from "~/infrastructure/test.js";
import { WordVariantLister } from "./word-variant-lister.js";

const lister = new WordVariantLister(dictionaryService);

it("lists word variants", async () => {
  dictionaryService.search.mockResolvedValue({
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
                quotations: [],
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

it("lists nothing for an empty word", async () => {
  expect(await lister.list(" ")).toEqual([]);
});

it("lists nothing for a non-existent word", async () => {
  expect(await lister.list("jabberwock")).toEqual([]);
});
