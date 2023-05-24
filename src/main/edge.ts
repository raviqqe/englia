import { SimpleWordDefinitionFinder } from "@/application/simple-word-definition-finder";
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
