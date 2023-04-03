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

it("does not include words too far", async () => {
  wordSuggester.suggest.mockResolvedValue(["tomato"]);

  expect(await finder.find("apple")).toEqual([]);
});

it("does not include words ending with -", async () => {
  wordSuggester.suggest.mockResolvedValue(["apple-"]);

  expect(await finder.find("apple")).toEqual([]);
});

it("does not include the same word", async () => {
  wordSuggester.suggest.mockResolvedValue(["apple", "apples"]);

  expect(await finder.find("apple")).toEqual(["apples"]);
});

it("does not include the same capitalized word", async () => {
  wordSuggester.suggest.mockResolvedValue(["Apple", "apples"]);

  expect(await finder.find("apple")).toEqual(["apples"]);
});

it("normalizes a word", async () => {
  wordSuggester.suggest.mockResolvedValue(["apple", "apples"]);

  expect(await finder.find(" apple ")).toEqual(["apples"]);
});

it("caches words", async () => {
  wordSuggester.suggest.mockResolvedValue(["app", "apples"]);

  expect(await finder.find("apple")).toEqual(["apples", "app"]);

  wordSuggester.suggest.mockResolvedValue([]);

  expect(await finder.find("apple")).toEqual(["apples", "app"]);
});
