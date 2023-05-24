import { SimpleWordDefinitionFinder } from "@/application/simple-word-definition-finder";
import { WordVariantLister } from "@/application/word-variant-lister";
import { type TextHttpClient, type DictionaryService } from "@/infrastructure";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher";
import { KyTextHttpClient } from "@/infrastructure/http/ky-text-http-client";
import { ServerApiClient } from "@/infrastructure/server-api-client";
import { WebDictionaryService } from "@/infrastructure/web-dictionary-service";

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
