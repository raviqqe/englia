import {
  ProxyDictionaryService,
  type DictionaryService,
} from "@dictionary/application/infrastructure";
import { serverApiClient } from "./server-api-client.js";

export const dictionaryService: DictionaryService = new ProxyDictionaryService(
  serverApiClient,
);
