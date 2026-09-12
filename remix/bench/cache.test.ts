import {
  AwsS3Bucket,
  AwsS3Cache,
  CloudflareKvCache,
} from "@dictionary/application/infrastructure";
import { test } from "vitest";
import * as environment from "~/environment/edge.js";

const getKey = "foo";
const setKey = "bar";
const deleteKey = "baz";

const runOptions = { warmupIterations: 2 };

const caches = {
  "Cloudflare KV": new CloudflareKvCache(
    environment.cloudflare.accountId,
    environment.cloudflare.apiToken,
    environment.cloudflare.kv.namespaceId,
    ["bench"],
  ),
  "Cloudflare R2": new AwsS3Cache(
    new AwsS3Bucket({
      ...environment.cloudflare.r2,
      namespace: ["bench"],
    }),
  ),
};

test("Get a value", async ({ bench }) => {
  for (const cache of Object.values(caches)) {
    await cache.set(setKey, 42);
  }

  await bench.compare(
    ...Object.entries(caches).map(([name, cache]) =>
      bench(name, async () => {
        await cache.get(getKey);
      }),
    ),
    runOptions,
  );
});

test("Set a key", async ({ bench }) => {
  for (const cache of Object.values(caches)) {
    await cache.delete(setKey);
  }

  await bench.compare(
    ...Object.entries(caches).map(([name, cache]) =>
      bench(name, async () => {
        await cache.set(setKey, 42);
      }),
    ),
    runOptions,
  );
});

test("Delete a key", async ({ bench }) => {
  for (const cache of Object.values(caches)) {
    await cache.set(deleteKey, null);
  }

  await bench.compare(
    ...Object.entries(caches).map(([name, cache]) =>
      bench(name, async () => {
        await cache.delete(deleteKey);
      }),
    ),
    runOptions,
  );
});
