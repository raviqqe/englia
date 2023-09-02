import { toArray } from "@raviqqe/hidash/promise";
import { toStream } from "@raviqqe/hidash/stream";
import { it, expect } from "vitest";
import { CachedThesaurusService } from "./cached-thesaurus-service.js";
import { ThesaurusWordCache } from "./thesaurus-word-cache.js";
import { thesaurusService, streamCache } from "./test.js";

it("lists valid synonyms", async () => {
  const synonym = { probability: 1, word: "bar" };

  streamCache.getOrSet.mockImplementation(async () =>
    toStream(
      (async function* () {
        yield new TextEncoder().encode(JSON.stringify(synonym));
      })(),
    ),
  );
  const service = new CachedThesaurusService(
    thesaurusService,
    new ThesaurusWordCache(streamCache),
  );

  expect(await toArray(service.list("foo"))).toEqual([synonym]);

  expect(streamCache.delete).not.toHaveBeenCalled();
});

it("deletes cache if synonyms are invalid", async () => {
  const synonym = { probability: 1, word: "BAR" };

  streamCache.getOrSet.mockImplementation(async () =>
    toStream(
      (async function* () {
        yield new TextEncoder().encode(JSON.stringify(synonym));
      })(),
    ),
  );
  const service = new CachedThesaurusService(
    thesaurusService,
    new ThesaurusWordCache(streamCache),
  );

  expect(await toArray(service.list("foo"))).toEqual([synonym]);

  expect(streamCache.delete).toHaveBeenNthCalledWith(1, "foo");
});
