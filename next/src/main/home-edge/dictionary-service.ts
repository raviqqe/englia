import { jsonHttpClient } from "../edge/json-http-client.js";
import configuration from "@/configuration.json";
import * as environment from "@/environment.js";
import { AwsS3Bucket } from "@dictionary/application/infrastructure";
import { AwsS3Cache } from "@dictionary/application/infrastructure";
import { CachedDictionaryService } from "@dictionary/application/infrastructure";
import { CloudflareKvCache } from "@dictionary/application/infrastructure";
import { CachedJsonHttpClient } from "@dictionary/application/infrastructure";
import { WiktionaryDictionaryService } from "@dictionary/application/infrastructure";
import { WiktionaryPageFetcher } from "@dictionary/application/infrastructure";
import { type DictionaryService } from "@dictionary/application/infrastructure";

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
