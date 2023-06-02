import { toArray } from "@raviqqe/hidash/promise";
import { CachedThesaurusService } from "./cached-thesaurus-service.js";
import { SynonymCache } from "./synonym-cache.js";
import { thesaurusService, streamCache } from "./test.js";
import { it, expect } from "vitest";
import { toStream } from "@raviqqe/hidash/stream";

it("deletes cache if synonyms are invalid", async () => {
  streamCache.getOrSet.mockImplementation(async () =>
    toStream(
      (async function* () {
        yield new TextEncoder().encode(
          JSON.stringify({ similarity: 1, word: "BAR" })
        );
      })()
    )
  );
  const service = new CachedThesaurusService(
    thesaurusService,
    new SynonymCache(streamCache)
  );

  await toArray(service.list("foo"));

  expect(streamCache.delete).toHaveBeenNthCalledWith(1, "foo");
});
