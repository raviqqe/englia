import { ServiceAccount } from "firebase-admin";
import configuration from "./configuration.json";
import { IErrorReporter } from "./infrastructure";
import { FallbackWordSearcher } from "./infrastructure/fallback-word-searcher.ts";
import { FirebaseAdminInitializer } from "./infrastructure/firebase/firebase-admin-initializer";
import { FirestoreUserRepository } from "./infrastructure/firebase/firestore-user-repository";
import { FreeDictionaryWordSearcher } from "./infrastructure/free-dictionary-word-searcher";
import { GcpServiceAccountInitializer } from "./infrastructure/gcp-service-account-initializer";
import { GooglePlayPurchaseManager } from "./infrastructure/google-play-purchase-manager";
import { HttpRequestAuthorizer } from "./infrastructure/http-request-authorizer";
import { SentryErrorReporter } from "./infrastructure/sentry-error-reporter";
import { IUserRepository } from "./infrastructure/user-repository";
import { WiktionaryWordSearcher } from "./infrastructure/wiktionary-word-searcher";
import { IWordSearcher } from "./infrastructure/word-searcher";

const firebaseServiceAccount: string | null =
  process.env.FIREBASE_SERVICE_ACCOUNT ?? null;

export interface IServerApplication {
  errorReporter: IErrorReporter;
  httpRequestAuthorizer: HttpRequestAuthorizer;
  googlePlayPurchaseManager: GooglePlayPurchaseManager;
  userRepository: IUserRepository;
  wordSearcher: IWordSearcher;
}

export const initializeServerApplication =
  async (): Promise<IServerApplication> => {
    await new GcpServiceAccountInitializer().initialize(
      "GOOGLE_APPLICATION_CREDENTIALS",
      "GOOGLE_SERVICE_ACCOUNT"
    );

    const firebaseApp = new FirebaseAdminInitializer(
      firebaseServiceAccount
        ? (JSON.parse(firebaseServiceAccount) as ServiceAccount)
        : undefined
    ).initialize();
    const errorReporter = new SentryErrorReporter();

    return {
      errorReporter,
      googlePlayPurchaseManager: await GooglePlayPurchaseManager.build(
        configuration.googlePlay.packageName,
        configuration.googlePlay.subscriptionId,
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
