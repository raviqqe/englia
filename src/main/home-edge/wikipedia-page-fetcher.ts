import { jsonHttpClient } from "../edge/json-http-client.js";
import { kysely } from "./kysely.js";
import configuration from "@/configuration.json";
import { CachedJsonHttpClient } from "@/infrastructure/http/cached-json-http-client.js";
import { PostgresCache } from "@/infrastructure/postgres-cache.js";
import { VercelBlobCache } from "@/infrastructure/vercel/vercel-blob-cache.js";
import { VercelBlob } from "@/infrastructure/vercel/vercel-blob.js";
import { WikipediaPageFetcher } from "@/infrastructure/wikipedia-page-fetcher.js";

export const wikipediaPageFetcher = new WikipediaPageFetcher(
  new CachedJsonHttpClient(
    jsonHttpClient,
    new VercelBlobCache(new VercelBlob("wikipedia")),
  ),
  new PostgresCache(
    kysely,
    "wikipedia_pages",
    configuration.wikipedia.page.version,
  ),
);
