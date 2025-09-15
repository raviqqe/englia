import { toStream } from "@raviqqe/loscore/async";
import { expect, it } from "vitest";
import { StreamCachedThesaurusService } from "./stream-cached-thesaurus-service.js";
import { streamCache, thesaurusService } from "./test.js";
import { ThesaurusWordStreamCache } from "./thesaurus-word-stream-cache.js";

it("lists valid synonyms", async () => {
  const synonym = { probability: 1, word: "bar" };

  streamCache.getOrSet.mockImplementation(async () =>
    toStream(
      (async function* () {
        yield new TextEncoder().encode(JSON.stringify(synonym));
      })(),
    ),
  );
  const service = new StreamCachedThesaurusService(
    thesaurusService,
    new ThesaurusWordStreamCache(streamCache),
  );

  expect(await Array.fromAsync(service.list("foo"))).toEqual([synonym]);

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
  const service = new StreamCachedThesaurusService(
    thesaurusService,
    new ThesaurusWordStreamCache(streamCache),
  );

  expect(await Array.fromAsync(service.list("foo"))).toEqual([synonym]);

  expect(streamCache.delete).toHaveBeenNthCalledWith(1, "foo");
});
