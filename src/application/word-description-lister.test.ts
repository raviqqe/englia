import { expect, it } from "vitest";
import { WordDescriptionLister } from "./word-description-lister.js";
import { dictionaryService } from "@/infrastructure/test.js";

const lister = new WordDescriptionLister(dictionaryService);

it("lists descriptions", async () => {
  dictionaryService.search.mockResolvedValue({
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
            partOfSpeech: "",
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
            partOfSpeech: "",
          },
        ],
        pronunciation: null,
        word: "",
      },
    ],
  });

  expect(await lister.list("foo")).toEqual(["foo", "bar"]);
});

it("lists nothing for an empty word", async () => {
  expect(await lister.list(" ")).toEqual([]);
});

it("lists nothing for a non-existent word", async () => {
  expect(await lister.list("jabberwock")).toEqual([]);
});
