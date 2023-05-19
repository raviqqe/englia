import { Configuration as OpenAiConfiguration, OpenAIApi } from "openai";
import index from "@/../data/index.json";
import words from "@/../data/words.json";
import { SimilarWordFinder } from "@/application/similar-word-finder";
import { SimpleWordDefinitionFinder } from "@/application/simple-word-definition-finder";
import { SynonymLister } from "@/application/synonym-lister";
import { WordExistenceChecker } from "@/application/word-existence-checker";
import { WordSuggester } from "@/application/word-suggester";
import { WordVariantLister } from "@/application/word-variant-lister";
import { WordsOfTheDayFinder } from "@/application/words-of-the-day-finder";
import configuration from "@/configuration.json";
import { type WordDefinition } from "@/domain";
import {
  CachedJsonHttpClient,
  GotJsonHttpClient,
  type JsonHttpClient,
  type DictionaryService,
  type ErrorReporter,
  GotTextHttpClient,
  type TextHttpClient,
  type ThesaurusService,
} from "@/infrastructure";
import { CachedDictionaryService } from "@/infrastructure/cached-dictionary-service";
import { CachedExampleGenerationService } from "@/infrastructure/cached-example-generation-service";
import { CachedThesaurusService } from "@/infrastructure/cached-thesaurus-service";
import { ExampleCache } from "@/infrastructure/example-cache";
import { type ExampleGenerationService } from "@/infrastructure/example-generation-service";
import { FallbackDictionaryService } from "@/infrastructure/fallback-dictionary-service";
import { FirebaseAdminInitializer } from "@/infrastructure/firebase/firebase-admin-initializer";
import { FirebaseStorageCache } from "@/infrastructure/firebase/firebase-storage-cache";
import { FirebaseStorageStreamCache } from "@/infrastructure/firebase/firebase-storage-stream-cache";
import { FirestoreCache } from "@/infrastructure/firebase/firestore-cache";
import { FirestoreJsonCache } from "@/infrastructure/firebase/firestore-json-cache";
import { FirestoreSubscriptionRepository } from "@/infrastructure/firebase/firestore-subscription-repository";
import { FirestoreUserRepository } from "@/infrastructure/firebase/firestore-user-repository";
import { FreeDictionaryApiDictionaryService } from "@/infrastructure/free-dictionary-api-dictionary-service";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher";
import { FuseWordSuggester } from "@/infrastructure/fuse-word-suggester";
import { GooglePlayPurchaseManager } from "@/infrastructure/google-play-purchase-manager";
import { GoogleServiceAccountInitializer } from "@/infrastructure/google-service-account-initializer";
import { HttpRequestAuthorizer } from "@/infrastructure/http-request-authorizer";
import {
  OpenAiChatCompleter,
  OpenAiExampleGenerationService,
  OpenAiThesaurusService,
} from "@/infrastructure/open-ai";
import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter";
import { type SubscriptionRepository } from "@/infrastructure/subscription-repository";
import { SynonymCache } from "@/infrastructure/synonym-cache";
import { type UserRepository } from "@/infrastructure/user-repository";
import { WikipediaPageFetcher } from "@/infrastructure/wikipedia-page-fetcher";
import { WiktionaryDictionaryService } from "@/infrastructure/wiktionary-dictionary-service";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher";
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

const openAiChatCompleter = new OpenAiChatCompleter(
  new OpenAIApi(
    new OpenAiConfiguration({ apiKey: process.env.OPENAI_API_KEY ?? "" })
  )
);

const thesaurusService: ThesaurusService = new CachedThesaurusService(
  new OpenAiThesaurusService(openAiChatCompleter),
  new SynonymCache(new FirebaseStorageStreamCache(firebaseApp, "synonyms"))
);

export const exampleGenerationService: ExampleGenerationService =
  new CachedExampleGenerationService(
    new OpenAiExampleGenerationService(openAiChatCompleter),
    new ExampleCache(new FirebaseStorageStreamCache(firebaseApp, "examples"))
  );

// Application

const bareDictionaryService = new CachedDictionaryService(
  new WiktionaryDictionaryService(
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
);

export const dictionaryService: DictionaryService =
  new FallbackDictionaryService(
    bareDictionaryService,
    new FreeDictionaryApiDictionaryService(jsonHttpClient),
    errorReporter,
    configuration.wiktionary.deletedWords
  );

export const wordSuggester = new WordSuggester(
  infrastructureWordSuggester,
  configuration.wordSuggestion.limit
);

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  dictionaryService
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

export const wordVariantLister = new WordVariantLister(dictionaryService);

export const wordExistenceChecker = new WordExistenceChecker(
  bareDictionaryService
);

export const synonymLister = new SynonymLister(
  thesaurusService,
  wordExistenceChecker
);
