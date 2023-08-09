import { Configuration as OpenAiConfiguration, OpenAIApi } from "openai";
import {
  canonicalFormFinder,
  textHttpClient,
  wordExistenceChecker,
  wordVariantLister,
} from "./edge.js";
import { ExampleLister } from "@/application/example-lister.js";
import { PartOfSpeechLister } from "@/application/part-of-speech-lister.js";
import { SimpleWordDefinitionFinder } from "@/application/simple-word-definition-finder.js";
import { SynonymLister } from "@/application/synonym-lister.js";
import { WordDefinitionFinder } from "@/application/word-definition-finder.js";
import { WordsOfTheDayLister } from "@/application/words-of-the-day-lister.js";
import configuration from "@/configuration.json";
import { CachedDictionaryService } from "@/infrastructure/cached-dictionary-service.js";
import { CachedExampleGenerationService } from "@/infrastructure/cached-example-generation-service.js";
import { CachedThesaurusService } from "@/infrastructure/cached-thesaurus-service.js";
import { ExampleCache } from "@/infrastructure/example-cache.js";
import { type ExampleGenerationService } from "@/infrastructure/example-generation-service.js";
import { FallbackDictionaryService } from "@/infrastructure/fallback-dictionary-service.js";
import { FirebaseAdminInitializer } from "@/infrastructure/firebase/firebase-admin-initializer.js";
import { FirebaseStorageCache } from "@/infrastructure/firebase/firebase-storage-cache.js";
import { FirebaseStorageStreamCache } from "@/infrastructure/firebase/firebase-storage-stream-cache.js";
import { FirestoreCache } from "@/infrastructure/firebase/firestore-cache.js";
import { FirestoreJsonCache } from "@/infrastructure/firebase/firestore-json-cache.js";
import { FirestoreSubscriptionRepository } from "@/infrastructure/firebase/firestore-subscription-repository.js";
import { FirestoreUserRepository } from "@/infrastructure/firebase/firestore-user-repository.js";
import { FirestoreWordEventRepository } from "@/infrastructure/firebase/firestore-word-event-repository.js";
import { FreeDictionaryApiDictionaryService } from "@/infrastructure/free-dictionary-api-dictionary-service.js";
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
import { WiktionaryDictionaryService } from "@/infrastructure/wiktionary-dictionary-service.js";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher.js";
import { WiktionaryWordsOfTheDayService } from "@/infrastructure/wiktionary-words-of-the-day-service.js";
import {
  CachedJsonHttpClient,
  KyJsonHttpClient,
  type JsonHttpClient,
  type DictionaryService,
  type ErrorReporter,
  type ThesaurusService,
} from "@/infrastructure.js";
import { VercelBlobStreamCache } from "@/infrastructure/vercel-blob-stream-cache.js";

const googlePlayDeveloperApiKeyName =
  "GOOGLE_PLAY_DEVELOPER_API_SERVICE_ACCOUNT";
const firebaseKeyName = "FIREBASE_SERVICE_ACCOUNT";

const serviceAccountInitializer = new GoogleServiceAccountInitializer();

const googlePlayDeveloperApiKeyPath =
  await serviceAccountInitializer.initialize(googlePlayDeveloperApiKeyName);
const firebaseKeyPath = await serviceAccountInitializer.initialize(
  firebaseKeyName,
);

const errorReporter: ErrorReporter = new SentryErrorReporter();

const firebaseApp = new FirebaseAdminInitializer(
  configuration.firebase.app.storageBucket,
  firebaseKeyPath,
).initialize();

// Infrastructure

export const httpRequestAuthorizer = new HttpRequestAuthorizer(firebaseApp);

const jsonHttpClient: JsonHttpClient = new KyJsonHttpClient();

export const subscriptionRepository: SubscriptionRepository =
  new FirestoreSubscriptionRepository(firebaseApp);

export const userRepository: UserRepository = new FirestoreUserRepository(
  firebaseApp,
);

export const googlePlayPurchaseManager = await GooglePlayPurchaseManager.build(
  errorReporter,
  configuration.googlePlay.packageName,
  configuration.googlePlay.subscriptionId,
  googlePlayDeveloperApiKeyPath,
);

export const wikipediaPageFetcher = new WikipediaPageFetcher(
  new CachedJsonHttpClient(
    jsonHttpClient,
    new FirebaseStorageCache(firebaseApp, "wikipedia"),
  ),
  new FirestoreCache(
    firebaseApp,
    "wikipedia",
    configuration.wikipedia.page.version,
  ),
);

const openAiChatCompleter = new OpenAiChatCompleter(
  new OpenAIApi(
    new OpenAiConfiguration({ apiKey: process.env.OPENAI_API_KEY ?? "" }),
  ),
  configuration.ai.temperature,
);

const thesaurusService: ThesaurusService = new CachedThesaurusService(
  new OpenAiThesaurusService(openAiChatCompleter, configuration.synonym.limit),
  new SynonymCache(new VercelBlobStreamCache("synonyms")),
);

const exampleGenerationService: ExampleGenerationService =
  new CachedExampleGenerationService(
    new OpenAiExampleGenerationService(
      openAiChatCompleter,
      configuration.ai.example.temperature,
    ),
    new ExampleCache(new VercelBlobStreamCache("examples")),
  );

const dictionaryService: DictionaryService = new FallbackDictionaryService(
  new CachedDictionaryService(
    new WiktionaryDictionaryService(
      new WiktionaryPageFetcher(
        new CachedJsonHttpClient(
          jsonHttpClient,
          new FirebaseStorageCache(firebaseApp, "wiktionary"),
        ),
      ),
    ),
    new FirestoreCache(
      firebaseApp,
      "words",
      configuration.wordDefinitions.version,
    ),
  ),
  new FreeDictionaryApiDictionaryService(jsonHttpClient),
  errorReporter,
  configuration.wiktionary.deletedWords,
);

// Application

export const wordDefinitionFinder = new WordDefinitionFinder(
  dictionaryService,
  new FirestoreWordEventRepository(firebaseApp, "definitionEvents"),
);

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  dictionaryService,
);

export const partOfSpeechLister = new PartOfSpeechLister(dictionaryService);

export const wordsOfTheDayLister = new WordsOfTheDayLister(
  new WiktionaryWordsOfTheDayService(textHttpClient),
  new FirestoreJsonCache(new FirestoreCache(firebaseApp, "wordsOfTheDay", 1)),
  errorReporter,
);

export const synonymLister = new SynonymLister(
  thesaurusService,
  wordExistenceChecker,
  canonicalFormFinder,
  new FirestoreWordEventRepository(firebaseApp, "synonymEvents"),
);

export const exampleLister = new ExampleLister(
  exampleGenerationService,
  wordVariantLister,
  canonicalFormFinder,
  new FirestoreWordEventRepository(firebaseApp, "exampleEvents"),
);
