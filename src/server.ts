import { type WordSuggester } from "./application/word-suggester.js";
import configuration from "./configuration.json";
import { type IWordDefinition } from "./domain/index.js";
import { CachedWordSearcher } from "./infrastructure/cached-word-searcher.js";
import { FallbackWordSearcher } from "./infrastructure/fallback-word-searcher.js";
import { FirebaseAdminInitializer } from "./infrastructure/firebase/firebase-admin-initializer.js";
import { FirebaseStorageCache } from "./infrastructure/firebase/firebase-storage-cache.js";
import { FirestoreCache } from "./infrastructure/firebase/firestore-cache.js";
import { FirestoreSubscriptionRepository } from "./infrastructure/firebase/firestore-subscription-repository.js";
import { FirestoreUserRepository } from "./infrastructure/firebase/firestore-user-repository.js";
import { FreeDictionaryWordSearcher } from "./infrastructure/free-dictionary-word-searcher.js";
import { GooglePlayPurchaseManager } from "./infrastructure/google-play-purchase-manager.js";
import { GoogleServiceAccountInitializer } from "./infrastructure/google-service-account-initializer.js";
import { HttpRequestAuthorizer } from "./infrastructure/http-request-authorizer.js";
import {
  type IErrorReporter,
  CachedJsonHttpClient,
  GotJsonHttpClient,
} from "./infrastructure/index.js";
import { SentryErrorReporter } from "./infrastructure/sentry-error-reporter.js";
import { type ISubscriptionRepository } from "./infrastructure/subscription-repository.js";
import { type IUserRepository } from "./infrastructure/user-repository.js";
import { WiktionaryPageFetcher } from "./infrastructure/wiktionary-page-fetcher.js";
import { WiktionaryWordSearcher } from "./infrastructure/wiktionary-word-searcher.js";
import { type IWordSearcher } from "./infrastructure/word-searcher.js";
import { initializeWordSuggester } from "./server.js";

export * from "./server/word-suggestion.js";

const googlePlayDeveloperApiKeyName =
  "GOOGLE_PLAY_DEVELOPER_API_SERVICE_ACCOUNT";
const firebaseKeyName = "FIREBASE_SERVICE_ACCOUNT";
const wordDefinitionVersion = 4;

export interface IServerApplication {
  errorReporter: IErrorReporter;
  httpRequestAuthorizer: HttpRequestAuthorizer;
  googlePlayPurchaseManager: GooglePlayPurchaseManager;
  subscriptionRepository: ISubscriptionRepository;
  userRepository: IUserRepository;
  wordSearcher: IWordSearcher;
  wordSuggester: WordSuggester;
}

export const initializeServerApplication =
  async (): Promise<IServerApplication> => {
    const serviceAccountInitializer = new GoogleServiceAccountInitializer();
    const googlePlayDeveloperApiKeyPath =
      await serviceAccountInitializer.initialize(googlePlayDeveloperApiKeyName);
    const firebaseKeyPath = await serviceAccountInitializer.initialize(
      firebaseKeyName
    );

    const firebaseApp = new FirebaseAdminInitializer(
      configuration.firebase.storageBucket,
      firebaseKeyPath
    ).initialize();
    const errorReporter = new SentryErrorReporter();
    const jsonHttpClient = new GotJsonHttpClient();

    return {
      errorReporter,
      googlePlayPurchaseManager: await GooglePlayPurchaseManager.build(
        errorReporter,
        configuration.googlePlay.packageName,
        configuration.googlePlay.subscriptionId,
        googlePlayDeveloperApiKeyPath
      ),
      httpRequestAuthorizer: new HttpRequestAuthorizer(firebaseApp),
      subscriptionRepository: new FirestoreSubscriptionRepository(firebaseApp),
      userRepository: new FirestoreUserRepository(firebaseApp),
      wordSearcher: new FallbackWordSearcher(
        [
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
        ],
        errorReporter
      ),
      wordSuggester: initializeWordSuggester(),
    };
  };
