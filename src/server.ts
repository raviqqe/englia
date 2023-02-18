import { WordSuggester } from "./application/word-suggester";
import configuration from "./configuration.json";
import { IWordDefinition } from "./domain";
import { IErrorReporter } from "./infrastructure";
import { CachedReadOnlyHttpClient } from "./infrastructure/cached-read-only-http-client";
import { CachedWordSearcher } from "./infrastructure/cached-word-searcher";
import { FallbackWordSearcher } from "./infrastructure/fallback-word-searcher";
import { FetchReadOnlyHttpClient } from "./infrastructure/fetch-read-only-http-client";
import { FirebaseAdminInitializer } from "./infrastructure/firebase/firebase-admin-initializer";
import { FirestoreCache } from "./infrastructure/firebase/firestore-cache";
import { FirestoreSubscriptionRepository } from "./infrastructure/firebase/firestore-subscription-repository";
import { FirestoreUserRepository } from "./infrastructure/firebase/firestore-user-repository";
import { FreeDictionaryWordSearcher } from "./infrastructure/free-dictionary-word-searcher";
import { GooglePlayPurchaseManager } from "./infrastructure/google-play-purchase-manager";
import { GoogleServiceAccountInitializer } from "./infrastructure/google-service-account-initializer";
import { HttpRequestAuthorizer } from "./infrastructure/http-request-authorizer";
import { SentryErrorReporter } from "./infrastructure/sentry-error-reporter";
import { ISubscriptionRepository } from "./infrastructure/subscription-repository";
import { IUserRepository } from "./infrastructure/user-repository";
import { WiktionaryWordSearcher } from "./infrastructure/wiktionary-word-searcher";
import { IWordSearcher } from "./infrastructure/word-searcher";
import { initializeWordSuggester } from "./server";

export * from "./server/word-suggestion";

const googlePlayDeveloperApiKeyName =
  "GOOGLE_PLAY_DEVELOPER_API_SERVICE_ACCOUNT";
const firebaseKeyName = "FIREBASE_SERVICE_ACCOUNT";
const wiktionaryApiVersion = 1;
const wordDefinitionFormatVersion = 2;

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
      firebaseKeyPath
    ).initialize();
    const errorReporter = new SentryErrorReporter();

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
      wordSearcher: new CachedWordSearcher(
        new FallbackWordSearcher(
          [
            new WiktionaryWordSearcher(
              new CachedReadOnlyHttpClient(
                new FetchReadOnlyHttpClient(),
                new FirestoreCache(
                  firebaseApp,
                  "wiktionary",
                  wiktionaryApiVersion
                )
              )
            ),
            new FreeDictionaryWordSearcher(),
          ],
          errorReporter
        ),
        new FirestoreCache<IWordDefinition>(
          firebaseApp,
          "words",
          wordDefinitionFormatVersion
        )
      ),
      wordSuggester: initializeWordSuggester(),
    };
  };
