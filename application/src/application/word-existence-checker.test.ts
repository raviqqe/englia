import { expect, it } from "vitest";
import { WordExistenceChecker } from "./word-existence-checker.js";
import { dictionaryService } from "@/infrastructure/test.js";

const checker = new WordExistenceChecker(dictionaryService);

it("checks a nonexistent word", async () => {
  dictionaryService.search.mockResolvedValue(null);

  expect(await checker.check("apple pen")).toEqual(false);
});

it("checks an existent word", async () => {
  dictionaryService.search.mockResolvedValue({ etymologies: [] });

  expect(await checker.check("apple")).toEqual(true);
});
