import { wordSuggestionService } from "./word-suggestion-service.js";
import { SimilarWordLister } from "@dictionary/application/application";
import configuration from "@/configuration.json";
import * as environment from "@/environment.js";
import { CloudflareKvCache } from "@dictionary/application/infrastructure";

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
