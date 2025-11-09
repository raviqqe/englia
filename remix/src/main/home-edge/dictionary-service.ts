import configuration from "@dictionary/application/configuration";
import {
  AwsS3Bucket,
  AwsS3Cache,
  CachedDictionaryService,
  type DictionaryService,
  WiktionaryDictionaryService,
} from "@dictionary/application/infrastructure";
import { CloudflareBindingKvCache } from "@dictionary/application/infrastructure/edge";
import { CachedJsonHttpClient } from "@dictionary/http";
import { WiktionaryPageFetcher } from "@dictionary/wiktionary/infrastructure";
import * as environment from "~/environment/edge.js";
import { jsonHttpClient } from "../edge/json-http-client.js";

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
  new CloudflareBindingKvCache([
    "word-definitions",
    `v${configuration.wordDefinition.version}`,
  ]),
  [".mw-parser-output"],
);
