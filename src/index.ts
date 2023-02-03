import { AccountDeleter } from "./application/account-deleter";
import { SearchHistoryLister } from "./application/search-history-lister";
import { SearchHistorySaver } from "./application/search-history-saver";
import configuration from "./configuration.json";
import { IAuthenticationController } from "./infrastructure/authentication-controller";
import { BrowserPurchaseController } from "./infrastructure/browser-purchase-controller";
import { FallbackWordSearcher } from "./infrastructure/fallback-word-searcher.ts";
import { FirebaseAuthenticationController } from "./infrastructure/firebase/firebase-authentication-controller";
import { FirebaseInitializer } from "./infrastructure/firebase/firebase-initializer";
import { FirestoreSearchHistoryRepository } from "./infrastructure/firebase/firestore-search-history-repository";
import { FreeDictionaryWordSearcher } from "./infrastructure/free-dictionary-word-searcher";
import { LocalSearchHistoryRepository } from "./infrastructure/local-search-history-repository";
import { IPurchaseController } from "./infrastructure/purchase-controller";
import { SentryErrorReporter } from "./infrastructure/sentry-error-reporter";
import { WiktionaryWordSearcher } from "./infrastructure/wiktionary-word-searcher";
import { IWordSearcher } from "./infrastructure/word-searcher";

export interface IClientApplication {
  accountDeleter: AccountDeleter;
  authenticationController: IAuthenticationController;
  purchaseController: IPurchaseController;
  searchHistoryLister: SearchHistoryLister;
  searchHistorySaver: SearchHistorySaver;
}

export interface IServerApplication {
  wordSearcher: IWordSearcher;
}

export const initializeClientApplication =
  async (): Promise<IClientApplication> => {
    const firebaseApp = await new FirebaseInitializer(
      configuration.firebase
    ).initialize();

    const authenticationController = new FirebaseAuthenticationController(
      firebaseApp
    );
    const localSearchHistoryRepository = new LocalSearchHistoryRepository();
    const remoteSearchHistoryRepository = new FirestoreSearchHistoryRepository(
      firebaseApp
    );

    return {
      accountDeleter: new AccountDeleter(
        authenticationController,
        localSearchHistoryRepository,
        remoteSearchHistoryRepository
      ),
      authenticationController,
      purchaseController: new BrowserPurchaseController(),
      searchHistoryLister: new SearchHistoryLister(
        authenticationController,
        localSearchHistoryRepository,
        remoteSearchHistoryRepository
      ),
      searchHistorySaver: new SearchHistorySaver(
        authenticationController,
        localSearchHistoryRepository,
        remoteSearchHistoryRepository
      ),
    };
  };

export const initializeServerApplication =
  // eslint-disable-next-line @typescript-eslint/require-await
  async (): Promise<IServerApplication> => ({
    wordSearcher: new FallbackWordSearcher(
      [new WiktionaryWordSearcher(), new FreeDictionaryWordSearcher()],
      new SentryErrorReporter()
    ),
  });
