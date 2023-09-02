import { toArray } from "@raviqqe/hidash/promise";
import { beforeEach, expect, it } from "vitest";
import { CanonicalFormFinder } from "./canonical-form-finder.js";
import { ThesaurusWordLister } from "./thesaurus-word-lister.js";
import { WordExistenceChecker } from "./word-existence-checker.js";
import {
  thesaurusService,
  dictionaryService,
  wordEventRepository,
} from "@/infrastructure/test.js";

const lister = new ThesaurusWordLister(
  thesaurusService,
  new WordExistenceChecker(dictionaryService),
  new CanonicalFormFinder(dictionaryService),
  wordEventRepository,
);

beforeEach(() => {
  dictionaryService.search.mockResolvedValue({
    etymologies: [{ partsOfSpeech: [], pronunciation: null, word: "foo" }],
  });
});

it("lists synonyms", async () => {
  const synonym = { probability: 1, word: "foo" };

  thesaurusService.list.mockImplementation(async function* () {
    yield synonym;
  });

  expect(await toArray(lister.list("bar"))).toEqual([synonym]);
});

it("does not list any nonexistent word", async () => {
  const synonym = { probability: 1, word: "foo" };

  thesaurusService.list.mockImplementation(async function* () {
    yield synonym;
  });
  dictionaryService.search.mockResolvedValue(null);

  expect(await toArray(lister.list("bar"))).toEqual([]);
});

it("tracks an event", async () => {
  await toArray(lister.list("bar"));

  expect(wordEventRepository.create).toHaveBeenNthCalledWith(1, "foo");
});
