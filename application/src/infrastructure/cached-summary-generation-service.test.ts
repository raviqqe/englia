import { toStream } from "@raviqqe/loscore/async";
import { expect, it } from "vitest";
import { CachedSummaryGenerationService } from "./cached-summary-generation-service.js";
import { SummaryCache } from "./summary-cache.js";
import { streamCache, summaryGenerationService } from "./test.js";

const fakeWordDefinition = { etymologies: [] };

it("generates valid summaries", async () => {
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
    await Array.fromAsync(service.generate("foo", fakeWordDefinition)),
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
    await Array.fromAsync(service.generate("foo", fakeWordDefinition)),
  ).toEqual([summary]);

  expect(streamCache.delete).toHaveBeenNthCalledWith(1, "word=foo");
});

it("deletes cache with options", async () => {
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
    await Array.fromAsync(
      service.generate("foo", fakeWordDefinition, {
        locale: "en-US",
        minimumCharacterCount: 42,
      }),
    ),
  ).toEqual([summary]);

  expect(streamCache.delete).toHaveBeenNthCalledWith(
    1,
    "locale=en-US&minimumCharacterCount=42&word=foo",
  );
});
