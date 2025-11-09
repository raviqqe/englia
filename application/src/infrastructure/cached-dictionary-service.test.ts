import { toStream } from "@raviqqe/loscore/async";
import { expect, it } from "vitest";
import { CachedSummaryGenerationService } from "./cached-summary-generation-service.js";
import { SummaryCache } from "./summary-cache.js";
import { streamCache, summaryGenerationService } from "./test.js";

const fakeWordDefinition = { etymologies: [] };

it("searches a word", async () => {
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
