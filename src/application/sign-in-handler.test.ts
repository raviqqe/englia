import { it, expect, beforeEach } from "vitest";
import { SimilarWordFinder } from "./similar-word-finder";
import { MemoryCache } from "@/infrastructure/memory-cache";
import { wordSuggester } from "@/infrastructure/test";

const cache = new MemoryCache<string[]>();
const finder = new SimilarWordFinder(wordSuggester, cache, 2);

beforeEach(() => {
  cache.clear();
});

it("finds similar words", async () => {
  wordSuggester.suggest.mockResolvedValue(["app", "apples"]);

  expect(await finder.find("apple")).toEqual(["apples", "app"]);
});
