import { authenticationController } from "./authentication-controller";
import { localSearchHistoryRepository } from "./local-search-history-repository";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository";
import { AccountDeleter } from "@/application/account-deleter";

export const accountDeleter = new AccountDeleter(
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository
);
import { firebaseAuth } from "./firebase-app";
import { FirebaseAuthenticationController } from "@/infrastructure/firebase/firebase-authentication-controller";

export const authenticationController = new FirebaseAuthenticationController(
  firebaseAuth
);
import { firebaseApp, firebaseAuth } from "./firebase-app";
import { type ICurrentUserRepository } from "@/infrastructure/current-user-repository";
import { FirestoreCurrentUserRepository } from "@/infrastructure/firebase/firestore-current-user-repository";

export const currentUserRepository: ICurrentUserRepository =
  new FirestoreCurrentUserRepository(firebaseApp, firebaseAuth);
import { type IErrorReporter } from "@/infrastructure";
import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter";

export const errorReporter: IErrorReporter = new SentryErrorReporter();
import {
  indexedDBLocalPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  initializeAuth,
} from "firebase/auth";
import configuration from "@/configuration.json";
import { FirebaseInitializer } from "@/infrastructure/firebase/firebase-initializer";

export const firebaseApp = await new FirebaseInitializer(
  configuration.firebase
).initialize();

// https://github.com/firebase/firebase-js-sdk/issues/4946
export const firebaseAuth = initializeAuth(firebaseApp, {
  persistence: [
    indexedDBLocalPersistence,
    browserLocalPersistence,
    browserSessionPersistence,
  ],
});
import { firebaseAuth } from "./firebase-app";
import { InternalApiClient } from "@/infrastructure/internal-api-client";

export const internalApiClient = new InternalApiClient(firebaseAuth);
import configuration from "@/configuration.json";
import { type ISearchHistoryRepository } from "@/infrastructure";
import { LocalSearchHistoryRepository } from "@/infrastructure/local-search-history-repository";

export const localSearchHistoryRepository: ISearchHistoryRepository =
  new LocalSearchHistoryRepository(configuration.searchHistory.limit);
import { errorReporter } from "./error-reporter";
import { internalApiClient } from "./internal-api-client";
import configuration from "@/configuration.json";
import { BrowserPurchaseController } from "@/infrastructure/browser-purchase-controller";
import { GooglePlayPurchaseCancellationController } from "@/infrastructure/google-play-purchase-cancellation-controller";
import { type IPurchaseController } from "@/infrastructure/purchase-controller";

export const purchaseController: IPurchaseController =
  new BrowserPurchaseController(
    configuration.googlePlay.serviceUrl,
    configuration.googlePlay.subscriptionId,
    internalApiClient,
    new GooglePlayPurchaseCancellationController(
      configuration.googlePlay.packageName,
      configuration.googlePlay.subscriptionId
    ),
    errorReporter
  );
import { firebaseApp, firebaseAuth } from "./firebase-app";
import configuration from "@/configuration.json";
import { type ISearchHistoryRepository } from "@/infrastructure";
import { CachedSearchHistoryRepository } from "@/infrastructure/cached-search-history-repository";
import { FirestoreSearchHistoryRepository } from "@/infrastructure/firebase/firestore-search-history-repository";

export const remoteSearchHistoryRepository: ISearchHistoryRepository =
  new CachedSearchHistoryRepository(
    new FirestoreSearchHistoryRepository(
      firebaseApp,
      firebaseAuth,
      configuration.searchHistory.batchSize
    )
  );
import { authenticationController } from "./authentication-controller";
import { localSearchHistoryRepository } from "./local-search-history-repository";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository";
import { subscriptionChecker } from "./subscription-checker";
import { SearchHistoryLister } from "@/application/search-history-lister";
import configuration from "@/configuration.json";

export const searchHistoryLister = new SearchHistoryLister(
  subscriptionChecker,
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
  configuration.searchHistory.limit
);
import { authenticationController } from "./authentication-controller";
import { localSearchHistoryRepository } from "./local-search-history-repository";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository";
import { SearchHistorySaver } from "@/application/search-history-saver";

export const searchHistorySaver = new SearchHistorySaver(
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository
);
import { authenticationController } from "./authentication-controller";
import { currentUserRepository } from "./current-user-repository";
import { purchaseController } from "./purchase-controller";
import { SubscriptionAvailabilityChecker } from "@/application/subscription-availability-checker";

export const subscriptionAvailabilityChecker =
  new SubscriptionAvailabilityChecker(
    authenticationController,
    currentUserRepository,
    purchaseController
  );
import { authenticationController } from "./authentication-controller";
import { currentUserRepository } from "./current-user-repository";
import { SubscriptionChecker } from "@/application/subscription-checker";

export const subscriptionChecker = new SubscriptionChecker(
  authenticationController,
  currentUserRepository
);
import { authenticationController } from "./authentication-controller";
import { subscriptionChecker } from "./subscription-checker";
import { wordListRepository } from "./word-list-repository";
import { WordListCreator } from "@/application/word-list-creator";
import configuration from "@/configuration.json";

export const wordListCreator = new WordListCreator(
  authenticationController,
  subscriptionChecker,
  wordListRepository,
  configuration.wordList.limit
);
import { authenticationController } from "./authentication-controller";
import { subscriptionChecker } from "./subscription-checker";
import { wordListRepository } from "./word-list-repository";
import { WordListLister } from "@/application/word-list-lister";
import configuration from "@/configuration.json";

export const wordListLister = new WordListLister(
  authenticationController,
  subscriptionChecker,
  wordListRepository,
  configuration.wordList.limit
);
import { authenticationController } from "./authentication-controller";
import { firebaseApp, firebaseAuth } from "./firebase-app";
import configuration from "@/configuration.json";
import { CachedWordListRepository } from "@/infrastructure/cached-word-list-repository";
import { FirestoreWordListRepository } from "@/infrastructure/firebase/firestore-word-list-repository";

const firestoreWordListRepository = new FirestoreWordListRepository(
  firebaseApp,
  firebaseAuth,
  configuration.wordList.listBatchSize,
  configuration.wordList.wordBatchSize
);

export const wordListRepository = new CachedWordListRepository(
  firestoreWordListRepository
);

if (typeof window === "object") {
  window.requestIdleCallback(
    () =>
      void (async () => {
        if (await authenticationController.isSignedIn()) {
          await firestoreWordListRepository.migrate();
        }
      })()
  );
}
import { authenticationController } from "./authentication-controller";
import { wordListRepository } from "./word-list-repository";
import { WordListUpdater } from "@/application/word-list-updater";

export const wordListUpdater = new WordListUpdater(
  authenticationController,
  wordListRepository
);
import { authenticationController } from "./authentication-controller";
import { wordListRepository } from "./word-list-repository";
import { WordListWordCreator } from "@/application/word-list-word-creator";

export const wordListWordCreator = new WordListWordCreator(
  authenticationController,
  wordListRepository
);
