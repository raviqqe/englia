import { it, expect } from "vitest";
import { SimilarWordFinder } from "./similar-word-finder";
import { wordSuggester } from "@/infrastructure/test";

const finder = new SimilarWordFinder(wordSuggester, 2);

it("finds similar words", async () => {
  wordSuggester.suggest.mockResolvedValue(["apple", "ape", "app", "apples"]);

  expect(await finder.find("apple")).toEqual(["apple", "apples"]);
});
