import { toArray } from "@raviqqe/hidash/promise";
import { toStream } from "@raviqqe/hidash/stream";
import { it, expect } from "vitest";
import { CachedExampleGenerationService } from "./cached-example-generation-service.js";
import { ExampleCache } from "./example-cache.js";
import { exampleGenerationService, streamCache } from "./test.js";

it("generates valid examples", async () => {
  const example = "foo";

  streamCache.getOrSet.mockImplementation(async () =>
    toStream(
      (async function* () {
        yield new TextEncoder().encode(example);
      })(),
    ),
  );
  const service = new CachedExampleGenerationService(
    exampleGenerationService,
    new ExampleCache(streamCache),
  );

  expect(await toArray(service.generate("foo", [], {}))).toEqual([example]);

  expect(streamCache.delete).not.toHaveBeenCalled();
});

it("deletes cache", async () => {
  const example = "bar";

  streamCache.getOrSet.mockImplementation(async () =>
    toStream(
      (async function* () {
        yield new TextEncoder().encode(example);
      })(),
    ),
  );
  const service = new CachedExampleGenerationService(
    exampleGenerationService,
    new ExampleCache(streamCache),
  );

  expect(await toArray(service.generate("foo", [], {}))).toEqual([example]);

  expect(streamCache.delete).toHaveBeenNthCalledWith(1, "word=foo");
});

it("deletes cache with part of speech and description", async () => {
  const example = "bar";

  streamCache.getOrSet.mockImplementation(async () =>
    toStream(
      (async function* () {
        yield new TextEncoder().encode(example);
      })(),
    ),
  );
  const service = new CachedExampleGenerationService(
    exampleGenerationService,
    new ExampleCache(streamCache),
  );

  expect(
    await toArray(
      service.generate("foo", [], { description: "baz", partOfSpeech: "noun" }),
    ),
  ).toEqual([example]);

  expect(streamCache.delete).toHaveBeenNthCalledWith(
    1,
    "description=baz&partOfSpeech=noun&word=foo",
  );
});
