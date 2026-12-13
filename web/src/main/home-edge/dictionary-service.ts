import configuration from "@dictionary/application/configuration";
import {
  BucketCache,
  CachedDictionaryService,
  type DictionaryService,
  WiktionaryDictionaryService,
} from "@dictionary/application/infrastructure";
import {
  CloudflareBindingKvCache,
  CloudflareR2Bucket,
} from "@dictionary/application/infrastructure/edge";
import { CachedJsonHttpClient } from "@dictionary/http";
import { WiktionaryPageFetcher } from "@dictionary/wiktionary/infrastructure";
import { jsonHttpClient } from "../edge/json-http-client.js";

export const dictionaryService: DictionaryService = new CachedDictionaryService(
  new WiktionaryDictionaryService(
    new WiktionaryPageFetcher(
      new CachedJsonHttpClient(
        jsonHttpClient,
        new BucketCache(
          new CloudflareR2Bucket([
            "wiktionary",
            `v${configuration.wiktionary.definition.version}`,
          ]),
        ),
      ),
    ),
  ),
  new CloudflareBindingKvCache([
    "word-definitions",
    `v${configuration.wordDefinition.version}`,
  ]),
  [".mw-parser-output"],
);
