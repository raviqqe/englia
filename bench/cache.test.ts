import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import { VercelKvCache } from "@/infrastructure/redis/vercel-kv-cache.js";
import { beforeEach, describe, bench, expect } from "vitest";
import * as environment from "@/environment.js";
import { AwsS3StreamCache } from "@/infrastructure/aws/aws-s3-stream-cache.js";
import { AwsS3Bucket } from "@/infrastructure/aws/aws-s3-bucket.js";
import { PostgresCache } from "@/infrastructure/postgres-cache.js";
import { kysely } from "@/main/home-edge/kysely.js";

const benchOptions = { warmupIterations: 2 };

const caches = {
  "Cloudflare KV": new CloudflareKvCache(
    environment.cloudflare.accountId,
    environment.cloudflare.apiToken,
    environment.cloudflare.kv.namespaceId,
    ["bench"],
  ),
  "Cloudflare R2": new AwsS3StreamCache(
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
};

beforeEach(async () => {
  for (const cache of Object.values(caches)) {
    await cache.delete("foo");
  }
});

describe(`Get an empty value`, async () => {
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
