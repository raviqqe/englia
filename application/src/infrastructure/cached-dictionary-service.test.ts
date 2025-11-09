import type { WordDefinition } from "@dictionary/domain";
import { expect, it } from "vitest";
import { CachedDictionaryService } from "./cached-dictionary-service.js";
import { MemoryCache } from "./memory-cache.js";
import { dictionaryService } from "./test.js";

const validWordDefinition: WordDefinition = { etymologies: [] };
const invalidWordDefinition: WordDefinition = {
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
};

it("caches a word", async () => {
  dictionaryService.search.mockResolvedValue(validWordDefinition);

  const word = "foo";

  const cache = new MemoryCache<WordDefinition>();
  const service = new CachedDictionaryService(dictionaryService, cache, []);

  expect(await cache.get(word)).toBe(undefined);
  expect(await service.search(word)).toEqual(validWordDefinition);
  expect(await cache.get(word)).toEqual(validWordDefinition);
});

it("searches a word with an invalid pattern", async () => {
  dictionaryService.search.mockResolvedValue(invalidWordDefinition);

  const word = "foo";

  const cache = new MemoryCache<WordDefinition>();
  const service = new CachedDictionaryService(dictionaryService, cache, [
    "invalid-pattern",
  ]);

  expect(await service.search(word)).toEqual(invalidWordDefinition);
  expect(await cache.get(word)).toBe(undefined);
});
