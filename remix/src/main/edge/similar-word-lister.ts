import { SimilarWordLister } from "@dictionary/application/application";
import * as configuration from "@dictionary/application/configuration";
import { CloudflareKvCache } from "@dictionary/application/infrastructure";
import { wordSuggestionService } from "./word-suggestion-service.js";
import * as environment from "~/environment.js";

export const similarWordLister = new SimilarWordLister(
  wordSuggestionService,
  new CloudflareKvCache(
    environment.cloudflare.accountId,
    environment.cloudflare.apiToken,
    environment.cloudflare.kv.namespaceId,
    ["similar-words", "v1"],
  ),
  configuration.similarWords.limit,
);
