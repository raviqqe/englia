import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import { VercelKvCache } from "@/infrastructure/redis/vercel-kv-cache.js";
import { beforeEach, describe, bench, expect } from "vitest";
import * as environment from "@/environment.js";
import { AwsS3StreamCache } from "@/infrastructure/aws/aws-s3-stream-cache.js";
import { AwsS3Bucket } from "@/infrastructure/aws/aws-s3-bucket.js";

const caches = {
  cloudflareR2: new AwsS3StreamCache(
    new AwsS3Bucket({
      ...environment.cloudflare.r2,
      namespace: ["antonyms", "v1"],
    }),
  ),
  cloudflareKv: new CloudflareKvCache(
    environment.cloudflare.accountId,
    environment.cloudflare.apiToken,
    environment.cloudflare.kv.namespaceId,
    ["word-definitions", "v1"],
  ),
  vercelKv: new VercelKvCache(["bench", "v1"]),
};

beforeEach(() => {
  for (const [name, cache] of Object.entries(caches)) {
    bench(`gets an empty value from ${name}`, async () => {
      expect(await cache.get("key")).toBe(undefined);
    });
  }
});

for (const [name, cache] of Object.entries(caches)) {
  describe(`${name} cache`, async () => {
    bench("gets an empty value", async () => {
      expect(await cache.get("foo")).toBe(undefined);
    });
  });
}
