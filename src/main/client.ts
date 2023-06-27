import { authenticationController } from "./client/authentication-controller.js";
import { clientApiClient } from "./client/client-api-client.js";
import { firebaseApp } from "./client/firebase-app.js";
import { firebaseAuth } from "./client/firebase-auth.js";
import { localSearchHistoryRepository } from "./client/local-search-history-repository.js";
import { remoteSearchHistoryRepository } from "./client/remote-search-history-repository.js";
import { AccountDeleter } from "@/application/account-deleter.js";
import { FlashcardWordListLister } from "@/application/flashcard-word-list-lister.js";
import { SearchHistoryLister } from "@/application/search-history-lister.js";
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
import configuration from "@/configuration.json";
import { BrowserPurchaseController } from "@/infrastructure/browser-purchase-controller.js";
import { CachedWordListRepository } from "@/infrastructure/cached-word-list-repository.js";
import { type CurrentUserRepository } from "@/infrastructure/current-user-repository.js";
import { FirestoreCurrentUserRepository } from "@/infrastructure/firebase/firestore-current-user-repository.js";
import { FirestoreWordListRepository } from "@/infrastructure/firebase/firestore-word-list-repository.js";
import { GooglePlayPurchaseCancellationController } from "@/infrastructure/google-play-purchase-cancellation-controller.js";
import { type PurchaseController } from "@/infrastructure/purchase-controller.js";
import { SentryErrorReporter } from "@/infrastructure/sentry-error-reporter.js";
import { type ErrorReporter } from "@/infrastructure.js";

// Infrastructure

export const errorReporter: ErrorReporter = new SentryErrorReporter();

export const purchaseController: PurchaseController =
  new BrowserPurchaseController(
    configuration.googlePlay.serviceUrl,
    configuration.googlePlay.subscriptionId,
    clientApiClient,
    new GooglePlayPurchaseCancellationController(
      configuration.googlePlay.packageName,
      configuration.googlePlay.subscriptionId
    ),
    errorReporter
  );

const currentUserRepository: CurrentUserRepository =
  new FirestoreCurrentUserRepository(firebaseApp, firebaseAuth);

export const wordListRepository = new CachedWordListRepository(
  new FirestoreWordListRepository(
    firebaseApp,
    firebaseAuth,
    configuration.wordList.listBatchSize,
    configuration.wordList.wordBatchSize
  )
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

const cachedRepositories = [remoteSearchHistoryRepository, wordListRepository];

export const signInHandler = new SignInHandler(
  authenticationController,
  cachedRepositories
);

export const signOutHandler = new SignOutHandler(
  authenticationController,
  cachedRepositories
);

export const searchHistoryLister = new SearchHistoryLister(
  subscriptionChecker,
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
  configuration.searchHistory.limit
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
