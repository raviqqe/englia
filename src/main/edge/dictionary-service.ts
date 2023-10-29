import { jsonHttpClient } from "./json-http-client.js";
import { kysely } from "./kysely.js";
import configuration from "@/configuration.json";
import { CachedDictionaryService } from "@/infrastructure/cached-dictionary-service.js";
import { FallbackDictionaryService } from "@/infrastructure/fallback-dictionary-service.js";
import { FreeDictionaryApiDictionaryService } from "@/infrastructure/free-dictionary-api-dictionary-service.js";
import { CachedJsonHttpClient } from "@/infrastructure/http/cached-json-http-client.js";
import { PostgresCache } from "@/infrastructure/postgres-cache.js";
import { VercelBlobCache } from "@/infrastructure/vercel/vercel-blob-cache.js";
import { VercelBlob } from "@/infrastructure/vercel/vercel-blob.js";
import { WiktionaryDictionaryService } from "@/infrastructure/wiktionary-dictionary-service.js";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher.js";
import { type DictionaryService } from "@/infrastructure.js";

export const dictionaryService: DictionaryService =
  new FallbackDictionaryService(
    new CachedDictionaryService(
      new WiktionaryDictionaryService(
        new WiktionaryPageFetcher(
          new CachedJsonHttpClient(
            jsonHttpClient,
            new VercelBlobCache(
              new VercelBlob(
                `wiktionary/v${configuration.wiktionary.definition.version}`,
              ),
            ),
          ),
        ),
      ),
      new PostgresCache(
        kysely,
        "word_definitions",
        configuration.wordDefinitions.version,
      ),
    ),
    new FreeDictionaryApiDictionaryService(jsonHttpClient),
    // TODO Use an error reporter.
    {
      report: async () => {
        // Do nothing.
      },
    },
    configuration.wiktionary.deletedWords,
  );
