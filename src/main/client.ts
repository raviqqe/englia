import { isIdleCallbackAvailable } from "@/app/utilities.js";
import { AccountDeleter } from "@/application/account-deleter.js";
import { FlashcardWordListLister } from "@/application/flashcard-word-list-lister.js";
import { SearchHistoryLister } from "@/application/search-history-lister.js";
import { SearchHistorySaver } from "@/application/search-history-saver.js";
import { SignInHandler } from "@/application/sign-in-handler.js";
import { SignOutHandler } from "@/application/sign-out-handler.js";
import { SubscriptionAvailabilityChecker } from "@/application/subscription-availability-checker.js";
import { SubscriptionChecker } from "@/application/subscription-checker.js";
import { WordListCreator } from "@/application/word-list-creator.js";
import { WordListFinder } from "@/application/word-list-finder.js";
import { WordListLister } from "@/application/word-list-lister.js";
import { WordListUpdater } from "@/application/word-list-updater.js";
import { WordListWordCreator } from "@/application/word-list-word-creator.js";
import { WordListWordLister } from "@/application/word-list-word-lister.js";
import configuration from "@/configuration.json.js";
import {
  type DataClearer,
  type ErrorReporter,
  type SearchHistoryRepository,
} from "@/infrastructure.js";
import { BrowserPurchaseController } from "@/infrastructure/browser-purchase-controller.js";
import { CachedSearchHistoryRepository } from "@/infrastructure/cached-search-history-repository.js";
import { CachedWordListRepository } from "@/infrastructure/cached-word-list-repository.js";
import { type CurrentUserRepository } from "@/infrastructure/current-user-repository.js";
import { FirebaseAuthenticationController } from "@/infrastructure/firebase/firebase-authentication-controller.js";
import { FirebaseInitializer } from "@/infrastructure/firebase/firebase-initializer.js";
import { FirestoreCurrentUserRepository } from "@/infrastructure/firebase/firestore-current-user-repository.js";
import { FirestoreSearchHistoryRepository } from "@/infrastructure/firebase/firestore-search-history-repository.js";
import { FirestoreWordListRepository } from "@/infrastructure/firebase/firestore-word-list-repository.js";
import { GooglePlayPurchaseCancellationController } from "@/infrastructure/google-play-purchase-cancellation-controller.js";
import { InternalApiClient } from "@/infrastructure/internal-api-client.js";
import { LocalSearchHistoryRepository } from "@/infrastructure/local-search-history-repository.js";
import { type PurchaseController } from "@/infrastructure/purchase-controller.js";
import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter.js";

const firebaseApp = new FirebaseInitializer(
  configuration.firebase
).initialize();

const firebaseAuth = FirebaseAuthenticationController.buildAuth(firebaseApp);

// Infrastructure

const errorReporter: ErrorReporter = new SentryErrorReporter();

export const internalApiClient = new InternalApiClient(firebaseAuth);

export const authenticationController = new FirebaseAuthenticationController(
  firebaseAuth
);

export const purchaseController: PurchaseController =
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

const currentUserRepository: CurrentUserRepository =
  new FirestoreCurrentUserRepository(firebaseApp, firebaseAuth);

const localSearchHistoryRepository: SearchHistoryRepository =
  new LocalSearchHistoryRepository(configuration.searchHistory.limit);

const remoteSearchHistoryRepository: SearchHistoryRepository & DataClearer =
  new CachedSearchHistoryRepository(
    new FirestoreSearchHistoryRepository(
      firebaseApp,
      firebaseAuth,
      configuration.searchHistory.batchSize
    )
  );

const firestoreWordListRepository = new FirestoreWordListRepository(
  firebaseApp,
  firebaseAuth,
  configuration.wordList.listBatchSize,
  configuration.wordList.wordBatchSize
);

export const wordListRepository = new CachedWordListRepository(
  firestoreWordListRepository
);

// Application

export const subscriptionAvailabilityChecker =
  new SubscriptionAvailabilityChecker(
    authenticationController,
    currentUserRepository,
    purchaseController
  );

export const subscriptionChecker = new SubscriptionChecker(
  authenticationController,
  currentUserRepository
);

export const accountDeleter = new AccountDeleter(
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository
);

const dataClearers = [remoteSearchHistoryRepository, wordListRepository];

export const signInHandler = new SignInHandler(
  authenticationController,
  dataClearers
);

export const signOutHandler = new SignOutHandler(
  authenticationController,
  dataClearers
);

export const searchHistoryLister = new SearchHistoryLister(
  subscriptionChecker,
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
  configuration.searchHistory.limit
);

export const searchHistorySaver = new SearchHistorySaver(
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository
);

export const wordListCreator = new WordListCreator(
  authenticationController,
  wordListRepository
);

export const wordListFinder = new WordListFinder(
  authenticationController,
  wordListRepository
);

export const wordListLister = new WordListLister(
  authenticationController,
  wordListRepository
);

export const wordListUpdater = new WordListUpdater(
  authenticationController,
  wordListRepository
);

export const wordListWordCreator = new WordListWordCreator(
  authenticationController,
  wordListRepository
);

export const wordListWordLister = new WordListWordLister(
  authenticationController,
  wordListRepository
);

export const flashcardWordListLister = new FlashcardWordListLister(
  wordListLister,
  wordListRepository
);

// Jobs

if (isIdleCallbackAvailable()) {
  window.requestIdleCallback(
    () =>
      void (async () => {
        if (await authenticationController.isSignedIn()) {
          await firestoreWordListRepository.migrate();
        }
      })()
  );
}
