import { expect, it } from "vitest";
import { streamCache, summaryGenerationService } from "./test.js";
import { CachedDictionaryService } from "./cached-dictionary-service.js";

it("searches a word", async () => {
  const word = "foo";

  const service = new CachedDictionaryService(
    summaryGenerationService,
    new MemoryCache(streamCache),
    1,
  ).search(word);
});
