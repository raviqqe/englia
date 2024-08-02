import { SimilarWordLister } from "@dictionary/application/application";
import configuration from "@dictionary/application/configuration";
import { CloudflareBindingKvCache } from "@dictionary/application/infrastructure/edge";
import { wordSuggestionService } from "./word-suggestion-service.js";

export const similarWordLister = new SimilarWordLister(
  wordSuggestionService,
  new CloudflareBindingKvCache(["similar-words", "v1"]),
  configuration.similarWords.limit,
);
