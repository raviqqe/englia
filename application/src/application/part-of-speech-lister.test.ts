import { expect, it } from "vitest";
import { PartOfSpeechLister } from "./part-of-speech-lister.js";
import { dictionaryService } from "~/infrastructure/test.js";

const lister = new PartOfSpeechLister(dictionaryService);

const partOfSpeechDefinition = {
  attributes: [],
  description: "",
  examples: [],
  quotations: [],
  subDefinitions: [],
};

it("lists parts of speech", async () => {
  dictionaryService.search.mockResolvedValue({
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
  });

  expect(await lister.list("foo")).toEqual(["noun", "verb"]);
});

it("lists nothing for an empty word", async () => {
  expect(await lister.list(" ")).toEqual(null);
});

it("lists nothing for a non-existent word", async () => {
  expect(await lister.list("jabberwock")).toBe(null);
});
