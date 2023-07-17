import { toArray } from "@raviqqe/hidash/promise";
import { beforeEach, expect, it } from "vitest";
import { CanonicalFormFinder } from "./canonical-form-finder.js";
import { ExampleLister } from "./example-lister.js";
import { WordVariantLister } from "./word-variant-lister.js";
import {
  dictionaryService,
  wordEventRepository,
  exampleGenerationService,
} from "@/infrastructure/test.js";

const lister = new ExampleLister(
  exampleGenerationService,
  new WordVariantLister(dictionaryService),
  new CanonicalFormFinder(dictionaryService),
  wordEventRepository,
);

beforeEach(() => {
  dictionaryService.search.mockResolvedValue({
    etymologies: [{ partsOfSpeech: [], pronunciation: null, word: "foo" }],
  });
});

it("lists examples", async () => {
  exampleGenerationService.generate.mockImplementation(async function* () {
    yield "foo";
  });

  expect(await toArray(lister.list("bar"))).toEqual(["foo"]);
});

it("does not list any nonexistent word", async () => {
  exampleGenerationService.generate.mockImplementation(async function* () {
    yield "foo";
  });
  dictionaryService.search.mockResolvedValue(null);

  expect(await toArray(lister.list("bar"))).toEqual([]);
});

it("tracks an event", async () => {
  await toArray(lister.list("bar"));

  expect(wordEventRepository.create).toHaveBeenNthCalledWith(1, "foo");
});
