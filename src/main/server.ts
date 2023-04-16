import index from "@/../data/index.json";
import words from "@/../data/words.json";
import { SimilarWordFinder } from "@/application/similar-word-finder";
import { SimpleWordDefinitionSearcher } from "@/application/simple-word-definition-searcher";
import { WordSampler } from "@/application/word-sampler";
import { WordSuggester } from "@/application/word-suggester";
import { WordVariantLister } from "@/application/word-variant-lister";
import { WordsOfTheDayFinder } from "@/application/words-of-the-day-finder";
import configuration from "@/configuration.json";
import { type WordDefinition } from "@/domain";
import {
  CachedJsonHttpClient,
  GotJsonHttpClient,
  type JsonHttpClient,
  type WordSearcher,
  type ErrorReporter,
  GotTextHttpClient,
  type TextHttpClient,
} from "@/infrastructure";
import { CachedWordSearcher } from "@/infrastructure/cached-word-searcher";
import { type ExampleGenerationService } from "@/infrastructure/example-generation-service";
import { FallbackWordSearcher } from "@/infrastructure/fallback-word-searcher";
import { FirebaseAdminInitializer } from "@/infrastructure/firebase/firebase-admin-initializer";
import { FirebaseStorageCache } from "@/infrastructure/firebase/firebase-storage-cache";
import { FirestoreCache } from "@/infrastructure/firebase/firestore-cache";
import { FirestoreJsonCache } from "@/infrastructure/firebase/firestore-json-cache";
import { FirestoreSubscriptionRepository } from "@/infrastructure/firebase/firestore-subscription-repository";
import { FirestoreUserRepository } from "@/infrastructure/firebase/firestore-user-repository";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher";
import { FuseWordSuggester } from "@/infrastructure/fuse-word-suggester";
import { GooglePlayPurchaseManager } from "@/infrastructure/google-play-purchase-manager";
import { GoogleServiceAccountInitializer } from "@/infrastructure/google-service-account-initializer";
import { HttpRequestAuthorizer } from "@/infrastructure/http-request-authorizer";
import { OpenAiExampleGenerationService } from "@/infrastructure/open-ai-example-generation-service";
import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter";
import { type SubscriptionRepository } from "@/infrastructure/subscription-repository";
import { type UserRepository } from "@/infrastructure/user-repository";
import { WikipediaPageFetcher } from "@/infrastructure/wikipedia-page-fetcher";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher";
import { WiktionaryWordSearcher } from "@/infrastructure/wiktionary-word-searcher";
import { WiktionaryWordsOfTheDayService } from "@/infrastructure/wiktionary-words-of-the-day-service";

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

export const exampleGenerationService: ExampleGenerationService =
  new OpenAiExampleGenerationService(process.env.OPENAI_API_KEY ?? "");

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
  errorReporter
);

export const wordSuggester = new WordSuggester(
  infrastructureWordSuggester,
  configuration.wordSuggestion.limit
);

export const wordSampler = new WordSampler();

export const simpleWordDefinitionSearcher = new SimpleWordDefinitionSearcher(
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
