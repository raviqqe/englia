import { jsonHttpClient } from "../edge/json-http-client.js";
import * as environment from "@/environment.js";
import { AwsS3Bucket } from "@dictionary/application/infrastructure";
import { AwsS3Cache } from "@dictionary/application/infrastructure";
import { CloudflareKvCache } from "@dictionary/application/infrastructure";
import { CachedJsonHttpClient } from "@dictionary/application/infrastructure";
import { WikipediaPageFetcher } from "@dictionary/application/infrastructure";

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
