import index from "@/../data/index.json";
import words from "@/../data/words.json";
import { WordSuggester } from "@/application/word-suggester";
import configuration from "@/configuration.json";
import { FuseWordSuggester } from "@/infrastructure/fuse-word-suggester";
import {
  CachedJsonHttpClient,
  GotJsonHttpClient,
  IJsonHttpClient,
  IWordSearcher,
  type IErrorReporter,
} from "@/infrastructure";
import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter";
import { GoogleServiceAccountInitializer } from "@/infrastructure/google-service-account-initializer";
import { HttpRequestAuthorizer } from "@/infrastructure/http-request-authorizer";
import { FirebaseAdminInitializer } from "@/infrastructure/firebase/firebase-admin-initializer";
import { GooglePlayPurchaseManager } from "@/infrastructure/google-play-purchase-manager";
import { ISubscriptionRepository } from "@/infrastructure/subscription-repository";
import { FirestoreSubscriptionRepository } from "@/infrastructure/firebase/firestore-subscription-repository";
import { IUserRepository } from "@/infrastructure/user-repository";
import { FirestoreUserRepository } from "@/infrastructure/firebase/firestore-user-repository";
import { WordSampler } from "@/application/word-sampler";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";
import { IWordDefinition } from "@/domain";
import { FirestoreCache } from "@/infrastructure/firebase/firestore-cache";
import { FirebaseStorageCache } from "@/infrastructure/firebase/firebase-storage-cache";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher";
import { WiktionaryWordSearcher } from "@/infrastructure/wiktionary-word-searcher";
import { CachedWordSearcher } from "@/infrastructure/cached-word-searcher";
import { FallbackWordSearcher } from "@/infrastructure/fallback-word-searcher";

const wordDefinitionVersion = 6;
const googlePlayDeveloperApiKeyName =
  "GOOGLE_PLAY_DEVELOPER_API_SERVICE_ACCOUNT";
const firebaseKeyName = "FIREBASE_SERVICE_ACCOUNT";

const serviceAccountnitializer = new GoogleServiceAccountInitializer();

const googlePlayDeveloperApiKeyPath = await serviceAccountnitializer.initialize(
  googlePlayDeveloperApiKeyName
);
const firebaseKeyPath = await serviceAccountnitializer.initialize(
  firebaseKeyName
);

export const errorReporter: IErrorReporter = new SentryErrorReporter();

const firebaseApp = new FirebaseAdminInitializer(
  configuration.firebase.storageBucket,
  firebaseKeyPath
).initialize();

export const httpRequestAuthorizer = new HttpRequestAuthorizer(firebaseApp);

export const jsonHttpClient: IJsonHttpClient = new GotJsonHttpClient();

export const subscriptionRepository: ISubscriptionRepository =
  new FirestoreSubscriptionRepository(firebaseApp);

export const userRepository: IUserRepository = new FirestoreUserRepository(
  firebaseApp
);

export const googlePlayPurchaseManager = await GooglePlayPurchaseManager.build(
  errorReporter,
  configuration.googlePlay.packageName,
  configuration.googlePlay.subscriptionId,
  googlePlayDeveloperApiKeyPath
);

export const wordSearcher: IWordSearcher = new FallbackWordSearcher(
  new CachedWordSearcher(
    new WiktionaryWordSearcher(
      new WiktionaryPageFetcher(
        new CachedJsonHttpClient(
          jsonHttpClient,
          new FirebaseStorageCache(firebaseApp, "wiktionary")
        )
      )
    ),
    new FirestoreCache<IWordDefinition>(
      firebaseApp,
      "words",
      wordDefinitionVersion
    )
  ),
  new FreeDictionaryWordSearcher(jsonHttpClient),
  errorReporter
);

export const wordSuggester = new WordSuggester(
  new FuseWordSuggester(words, index),
  configuration.wordSuggestion.limit
);

export const wordSampler = new WordSampler();
