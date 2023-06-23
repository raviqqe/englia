import { Server } from "onerpc";
import { etag } from "onerpc/middleware";
import index from "@/../data/index.json";
import words from "@/../data/words.json";
import { CanonicalFormFinder } from "@/application/canonical-form-finder.js";
import { PartOfSpeechLister } from "@/application/part-of-speech-lister.js";
import { SimilarWordLister } from "@/application/similar-word-lister.js";
import { SimpleWordDefinitionFinder } from "@/application/simple-word-definition-finder.js";
import { WordDefinitionFinder } from "@/application/word-definition-finder.js";
import { WordDescriptionLister } from "@/application/word-description-lister.js";
import { WordExistenceChecker } from "@/application/word-existence-checker.js";
import { WordSuggester } from "@/application/word-suggester.js";
import { WordVariantLister } from "@/application/word-variant-lister.js";
import configuration from "@/configuration.json";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher.js";
import { FuseWordSuggestionService } from "@/infrastructure/fuse-word-suggestion-service.js";
import { KyTextHttpClient } from "@/infrastructure/http/ky-text-http-client.js";
import { VercelKvCache } from "@/infrastructure/redis/vercel-kv-cache.js";
import { ServerApiClient } from "@/infrastructure/server-api-client.js";
import { WebDictionaryService } from "@/infrastructure/web-dictionary-service.js";
import {
  type TextHttpClient,
  type DictionaryService,
  type WordSuggestionService,
} from "@/infrastructure.js";
import { CachedDictionaryService } from "@/infrastructure/cached-dictionary-service.js";

// Infrastructure

export const textHttpClient: TextHttpClient = new KyTextHttpClient();

export const serverApiClient = new ServerApiClient();

const dictionaryService: DictionaryService = new CachedDictionaryService(
  new WebDictionaryService(serverApiClient),
  new VercelKvCache("definitions", configuration.cache.age)
);

const wordSuggestionService: WordSuggestionService =
  new FuseWordSuggestionService(words, index);

export const rpcServer = new Server({ middlewares: [etag()] });

// Application

export const frequentWordFetcher = new FrequentWordFetcher(textHttpClient);

// TODO Should we use this in more places instead of `DictionaryService`?
export const wordDefinitionFinder = new WordDefinitionFinder(dictionaryService);

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  wordDefinitionFinder
);

export const partOfSpeechLister = new PartOfSpeechLister(dictionaryService);

export const wordDescriptionLister = new WordDescriptionLister(
  dictionaryService
);

export const wordVariantLister = new WordVariantLister(dictionaryService);

export const wordSuggester = new WordSuggester(
  wordSuggestionService,
  configuration.wordSuggestion.limit
);

export const similarWordLister = new SimilarWordLister(
  wordSuggestionService,
  new VercelKvCache("similar_words", configuration.cache.age),
  configuration.similarWords.limit
);

export const wordExistenceChecker = new WordExistenceChecker(dictionaryService);

export const canonicalFormFinder = new CanonicalFormFinder(dictionaryService);
