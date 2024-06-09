import { jsonHttpClient } from "../edge/json-http-client.js";
import configuration from "@/configuration.json";
import * as environment from "@/environment.js";
import { AwsS3Bucket } from "@/infrastructure/aws/aws-s3-bucket.js";
import { AwsS3Cache } from "@/infrastructure/aws/aws-s3-cache.js";
import { CachedDictionaryService } from "@/infrastructure/cached-dictionary-service.js";
import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import { CachedJsonHttpClient } from "@/infrastructure/http/cached-json-http-client.js";
import { WiktionaryDictionaryService } from "@/infrastructure/wiktionary-dictionary-service.js";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher.js";
import { type DictionaryService } from "@/infrastructure.js";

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
