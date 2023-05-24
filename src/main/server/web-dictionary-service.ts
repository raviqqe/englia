import { serverApiClient } from "./server-api-client";
import { type DictionaryService } from "@/infrastructure";
import { WebDictionaryService } from "@/infrastructure/web-dictionary-service";

export const dictionaryService: DictionaryService = new WebDictionaryService(
  serverApiClient
);
