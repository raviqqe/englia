import { AccountDeleter } from "./application/account-deleter";
import { SearchHistoryLister } from "./application/search-history-lister";
import { SearchHistorySaver } from "./application/search-history-saver";
import configuration from "./configuration.json";
import { IAuthenticationController } from "./infrastructure/authentication-controller";
import { BrowserPurchaseController } from "./infrastructure/browser-purchase-controller";
import { FirebaseAuthenticationController } from "./infrastructure/firebase/firebase-authentication-controller";
import { FirebaseInitializer } from "./infrastructure/firebase/firebase-initializer";
import { FirestoreCurrentUserRepository } from "./infrastructure/firebase/firestore-current-user-repository";
import { FirestoreSearchHistoryRepository } from "./infrastructure/firebase/firestore-search-history-repository";
import { InternalApiClient } from "./infrastructure/internal-api-client";
import { LocalSearchHistoryRepository } from "./infrastructure/local-search-history-repository";
import { IPurchaseController } from "./infrastructure/purchase-controller";

export interface IClientApplication {
  accountDeleter: AccountDeleter;
  authenticationController: IAuthenticationController;
  currentUserRepository: FirestoreCurrentUserRepository;
  purchaseController: IPurchaseController;
  searchHistoryLister: SearchHistoryLister;
  searchHistorySaver: SearchHistorySaver;
}

export const initializeClientApplication =
  async (): Promise<IClientApplication> => {
    const firebaseApp = await new FirebaseInitializer(
      configuration.firebase
    ).initialize();

    const authenticationController = new FirebaseAuthenticationController(
      firebaseApp
    );
    const localSearchHistoryRepository = new LocalSearchHistoryRepository(
      configuration.localSearchHistoryLimit
    );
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
      currentUserRepository: new FirestoreCurrentUserRepository(firebaseApp),
      purchaseController: new BrowserPurchaseController(
        configuration.googlePlay.serviceUrl,
        configuration.googlePlay.subscriptionId,
        new InternalApiClient(firebaseApp)
      ),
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
