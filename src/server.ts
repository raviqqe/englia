import * as firebase from "firebase-admin/app";
import { IErrorReporter } from "./infrastructure";
import { FallbackWordSearcher } from "./infrastructure/fallback-word-searcher.ts";
import { FirestoreUserRepository } from "./infrastructure/firebase/firestore-user-repository";
import { FreeDictionaryWordSearcher } from "./infrastructure/free-dictionary-word-searcher";
import { GooglePlayPurchaseManager } from "./infrastructure/google-play-purchase-manager";
import { HttpRequestAuthorizer } from "./infrastructure/http-request-authorizer";
import { SentryErrorReporter } from "./infrastructure/sentry-error-reporter";
import { IUserRepository } from "./infrastructure/user-repository";
import { WiktionaryWordSearcher } from "./infrastructure/wiktionary-word-searcher";
import { IWordSearcher } from "./infrastructure/word-searcher";
import configuration from "./configuration.json";

const googlePlayDeveloperApiKey: string =
  process.env.GOOGLE_PLAY_DEVELOPER_API_KEY ?? "";

export interface IServerApplication {
  errorReporter: IErrorReporter;
  httpRequestAuthorizer: HttpRequestAuthorizer;
  googlePlayPurchaseManager: GooglePlayPurchaseManager;
  userRepository: IUserRepository;
  wordSearcher: IWordSearcher;
}

export const initializeServerApplication =
  // eslint-disable-next-line @typescript-eslint/require-await
  async (): Promise<IServerApplication> => {
    const firebaseApp = firebase.initializeApp({
      credential: firebase.applicationDefault(),
    });
    const errorReporter = new SentryErrorReporter();

    return {
      errorReporter,
      googlePlayPurchaseManager: new GooglePlayPurchaseManager(
        googlePlayDeveloperApiKey,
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
