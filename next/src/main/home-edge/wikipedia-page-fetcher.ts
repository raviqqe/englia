import {
  AwsS3Bucket,
  AwsS3Cache,
  CloudflareKvCache,
  WikipediaPageFetcher,
} from "@dictionary/application/infrastructure";
import { CachedJsonHttpClient } from "@dictionary/http";
import { jsonHttpClient } from "../edge/json-http-client.js";
import * as environment from "@/environment.js";

// TODO Rename this to `WikipediaService`?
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
