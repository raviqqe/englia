import { toast } from "@/app/utilities/client";
import { AccountDeleter } from "./application/account-deleter";
import { SearchHistoryLister } from "./application/search-history-lister";
import { SearchHistorySaver } from "./application/search-history-saver";
import { SubscriptionAvailabilityChecker } from "./application/subscription-availability-checker";
import { SubscriptionChecker } from "./application/subscription-checker";
import { WordListCreator } from "./application/word-list-creator";
import { WordListLister } from "./application/word-list-lister";
import { WordListUpdater } from "./application/word-list-updater";
import configuration from "./configuration.json";
import { type IAuthenticationController } from "./infrastructure/authentication-controller";
import { BrowserPurchaseController } from "./infrastructure/browser-purchase-controller";
import { CachedSearchHistoryRepository } from "./infrastructure/cached-search-history-repository";
import { FirebaseAuthenticationController } from "./infrastructure/firebase/firebase-authentication-controller";
import { FirebaseInitializer } from "./infrastructure/firebase/firebase-initializer";
import { FirestoreCurrentUserRepository } from "./infrastructure/firebase/firestore-current-user-repository";
import { FirestoreSearchHistoryRepository } from "./infrastructure/firebase/firestore-search-history-repository";
import { FirestoreWordListRepository } from "./infrastructure/firebase/firestore-word-list-repository";
import { GooglePlayPurchaseCancellationController } from "./infrastructure/google-play-purchase-cancellation-controller";
import { InternalApiClient } from "./infrastructure/internal-api-client";
import { LocalSearchHistoryRepository } from "./infrastructure/local-search-history-repository";
import { type IPurchaseController } from "./infrastructure/purchase-controller";
import { SentryErrorReporter } from "./infrastructure/sentry-error-reporter";
import { type IWordListRepository } from "./infrastructure/word-list-repository";

export interface IClientApplication {
  accountDeleter: AccountDeleter;
  authenticationController: IAuthenticationController;
  internalApiClient: InternalApiClient;
  purchaseController: IPurchaseController;
  searchHistoryLister: SearchHistoryLister;
  searchHistorySaver: SearchHistorySaver;
  subscriptionAvailabilityChecker: SubscriptionAvailabilityChecker;
  subscriptionChecker: SubscriptionChecker;
  wordListCreator: WordListCreator;
  wordListLister: WordListLister;
  wordListRepository: IWordListRepository;
  wordListUpdater: WordListUpdater;
}

export const initializeClientApplication =
  async (): Promise<IClientApplication> => {
    addEventListener("error", (event) => toast(event.message));
    addEventListener("unhandledrejection", (event) =>
      toast((event.reason as Error).message)
    );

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
    const wordListRepository = new FirestoreWordListRepository(
      firebaseApp,
      configuration.wordList.listBatchSize,
      configuration.wordList.wordBatchSize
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
      wordListCreator: new WordListCreator(
        authenticationController,
        subscriptionChecker,
        wordListRepository,
        configuration.wordList.limit
      ),
      wordListLister: new WordListLister(
        authenticationController,
        subscriptionChecker,
        wordListRepository,
        configuration.wordList.limit
      ),
      wordListRepository,
      wordListUpdater: new WordListUpdater(
        authenticationController,
        wordListRepository
      ),
    };
  };
