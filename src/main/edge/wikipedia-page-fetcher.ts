import { CachedJsonHttpClient } from "@/infrastructure.js";
import { WikipediaPageFetcher } from "@/infrastructure/wikipedia-page-fetcher.js";
import { jsonHttpClient } from "./json-http-client.js";
import { VercelBlobCache } from "@/infrastructure/vercel/vercel-blob-cache.js";
import { VercelBlob } from "@/infrastructure/vercel/vercel-blob.js";
import { PostgresCache } from "@/infrastructure/postgres-cache.js";
import configuration from "@/configuration.json";
import { kysely } from "./kysely.js";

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
