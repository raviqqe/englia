import { SimpleWordDefinitionFinder } from "@/application/simple-word-definition-finder.js";
import { WordVariantLister } from "@/application/word-variant-lister.js";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher.js";
import { KyTextHttpClient } from "@/infrastructure/http/ky-text-http-client.js";
import { ServerApiClient } from "@/infrastructure/server-api-client.js";
import { WebDictionaryService } from "@/infrastructure/web-dictionary-service.js";
import {
  type TextHttpClient,
  type DictionaryService,
} from "@/infrastructure.js";

// Infrastructure

export const textHttpClient: TextHttpClient = new KyTextHttpClient();

export const serverApiClient = new ServerApiClient();

export const dictionaryService: DictionaryService = new WebDictionaryService(
  serverApiClient
);

// Application

export const frequentWordFetcher = new FrequentWordFetcher(textHttpClient);

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  dictionaryService
);

export const wordVariantLister = new WordVariantLister(dictionaryService);
