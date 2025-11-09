import type { WordDefinition } from "@dictionary/domain";
import { expect, it } from "vitest";
import { CachedDictionaryService } from "./cached-dictionary-service.js";
import { MemoryCache } from "./memory-cache.js";
import { dictionaryService } from "./test.js";

const fakeWordDefinition: WordDefinition = { etymologies: [] };

it("caches a word", async () => {
  dictionaryService.search.mockResolvedValue(fakeWordDefinition);

  const word = "foo";

  const cache = new MemoryCache<WordDefinition>();
  const service = new CachedDictionaryService(dictionaryService, cache, []);

  expect(await cache.get(word)).toBe(undefined);
  expect(await service.search(word)).toEqual(fakeWordDefinition);
  expect(await cache.get(word)).toEqual(fakeWordDefinition);
});

it("searches a word with an invalid pattern", async () => {
  dictionaryService.search.mockResolvedValue(fakeWordDefinition);

  const word = "foo";

  const cache = new MemoryCache<WordDefinition>();
  const service = new CachedDictionaryService(dictionaryService, cache, [
    "invalid-pattern",
  ]);

  expect(await service.search(word)).toEqual({
    etymologies: [
      {
        partsOfSpeech: [
          {
            attributes: [],
            definitions: [
              {
                attributes: [],
                description: "invalid-pattern",
                examples: [],
                quotations: [],
                subDefinitions: [],
              },
            ],
            partOfSpeech: "",
          },
        ],
        pronunciation: null,
        word: "",
      },
    ],
  } satisfies WordDefinition);
  expect(await cache.get(word)).toBe(undefined);
});
