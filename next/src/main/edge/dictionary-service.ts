import { serverApiClient } from "./server-api-client.js";
import { ProxyDictionaryService } from "@dictionary/application/infrastructure";
import { type DictionaryService } from "@dictionary/application/infrastructure";

export const dictionaryService: DictionaryService = new ProxyDictionaryService(
  serverApiClient,
);
