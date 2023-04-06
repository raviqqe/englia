import { isIdleCallbackAvailable } from "@/app/utilities";
import { AccountDeleter } from "@/application/account-deleter";
import { FlashcardWordListLister } from "@/application/flashcard-word-list-lister";
import { SearchHistoryLister } from "@/application/search-history-lister";
import { SearchHistorySaver } from "@/application/search-history-saver";
import { SignInHandler } from "@/application/sign-in-handler";
import { SignOutHandler } from "@/application/sign-out-handler";
import { SubscriptionAvailabilityChecker } from "@/application/subscription-availability-checker";
import { SubscriptionChecker } from "@/application/subscription-checker";
import { WordListCreator } from "@/application/word-list-creator";
import { WordListFinder } from "@/application/word-list-finder";
import { WordListLister } from "@/application/word-list-lister";
import { WordListUpdater } from "@/application/word-list-updater";
import { WordListWordCreator } from "@/application/word-list-word-creator";
import { WordListWordLister } from "@/application/word-list-word-lister";
import configuration from "@/configuration.json";
import {
  type Clearable,
  type ErrorReporter,
  type SearchHistoryRepository,
} from "@/infrastructure";
import { BrowserPurchaseController } from "@/infrastructure/browser-purchase-controller";
import { CachedSearchHistoryRepository } from "@/infrastructure/cached-search-history-repository";
import { CachedWordListRepository } from "@/infrastructure/cached-word-list-repository";
import { type CurrentUserRepository } from "@/infrastructure/current-user-repository";
import { FirebaseAuthenticationController } from "@/infrastructure/firebase/firebase-authentication-controller";
import { FirebaseInitializer } from "@/infrastructure/firebase/firebase-initializer";
import { FirestoreCurrentUserRepository } from "@/infrastructure/firebase/firestore-current-user-repository";
import { FirestoreSearchHistoryRepository } from "@/infrastructure/firebase/firestore-search-history-repository";
import { FirestoreWordListRepository } from "@/infrastructure/firebase/firestore-word-list-repository";
import { GooglePlayPurchaseCancellationController } from "@/infrastructure/google-play-purchase-cancellation-controller";
import { InternalApiClient } from "@/infrastructure/internal-api-client";
import { LocalSearchHistoryRepository } from "@/infrastructure/local-search-history-repository";
import { type PurchaseController } from "@/infrastructure/purchase-controller";
import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter";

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

const remoteSearchHistoryRepository: SearchHistoryRepository & Clearable =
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

const userDataClearables = [remoteSearchHistoryRepository, wordListRepository];

export const signInHandler = new SignInHandler(
  authenticationController,
  userDataClearables
);

export const signOutHandler = new SignOutHandler(
  authenticationController,
  userDataClearables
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
  subscriptionChecker,
  wordListRepository,
  configuration.wordList.limit
);

export const wordListFinder = new WordListFinder(
  authenticationController,
  wordListRepository
);

export const wordListLister = new WordListLister(
  authenticationController,
  subscriptionChecker,
  wordListRepository,
  configuration.wordList.limit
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
