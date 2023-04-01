import { it, expect } from "vitest";
import { SimilarWordFinder } from "./similar-word-finder";
import { MemoryCache } from "@/infrastructure/memory-cache";
import { wordSuggester } from "@/infrastructure/test";

const finder = new SimilarWordFinder(wordSuggester, new MemoryCache(), 2);

it("finds similar words", async () => {
  wordSuggester.suggest.mockResolvedValue(["apple", "ape", "app", "apples"]);

  expect(await finder.find("apple")).toEqual(["apple", "apples"]);
});

it("caches words", async () => {
  wordSuggester.suggest.mockResolvedValue(["apple", "ape", "app", "apples"]);

  expect(await finder.find("apple")).toEqual(["apple", "apples"]);

  wordSuggester.suggest.mockResolvedValue([]);

  expect(await finder.find("apple")).toEqual(["apple", "apples"]);
});
