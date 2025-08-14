import {
  AwsS3Bucket,
  AwsS3Cache,
  WikipediaPageFetcher,
} from "@dictionary/application/infrastructure";
import { CloudflareBindingKvCache } from "@dictionary/application/infrastructure/edge";
import { CachedJsonHttpClient } from "@dictionary/http";
import * as environment from "~/environment/edge.js";
import { jsonHttpClient } from "../edge/json-http-client.js";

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
  new CloudflareBindingKvCache(["wikipedia-pages", "v1"]),
);
