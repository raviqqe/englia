import { jsonHttpClient } from "../edge/json-http-client.js";
import * as environment from "@/environment.js";
import { AwsS3Bucket } from "@/infrastructure/aws/aws-s3-bucket.js";
import { AwsS3Cache } from "@/infrastructure/aws/aws-s3-cache.js";
import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import { CachedJsonHttpClient } from "@/infrastructure/http/cached-json-http-client.js";
import { WikipediaPageFetcher } from "@/infrastructure/wikipedia-page-fetcher.js";

export const wikipediaPageFetcher = new WikipediaPageFetcher(
  new CachedJsonHttpClient(
    jsonHttpClient,
    new AwsS3Cache(
      new AwsS3Bucket({
        ...environment.cloudflare.r2,
        namespace: ["wikipedia", "v1"],
      }),
    ),
  ),
  new CloudflareKvCache(
    environment.cloudflare.accountId,
    environment.cloudflare.apiToken,
    environment.cloudflare.kv.namespaceId,
    ["wikipedia-pages", "v1"],
  ),
);
