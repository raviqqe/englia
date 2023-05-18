import { Configuration as OpenAiConfiguration, OpenAIApi } from "openai";
import index from "@/../data/index.json.js";
import words from "@/../data/words.json.js";
import { SimilarWordFinder } from "@/application/similar-word-finder.js";
import { SimpleWordDefinitionFinder } from "@/application/simple-word-definition-finder.js";
import { WordSuggester } from "@/application/word-suggester.js";
import { WordVariantLister } from "@/application/word-variant-lister.js";
import { WordsOfTheDayFinder } from "@/application/words-of-the-day-finder.js";
import configuration from "@/configuration.json.js";
import { type WordDefinition } from "@/domain.js";
import {
  CachedJsonHttpClient,
  GotJsonHttpClient,
  type JsonHttpClient,
  type WordSearcher,
  type ErrorReporter,
  GotTextHttpClient,
  type TextHttpClient,
  type ThesaurusService,
} from "@/infrastructure.js";
import { CachedExampleGenerationService } from "@/infrastructure/cached-example-generation-service.js";
import { CachedThesaurusService } from "@/infrastructure/cached-thesaurus-service.js";
import { CachedWordSearcher } from "@/infrastructure/cached-word-searcher.js";
import { ExampleCache } from "@/infrastructure/example-cache.js";
import { type ExampleGenerationService } from "@/infrastructure/example-generation-service.js";
import { FallbackWordSearcher } from "@/infrastructure/fallback-word-searcher.js";
import { FirebaseAdminInitializer } from "@/infrastructure/firebase/firebase-admin-initializer.js";
import { FirebaseStorageCache } from "@/infrastructure/firebase/firebase-storage-cache.js";
import { FirebaseStorageStreamCache } from "@/infrastructure/firebase/firebase-storage-stream-cache.js";
import { FirestoreCache } from "@/infrastructure/firebase/firestore-cache.js";
import { FirestoreJsonCache } from "@/infrastructure/firebase/firestore-json-cache.js";
import { FirestoreSubscriptionRepository } from "@/infrastructure/firebase/firestore-subscription-repository.js";
import { FirestoreUserRepository } from "@/infrastructure/firebase/firestore-user-repository.js";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher.js";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher.js";
import { FuseWordSuggester } from "@/infrastructure/fuse-word-suggester.js";
import { GooglePlayPurchaseManager } from "@/infrastructure/google-play-purchase-manager.js";
import { GoogleServiceAccountInitializer } from "@/infrastructure/google-service-account-initializer.js";
import { HttpRequestAuthorizer } from "@/infrastructure/http-request-authorizer.js";
import {
  OpenAiChatCompleter,
  OpenAiExampleGenerationService,
  OpenAiThesaurusService,
} from "@/infrastructure/open-ai.js";
import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter.js";
import { type SubscriptionRepository } from "@/infrastructure/subscription-repository.js";
import { SynonymCache } from "@/infrastructure/synonym-cache.js";
import { type UserRepository } from "@/infrastructure/user-repository.js";
import { WikipediaPageFetcher } from "@/infrastructure/wikipedia-page-fetcher.js";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher.js";
import { WiktionaryWordSearcher } from "@/infrastructure/wiktionary-word-searcher.js";
import { WiktionaryWordsOfTheDayService } from "@/infrastructure/wiktionary-words-of-the-day-service.js";

const googlePlayDeveloperApiKeyName =
  "GOOGLE_PLAY_DEVELOPER_API_SERVICE_ACCOUNT";
const firebaseKeyName = "FIREBASE_SERVICE_ACCOUNT";

const serviceAccountInitializer = new GoogleServiceAccountInitializer();

const googlePlayDeveloperApiKeyPath =
  await serviceAccountInitializer.initialize(googlePlayDeveloperApiKeyName);
const firebaseKeyPath = await serviceAccountInitializer.initialize(
  firebaseKeyName
);

const errorReporter: ErrorReporter = new SentryErrorReporter();

const firebaseApp = new FirebaseAdminInitializer(
  configuration.firebase.storageBucket,
  firebaseKeyPath
).initialize();

// Infrastructure

export const httpRequestAuthorizer = new HttpRequestAuthorizer(firebaseApp);

const jsonHttpClient: JsonHttpClient = new GotJsonHttpClient();
const textHttpClient: TextHttpClient = new GotTextHttpClient();

export const subscriptionRepository: SubscriptionRepository =
  new FirestoreSubscriptionRepository(firebaseApp);

export const userRepository: UserRepository = new FirestoreUserRepository(
  firebaseApp
);

export const googlePlayPurchaseManager = await GooglePlayPurchaseManager.build(
  errorReporter,
  configuration.googlePlay.packageName,
  configuration.googlePlay.subscriptionId,
  googlePlayDeveloperApiKeyPath
);

export const wikipediaPageFetcher = new WikipediaPageFetcher(
  jsonHttpClient,
  new FirestoreJsonCache(new FirestoreCache(firebaseApp, "wikipedia", 2))
);

export const frequentWordFetcher = new FrequentWordFetcher(textHttpClient);

const infrastructureWordSuggester = new FuseWordSuggester(words, index);

const openAiChatCompleter = new OpenAiChatCompleter(
  new OpenAIApi(
    new OpenAiConfiguration({ apiKey: process.env.OPENAI_API_KEY ?? "" })
  )
);

export const thesaurusService: ThesaurusService = new CachedThesaurusService(
  new OpenAiThesaurusService(openAiChatCompleter),
  new SynonymCache(new FirebaseStorageStreamCache(firebaseApp, "synonyms"))
);

export const exampleGenerationService: ExampleGenerationService =
  new CachedExampleGenerationService(
    new OpenAiExampleGenerationService(openAiChatCompleter),
    new ExampleCache(new FirebaseStorageStreamCache(firebaseApp, "examples"))
  );

// Application

export const wordSearcher: WordSearcher = new FallbackWordSearcher(
  new CachedWordSearcher(
    new WiktionaryWordSearcher(
      new WiktionaryPageFetcher(
        new CachedJsonHttpClient(
          jsonHttpClient,
          new FirebaseStorageCache(firebaseApp, "wiktionary")
        )
      )
    ),
    new FirestoreCache<WordDefinition>(
      firebaseApp,
      "words",
      configuration.wordDefinitions.version
    )
  ),
  new FreeDictionaryWordSearcher(jsonHttpClient),
  errorReporter,
  configuration.wiktionary.deletedWords
);

export const wordSuggester = new WordSuggester(
  infrastructureWordSuggester,
  configuration.wordSuggestion.limit
);

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  wordSearcher
);

export const wordsOfTheDayFinder = new WordsOfTheDayFinder(
  new WiktionaryWordsOfTheDayService(),
  new FirestoreJsonCache<string[]>(
    new FirestoreCache(firebaseApp, "wordsOfTheDay", 1)
  ),
  errorReporter
);

export const similarWordFinder = new SimilarWordFinder(
  infrastructureWordSuggester,
  new FirestoreJsonCache<string[]>(
    new FirestoreCache(
      firebaseApp,
      "similarWords",
      configuration.similarWords.version
    )
  ),
  configuration.similarWords.limit
);

export const wordVariantLister = new WordVariantLister(wordSearcher);
