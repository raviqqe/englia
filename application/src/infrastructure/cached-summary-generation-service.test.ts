import { toArray, toStream } from "@raviqqe/loscore/async";
import { expect, it } from "vitest";
import { CachedSummaryGenerationService } from "./cached-summary-generation-service.js";
import { SummaryCache } from "./summary-cache.js";
import { summaryGenerationService, streamCache } from "./test.js";

const fakeWordDefinition = { etymologies: [] };

it("generates valid summarys", async () => {
  const summary = "foo";

  streamCache.getOrSet.mockImplementation(async () =>
    toStream(
      (async function* () {
        yield new TextEncoder().encode(summary);
      })(),
    ),
  );
  const service = new CachedSummaryGenerationService(
    summaryGenerationService,
    new SummaryCache(streamCache),
    1,
  );

  expect(
    await toArray(service.generate("foo", fakeWordDefinition, "en-US")),
  ).toEqual([summary]);

  expect(streamCache.delete).not.toHaveBeenCalled();
});

it("deletes cache", async () => {
  const summary = "foo";

  streamCache.getOrSet.mockImplementation(async () =>
    toStream(
      (async function* () {
        yield new TextEncoder().encode(summary);
      })(),
    ),
  );
  const service = new CachedSummaryGenerationService(
    summaryGenerationService,
    new SummaryCache(streamCache),
    4,
  );

  expect(
    await toArray(service.generate("foo", fakeWordDefinition, "en-US")),
  ).toEqual([summary]);

  expect(streamCache.delete).toHaveBeenNthCalledWith(
    1,
    "locale=en-US&word=foo",
  );
});

//it("deletes cache with part of speech and description", async () => {
//  const summary = "bar";
//
//  streamCache.getOrSet.mockImplementation(async () =>
//    toStream(
//      (async function* () {
//        yield new TextEncoder().encode(summary);
//      })(),
//    ),
//  );
//  const service = new CachedSummaryGenerationService(
//    summaryGenerationService,
//    new SummaryCache(streamCache),
//  );
//
//  expect(
//    await toArray(
//      service.generate("foo", [], { description: "baz", partOfSpeech: "noun" }),
//    ),
//  ).toEqual([summary]);
//
//  expect(streamCache.delete).toHaveBeenNthCalledWith(
//    1,
//    "description=baz&partOfSpeech=noun&word=foo",
//  );
//});
