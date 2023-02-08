import configuration from "./configuration.json";
import { IErrorReporter } from "./infrastructure";
import { FallbackWordSearcher } from "./infrastructure/fallback-word-searcher.ts";
import { FirebaseAdminInitializer } from "./infrastructure/firebase/firebase-admin-initializer";
import { FirestoreUserRepository } from "./infrastructure/firebase/firestore-user-repository";
import { FreeDictionaryWordSearcher } from "./infrastructure/free-dictionary-word-searcher";
import { GooglePlayPurchaseManager } from "./infrastructure/google-play-purchase-manager";
import { GoogleServiceAccountInitializer } from "./infrastructure/google-service-account-initializer";
import { HttpRequestAuthorizer } from "./infrastructure/http-request-authorizer";
import { SentryErrorReporter } from "./infrastructure/sentry-error-reporter";
import { IUserRepository } from "./infrastructure/user-repository";
import { WiktionaryWordSearcher } from "./infrastructure/wiktionary-word-searcher";
import { IWordSearcher } from "./infrastructure/word-searcher";

const googleServiceAccountPathName = "GOOGLE_APPLICATION_CREDENTIALS";
const googleServiceAccountJsonName = "GOOGLE_SERVICE_ACCOUNT";

export interface IServerApplication {
  errorReporter: IErrorReporter;
  httpRequestAuthorizer: HttpRequestAuthorizer;
  googlePlayPurchaseManager: GooglePlayPurchaseManager;
  userRepository: IUserRepository;
  wordSearcher: IWordSearcher;
}

export const initializeServerApplication =
  async (): Promise<IServerApplication> => {
    await new GoogleServiceAccountInitializer().initialize(
      googleServiceAccountPathName,
      googleServiceAccountJsonName
    );

    const firebaseApp = new FirebaseAdminInitializer().initialize();
    const errorReporter = new SentryErrorReporter();

    return {
      errorReporter,
      googlePlayPurchaseManager: await GooglePlayPurchaseManager.build(
        configuration.googlePlay.packageName,
        configuration.googlePlay.subscriptionId,
        configuration.googlePlay.projectId,
        errorReporter
      ),
      httpRequestAuthorizer: new HttpRequestAuthorizer(firebaseApp),
      userRepository: new FirestoreUserRepository(firebaseApp),
      wordSearcher: new FallbackWordSearcher(
        [new WiktionaryWordSearcher(), new FreeDictionaryWordSearcher()],
        errorReporter
      ),
    };
  };
