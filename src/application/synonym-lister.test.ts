import { toArray } from "@raviqqe/hidash/promise.js";
import { expect, it } from "vitest";
import { SynonymLister } from "./synonym-lister";
import { WordExistenceChecker } from "./word-existence-checker";
import { thesaurusService, wordSearcher } from "@/infrastructure/test";

const lister = new SynonymLister(
  thesaurusService,
  new WordExistenceChecker(wordSearcher)
);

it("lists synonyms", async () => {
  const synonym = { similarity: 1, word: "foo" };

  thesaurusService.list.mockImplementation(async function* () {
    yield synonym;
  });
  wordSearcher.search.mockResolvedValue({ etymologies: [] });

  expect(await toArray(lister.list("bar"))).toEqual([synonym]);
});

it("does not list any nonexistent word", async () => {
  const synonym = { similarity: 1, word: "foo" };

  thesaurusService.list.mockImplementation(async function* () {
    yield synonym;
  });

  expect(await toArray(lister.list("bar"))).toEqual([]);
});
