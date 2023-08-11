import { Server } from "onerpc";
import { etag } from "onerpc/middleware";
import { OpenAI } from "openai";
import index from "@/../data/index.json";
import words from "@/../data/words.json";
import { CanonicalFormFinder } from "@/application/canonical-form-finder.js";
import { ExampleLister } from "@/application/example-lister.js";
import { PartOfSpeechLister } from "@/application/part-of-speech-lister.js";
import { SimilarWordLister } from "@/application/similar-word-lister.js";
import { SimpleWordDefinitionFinder } from "@/application/simple-word-definition-finder.js";
import { SynonymLister } from "@/application/synonym-lister.js";
import { WordDefinitionFinder } from "@/application/word-definition-finder.js";
import { WordDescriptionLister } from "@/application/word-description-lister.js";
import { WordExistenceChecker } from "@/application/word-existence-checker.js";
import { WordSuggester } from "@/application/word-suggester.js";
import { WordVariantLister } from "@/application/word-variant-lister.js";
import configuration from "@/configuration.json";
import { CachedDictionaryService } from "@/infrastructure/cached-dictionary-service.js";
import { CachedExampleGenerationService } from "@/infrastructure/cached-example-generation-service.js";
import { CachedThesaurusService } from "@/infrastructure/cached-thesaurus-service.js";
import { ExampleCache } from "@/infrastructure/example-cache.js";
import { FallbackDictionaryService } from "@/infrastructure/fallback-dictionary-service.js";
import { FreeDictionaryApiDictionaryService } from "@/infrastructure/free-dictionary-api-dictionary-service.js";
import { FuseWordSuggestionService } from "@/infrastructure/fuse-word-suggestion-service.js";
import { KyTextHttpClient } from "@/infrastructure/http/ky-text-http-client.js";
import {
  OpenAiChatCompleter,
  OpenAiExampleGenerationService,
  OpenAiThesaurusService,
} from "@/infrastructure/open-ai.js";
import { VercelKvCache } from "@/infrastructure/redis/vercel-kv-cache.js";
import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter.js";
import { ServerApiClient } from "@/infrastructure/server-api-client.js";
import { SynonymCache } from "@/infrastructure/synonym-cache.js";
import { VercelBlobCache } from "@/infrastructure/vercel/vercel-blob-cache.js";
import { VercelBlobStreamCache } from "@/infrastructure/vercel/vercel-blob-stream-cache.js";
import { VercelBlob } from "@/infrastructure/vercel/vercel-blob.js";
import { WiktionaryDictionaryService } from "@/infrastructure/wiktionary-dictionary-service.js";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher.js";
import {
  type TextHttpClient,
  type DictionaryService,
  type WordSuggestionService,
  type ExampleGenerationService,
  type ThesaurusService,
  CachedJsonHttpClient,
  KyJsonHttpClient,
  type JsonHttpClient,
  type ErrorReporter,
} from "@/infrastructure.js";

// Infrastructure

const errorReporter: ErrorReporter = new SentryErrorReporter();

const jsonHttpClient: JsonHttpClient = new KyJsonHttpClient();

export const textHttpClient: TextHttpClient = new KyTextHttpClient();

export const serverApiClient = new ServerApiClient();

const wordSuggestionService: WordSuggestionService =
  new FuseWordSuggestionService(words, index);

export const rpcServer = new Server({ middlewares: [etag()] });

const openAiChatCompleter = new OpenAiChatCompleter(
  new OpenAI({ apiKey: process.env.OPENAI_API_KEY ?? "" }),
  configuration.ai.temperature,
);

const dictionaryService: DictionaryService = new FallbackDictionaryService(
  new CachedDictionaryService(
    new WiktionaryDictionaryService(
      new WiktionaryPageFetcher(
        new CachedJsonHttpClient(
          jsonHttpClient,
          new VercelBlobCache(new VercelBlob("wiktionary")),
        ),
      ),
    ),
    new VercelBlobCache(new VercelBlob("definitions")),
  ),
  new FreeDictionaryApiDictionaryService(jsonHttpClient),
  errorReporter,
  configuration.wiktionary.deletedWords,
);

const exampleGenerationService: ExampleGenerationService =
  new CachedExampleGenerationService(
    new OpenAiExampleGenerationService(
      openAiChatCompleter,
      configuration.ai.example.temperature,
    ),
    new ExampleCache(new VercelBlobStreamCache(new VercelBlob("examples"))),
  );

const thesaurusService: ThesaurusService = new CachedThesaurusService(
  new OpenAiThesaurusService(openAiChatCompleter, configuration.synonym.limit),
  new SynonymCache(new VercelBlobStreamCache(new VercelBlob("synonyms"))),
);

// Application

export const wordDefinitionFinder = new WordDefinitionFinder(dictionaryService);

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  dictionaryService,
);

export const partOfSpeechLister = new PartOfSpeechLister(dictionaryService);

export const wordDescriptionLister = new WordDescriptionLister(
  dictionaryService,
);

export const wordVariantLister = new WordVariantLister(dictionaryService);

export const wordSuggester = new WordSuggester(
  wordSuggestionService,
  configuration.wordSuggestion.limit,
);

export const similarWordLister = new SimilarWordLister(
  wordSuggestionService,
  new VercelKvCache("similar_words", configuration.cache.age),
  configuration.similarWords.limit,
);

export const wordExistenceChecker = new WordExistenceChecker(dictionaryService);

export const canonicalFormFinder = new CanonicalFormFinder(dictionaryService);

export const exampleLister = new ExampleLister(
  exampleGenerationService,
  wordVariantLister,
  canonicalFormFinder,
);

export const synonymLister = new SynonymLister(
  thesaurusService,
  wordExistenceChecker,
  canonicalFormFinder,
);
