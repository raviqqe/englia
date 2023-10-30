import { ProxyDictionaryService } from "@/infrastructure/proxy-dictionary-service.js";
import { serverApiClient } from "./server-api-client.js";
import { DictionaryService } from "@/infrastructure.js";

export const dictionaryService: DictionaryService = new ProxyDictionaryService(
  serverApiClient,
);
