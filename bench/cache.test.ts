import { beforeEach, describe, bench, expect } from "vitest";
import * as environment from "@/environment.js";
import { AwsS3Bucket } from "@/infrastructure/aws/aws-s3-bucket.js";
import { AwsS3Cache } from "@/infrastructure/aws/aws-s3-cache.js";
import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import { PostgresCache } from "@/infrastructure/postgres-cache.js";
import { VercelKvCache } from "@/infrastructure/redis/vercel-kv-cache.js";
import { kysely } from "@/main/home-edge/kysely.js";

const benchOptions = { warmupIterations: 2 };

const caches = {
  /* eslint-disable @typescript-eslint/naming-convention */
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
  // TODO Enable this.
  // Vercel Blob doesn't allow concurrent requests somehow.
  // "Vercel Blob": new VercelBlobCache(new VercelBlob(["bench"])),
  "Vercel KV": new VercelKvCache(["bench"]),
  "Vercel Postgres": new PostgresCache(kysely, "benchmark", 1),
  /* eslint-enable @typescript-eslint/naming-convention */
};

describe("Get an empty value", async () => {
  beforeEach(async () => {
    for (const cache of Object.values(caches)) {
      await cache.delete("foo");
    }
  });

  for (const [name, cache] of Object.entries(caches)) {
    bench(
      name,
      async () => {
        expect(await cache.get("foo")).toBe(undefined);
      },
      benchOptions,
    );
  }
});

describe("Delete a key", async () => {
  beforeEach(async () => {
    for (const cache of Object.values(caches)) {
      await cache.set("foo", null);
    }
  });

  for (const [name, cache] of Object.entries(caches)) {
    bench(
      name,
      async () => {
        expect(await cache.get("foo")).toBe(undefined);
      },
      benchOptions,
    );
  }
});
