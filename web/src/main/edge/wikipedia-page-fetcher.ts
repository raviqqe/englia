import {
  BucketCache,
  WikipediaPageFetcher,
} from "@dictionary/application/infrastructure";
import {
  CloudflareBindingKvCache,
  CloudflareR2Bucket,
} from "@dictionary/application/infrastructure/edge";
import { CachedJsonHttpClient } from "@dictionary/http";
import { jsonHttpClient } from "../edge/json-http-client.js";

// TODO Rename this to `WikipediaService`?
export const wikipediaPageFetcher = new WikipediaPageFetcher(
  new CachedJsonHttpClient(
    jsonHttpClient,
    new BucketCache(new CloudflareR2Bucket(["wikipedia", "v1"])),
  ),
  new CloudflareBindingKvCache(["wikipedia-pages", "v1"]),
);
