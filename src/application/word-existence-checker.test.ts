import { expect, it } from "vitest";
import { wordSearcher } from "@/infrastructure/test";
import { WordExistenceChecker } from "./word-existence-checker";

const checker = new WordExistenceChecker(wordSearcher);

it("checks a nonexistent word", async () => {
  wordSearcher.search.mockResolvedValue(null);

  expect(await checker.check("apple pen")).toEqual(false);
});

it("checks an existent word", async () => {
  wordSearcher.search.mockResolvedValue({ etymologies: [] });

  expect(await checker.check("apple")).toEqual(true);
});
