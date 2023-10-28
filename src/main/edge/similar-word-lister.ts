import { wordSuggestionService } from "./word-suggestion-service.js";
import { SimilarWordLister } from "@/application/similar-word-lister.js";
import configuration from "@/configuration.json";
import { VercelKvCache } from "@/infrastructure/redis/vercel-kv-cache.js";

export const similarWordLister = new SimilarWordLister(
  wordSuggestionService,
  new VercelKvCache("similar_words", configuration.cache.age),
  configuration.similarWords.limit,
);
