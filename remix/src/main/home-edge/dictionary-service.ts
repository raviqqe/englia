import * as configuration from "@dictionary/application/configuration";
import {
  AwsS3Bucket,
  AwsS3Cache,
  CachedDictionaryService,
  CloudflareKvCache,
  WiktionaryDictionaryService,
  type DictionaryService,
} from "@dictionary/application/infrastructure";
import { CachedJsonHttpClient } from "@dictionary/http";
import { WiktionaryPageFetcher } from "@dictionary/wiktionary/infrastructure";
import { jsonHttpClient } from "../edge/json-http-client.js";
import * as environment from "~/environment.js";

export const dictionaryService: DictionaryService = new CachedDictionaryService(
  new WiktionaryDictionaryService(
    new WiktionaryPageFetcher(
      new CachedJsonHttpClient(
        jsonHttpClient,
        new AwsS3Cache(
          new AwsS3Bucket({
            ...environment.cloudflare.r2,
            namespace: [
              "wiktionary",
              `v${configuration.wiktionary.definition.version}`,
            ],
          }),
        ),
      ),
    ),
  ),
  new CloudflareKvCache(
    environment.cloudflare.accountId,
    environment.cloudflare.apiToken,
    environment.cloudflare.kv.namespaceId,
    ["word-definitions", `v${configuration.wordDefinition.version}`],
  ),
);
