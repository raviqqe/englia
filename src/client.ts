import { AccountDeleter } from "./application/account-deleter.js";
import { SearchHistoryLister } from "./application/search-history-lister.js";
import { SearchHistorySaver } from "./application/search-history-saver.js";
import { SubscriptionAvailabilityChecker } from "./application/subscription-availability-checker.js";
import { SubscriptionChecker } from "./application/subscription-checker.js";
import configuration from "./configuration.json";
import { type IAuthenticationController } from "./infrastructure/authentication-controller.js";
import { BrowserPurchaseController } from "./infrastructure/browser-purchase-controller.js";
import { CachedSearchHistoryRepository } from "./infrastructure/cached-search-history-repository.js";
import { FirebaseAuthenticationController } from "./infrastructure/firebase/firebase-authentication-controller.js";
import { FirebaseInitializer } from "./infrastructure/firebase/firebase-initializer.js";
import { FirestoreCurrentUserRepository } from "./infrastructure/firebase/firestore-current-user-repository.js";
import { FirestoreSearchHistoryRepository } from "./infrastructure/firebase/firestore-search-history-repository.js";
import { FirestoreWordListRepository } from "./infrastructure/firebase/firestore-word-list-repository.js";
import { GooglePlayPurchaseCancellationController } from "./infrastructure/google-play-purchase-cancellation-controller.js";
import { InternalApiClient } from "./infrastructure/internal-api-client.js";
import { LocalSearchHistoryRepository } from "./infrastructure/local-search-history-repository.js";
import { type IPurchaseController } from "./infrastructure/purchase-controller.js";
import { SentryErrorReporter } from "./infrastructure/sentry-error-reporter.js";
import { type IWordListRepository } from "./infrastructure/word-list-repository.js";

export interface IClientApplication {
  accountDeleter: AccountDeleter;
  authenticationController: IAuthenticationController;
  internalApiClient: InternalApiClient;
  purchaseController: IPurchaseController;
  searchHistoryLister: SearchHistoryLister;
  searchHistorySaver: SearchHistorySaver;
  subscriptionAvailabilityChecker: SubscriptionAvailabilityChecker;
  subscriptionChecker: SubscriptionChecker;
  wordListRepository: IWordListRepository;
}

export const initializeClientApplication =
  async (): Promise<IClientApplication> => {
    const errorReporter = new SentryErrorReporter();
    const firebaseApp = await new FirebaseInitializer(
      configuration.firebase
    ).initialize();

    const authenticationController = new FirebaseAuthenticationController(
      firebaseApp
    );
    const localSearchHistoryRepository = new LocalSearchHistoryRepository(
      configuration.searchHistory.limit
    );
    const remoteSearchHistoryRepository = new CachedSearchHistoryRepository(
      new FirestoreSearchHistoryRepository(
        firebaseApp,
        configuration.searchHistory.batchSize
      )
    );
    const currentUserRepository = new FirestoreCurrentUserRepository(
      firebaseApp
    );
    const internalApiClient = new InternalApiClient(firebaseApp);
    const purchaseController = new BrowserPurchaseController(
      configuration.googlePlay.serviceUrl,
      configuration.googlePlay.subscriptionId,
      internalApiClient,
      new GooglePlayPurchaseCancellationController(
        configuration.googlePlay.packageName,
        configuration.googlePlay.subscriptionId
      ),
      errorReporter
    );
    const subscriptionChecker = new SubscriptionChecker(
      authenticationController,
      currentUserRepository
    );

    return {
      accountDeleter: new AccountDeleter(
        authenticationController,
        localSearchHistoryRepository,
        remoteSearchHistoryRepository
      ),
      authenticationController,
      internalApiClient,
      purchaseController,
      searchHistoryLister: new SearchHistoryLister(
        subscriptionChecker,
        authenticationController,
        localSearchHistoryRepository,
        remoteSearchHistoryRepository,
        configuration.searchHistory.limit
      ),
      searchHistorySaver: new SearchHistorySaver(
        authenticationController,
        localSearchHistoryRepository,
        remoteSearchHistoryRepository
      ),
      subscriptionAvailabilityChecker: new SubscriptionAvailabilityChecker(
        authenticationController,
        currentUserRepository,
        purchaseController
      ),
      subscriptionChecker,
      wordListRepository: new FirestoreWordListRepository(
        firebaseApp,
        configuration.wordList.listBatchSize,
        configuration.wordList.wordBatchSize
      ),
    };
  };
