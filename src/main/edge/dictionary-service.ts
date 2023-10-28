import { DictionaryService } from "@/infrastructure.js";
import configuration from "@/configuration.json";
import { CachedDictionaryService } from "@/infrastructure/cached-dictionary-service.js";
import { FallbackDictionaryService } from "@/infrastructure/fallback-dictionary-service.js";
import { CachedJsonHttpClient } from "@/infrastructure/http/cached-json-http-client.js";
import { WiktionaryDictionaryService } from "@/infrastructure/wiktionary-dictionary-service.js";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher.js";
import { jsonHttpClient } from "./json-http-client.js";
import { FirebaseStorageCache } from "@/infrastructure/firebase/firebase-storage-cache.js";
import { firebaseApp } from "../client/firebase-app.js";
import { FreeDictionaryApiDictionaryService } from "@/infrastructure/free-dictionary-api-dictionary-service.js";
import { errorReporter } from "./error-reporter.js";
import { PostgresCache } from "@/infrastructure/postgres-cache.js";
import { kysely } from "./kysely.js";

export const dictionaryService: DictionaryService =
  new FallbackDictionaryService(
    new CachedDictionaryService(
      new WiktionaryDictionaryService(
        new WiktionaryPageFetcher(
          new CachedJsonHttpClient(
            jsonHttpClient,
            new FirebaseStorageCache(
              firebaseApp,
              `wiktionary/v${configuration.wiktionary.definition.version}`,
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
    errorReporter,
    configuration.wiktionary.deletedWords,
  );
