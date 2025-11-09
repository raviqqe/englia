import { expect, it } from "vitest";
import { CachedDictionaryService } from "./cached-dictionary-service.js";
import { MemoryCache } from "./memory-cache.js";
import { dictionaryService } from "./test.js";

const fakeWordDefinition = { etymologies: [] };

it("searches a word", async () => {
  dictionaryService.search.mockResolvedValue(fakeWordDefinition);

  const word = "foo";

  const service = new CachedDictionaryService(
    dictionaryService,
    new MemoryCache(),
  );

  expect(await service.search(word)).toEqual(fakeWordDefinition);
});
