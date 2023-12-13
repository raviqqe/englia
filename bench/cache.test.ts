import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import { VercelKvCache } from "@/infrastructure/redis/vercel-kv-cache.js";
import { beforeEach, describe, bench, expect } from "vitest";
import * as environment from "@/environment.js";
import { AwsS3StreamCache } from "@/infrastructure/aws/aws-s3-stream-cache.js";
import { AwsS3Bucket } from "@/infrastructure/aws/aws-s3-bucket.js";
import { VercelBlobCache } from "@/infrastructure/vercel/vercel-blob-cache.js";
import { VercelBlob } from "@/infrastructure/vercel/vercel-blob.js";

const caches = {
  cloudflareKv: new CloudflareKvCache(
    environment.cloudflare.accountId,
    environment.cloudflare.apiToken,
    environment.cloudflare.kv.namespaceId,
    ["bench"],
  ),
  cloudflareR2: new AwsS3StreamCache(
    new AwsS3Bucket({
      ...environment.cloudflare.r2,
      namespace: ["bench"],
    }),
  ),
  vercelBlob: new VercelBlobCache(new VercelBlob(["bench"])),
  vercelKv: new VercelKvCache(["bench"]),
  // TODO
  // vercelPostgres: new PostgresCache(["bench"]),
};

beforeEach(async () => {
  for (const cache of Object.values(caches)) {
    await cache.delete("foo");
  }
});

describe(`Get an empty value`, async () => {
  for (const [name, cache] of Object.entries(caches)) {
    bench(name, async () => {
      expect(await cache.get("foo")).toBe(undefined);
    });
  }
});
