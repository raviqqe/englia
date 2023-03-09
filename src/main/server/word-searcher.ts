import { errorReporter } from "./error-reporter";
import { firebaseApp } from "./firebase-app";
import { jsonHttpClient } from "./json-http-client";
import { type IWordDefinition } from "@/domain";
import { CachedJsonHttpClient, type IWordSearcher } from "@/infrastructure";
import { CachedWordSearcher } from "@/infrastructure/cached-word-searcher";
import { FallbackWordSearcher } from "@/infrastructure/fallback-word-searcher";
import { FirebaseStorageCache } from "@/infrastructure/firebase/firebase-storage-cache";
import { FirestoreCache } from "@/infrastructure/firebase/firestore-cache";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher";
import { WiktionaryWordSearcher } from "@/infrastructure/wiktionary-word-searcher";

const wordDefinitionVersion = 6;

export const wordSearcher: IWordSearcher = new FallbackWordSearcher(
  new CachedWordSearcher(
    new WiktionaryWordSearcher(
      new WiktionaryPageFetcher(
        new CachedJsonHttpClient(
          jsonHttpClient,
          new FirebaseStorageCache(firebaseApp, "wiktionary")
        )
      )
    ),
    new FirestoreCache<IWordDefinition>(
      firebaseApp,
      "words",
      wordDefinitionVersion
    )
  ),
  new FreeDictionaryWordSearcher(jsonHttpClient),
  errorReporter
);
