import { expect, it } from "vitest";
import { WordDefinitionFinder } from "./word-definition-finder.js";
import { dictionaryService } from "@/infrastructure/test.js";

const finder = new WordDefinitionFinder(dictionaryService);

it("finds a definition", async () => {
  dictionaryService.search.mockResolvedValue({
    etymologies: [{ partsOfSpeech: [], pronunciation: null, word: "foo" }],
  });

  expect(await finder.find("foo")).toBeTruthy();
});
