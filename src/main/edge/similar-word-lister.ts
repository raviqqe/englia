import { wordSuggestionService } from "./word-suggestion-service.js";
import { SimilarWordLister } from "@/application/similar-word-lister.js";
import configuration from "@/configuration.json";
import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import * as environment from "@/environment.js";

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
