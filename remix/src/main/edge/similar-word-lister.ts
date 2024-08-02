import { SimilarWordLister } from "@dictionary/application/application";
import configuration from "@dictionary/application/configuration";
import { wordSuggestionService } from "./word-suggestion-service.js";
import { CloudflareKvBindingCache } from "@dictionary/application/infrastructure/edge";

export const similarWordLister = new SimilarWordLister(
  wordSuggestionService,
  new CloudflareKvBindingCache(["similar-words", "v1"]),
  configuration.similarWords.limit,
);
