import { toArray } from "@raviqqe/hidash/promise";
import { expect, it } from "vitest";
import { SynonymLister } from "./synonym-lister.js";
import { WordExistenceChecker } from "./word-existence-checker.js";
import {
  thesaurusService,
  dictionaryService,
  wordEventRepository,
} from "@/infrastructure/test.js";
import { CanonicalFormFinder } from "./canonical-form-finder.js";

const lister = new SynonymLister(
  thesaurusService,
  new WordExistenceChecker(dictionaryService),
  new CanonicalFormFinder(dictionaryService),
  wordEventRepository
);

beforeEach(() => {
  dictionaryService.search.mockResolvedValue({
    etymologies: [{ partsOfSpeech: [], pronunciation: null, word: "foo" }],
  });
});

it("lists synonyms", async () => {
  const synonym = { similarity: 1, word: "foo" };

  thesaurusService.list.mockImplementation(async function* () {
    yield synonym;
  });
  dictionaryService.search.mockResolvedValue({ etymologies: [] });

  expect(await toArray(lister.list("bar"))).toEqual([synonym]);
});

it("does not list any nonexistent word", async () => {
  const synonym = { similarity: 1, word: "foo" };

  thesaurusService.list.mockImplementation(async function* () {
    yield synonym;
  });

  expect(await toArray(lister.list("bar"))).toEqual([]);
});

it("tracks an event", async () => {
  await toArray(lister.list("bar"));

  expect(wordEventRepository.create).toHaveBeenNthCalledWith(1, "foo");
});
