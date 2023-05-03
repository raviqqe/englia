import { expect, it } from "vitest";
import { thesaurusService, wordSearcher } from "@/infrastructure/test";
import { SynonymLister } from "./synonym-lister";
import { toArray } from "@raviqqe/hidash/promise.js";
import { WordExistenceChecker } from "./word-existence-checker";

const lister = new SynonymLister(
  thesaurusService,
  new WordExistenceChecker(wordSearcher)
);

it("lists synonyms", async () => {
  const synonym = { word: "foo", similarity: 1 };

  thesaurusService.list.mockImplementation(async function* () {
    yield synonym;
  });
  wordSearcher.search.mockResolvedValue({ etymologies: [] });

  expect(await toArray(lister.list("bar"))).toEqual([synonym]);
});

it("does not list any nonexistent word", async () => {
  const synonym = { word: "foo", similarity: 1 };

  thesaurusService.list.mockImplementation(async function* () {
    yield synonym;
  });

  expect(await toArray(lister.list("bar"))).toEqual([]);
});
