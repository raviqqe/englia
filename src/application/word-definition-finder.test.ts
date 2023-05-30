import { expect, it } from "vitest";
import { WordDefinitionFinder } from "./word-definition-finder.js";
import {
  dictionaryService,
  wordEventRepository,
} from "@/infrastructure/test.js";

const finder = new WordDefinitionFinder(dictionaryService, wordEventRepository);

it("finds a definition", async () => {
  dictionaryService.search.mockResolvedValue({
    etymologies: [{ partsOfSpeech: [], pronunciation: null, word: "foo" }],
  });

  expect(await finder.find("foo")).toBeTruthy();
});

it("tracks a definition search event", async () => {
  dictionaryService.search.mockResolvedValue({
    etymologies: [{ partsOfSpeech: [], pronunciation: null, word: "foo" }],
  });

  await finder.find("foo");

  expect(wordEventRepository.create).toHaveBeenNthCalledWith(1, "foo");
});

it("tracks a definition search event in a canonical form", async () => {
  dictionaryService.search.mockResolvedValue({
    etymologies: [{ partsOfSpeech: [], pronunciation: null, word: "foo" }],
  });

  await finder.find("FOO");

  expect(wordEventRepository.create).toHaveBeenNthCalledWith(1, "foo");
});
