import { it, expect, beforeEach } from "vitest";
import { SimilarWordLister } from "./similar-word-lister.js";
import { MemoryCache } from "@/infrastructure/memory-cache.js";
import { wordSuggestionService } from "@/infrastructure/test.js";

let finder: SimilarWordLister;

beforeEach(async () => {
  finder = new SimilarWordLister(
    wordSuggestionService,
    new MemoryCache<string[]>(),
    2,
  );
});

it("finds similar words", async () => {
  wordSuggestionService.suggest.mockResolvedValue(["app", "apples"]);

  expect(await finder.list("apple")).toEqual(["apples", "app"]);
});

it("does not include words too far", async () => {
  wordSuggestionService.suggest.mockResolvedValue(["tomato"]);

  expect(await finder.list("apple")).toEqual([]);
});

it("does not include the same word", async () => {
  wordSuggestionService.suggest.mockResolvedValue(["apple", "apples"]);

  expect(await finder.list("apple")).toEqual(["apples"]);
});

it("does not include the same capitalized word", async () => {
  wordSuggestionService.suggest.mockResolvedValue(["Apple", "apples"]);

  expect(await finder.list("apple")).toEqual(["apples"]);
});

it("normalizes a word", async () => {
  wordSuggestionService.suggest.mockResolvedValue(["apple", "apples"]);

  expect(await finder.list(" apple ")).toEqual(["apples"]);
});

it("caches words", async () => {
  wordSuggestionService.suggest.mockResolvedValue(["app", "apples"]);

  expect(await finder.list("apple")).toEqual(["apples", "app"]);

  wordSuggestionService.suggest.mockResolvedValue([]);

  expect(await finder.list("apple")).toEqual(["apples", "app"]);
});
