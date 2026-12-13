import {
  AwsS3Bucket,
  BucketCache,
  CloudflareKvCache,
} from "@dictionary/application/infrastructure";
import { it } from "vitest";
import * as environment from "~/environment/node.js";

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
  "Cloudflare R2": new BucketCache(
    new AwsS3Bucket({
      ...environment.cloudflare.r2,
      namespace: ["bench"],
    }),
  ),
};

it("gets a value", async ({ bench }) => {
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

it("sets a key", async ({ bench }) => {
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

it("deletes a key", async ({ bench }) => {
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
