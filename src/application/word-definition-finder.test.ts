import { expect, it } from "vitest";
import { WordDefinitionFinder } from "./word-definition-finder.js";
import {
  dictionaryService,
  wordEventRepository,
} from "@/infrastructure/test.js";

const finder = new WordDefinitionFinder(dictionaryService, wordEventRepository);

it("finds a definition", async () => {
  dictionaryService.search.mockResolvedValue({ etymologies: [] });

  expect(await finder.find("foo")).toBeTruthy();
});

it("tracks a definition search event", async () => {
  dictionaryService.search.mockResolvedValue({ etymologies: [] });

  await finder.find("foo");

  expect(wordEventRepository.create).toHaveBeenNthCalledWith(1, [["foo"]]);
});
