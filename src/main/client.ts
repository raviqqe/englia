import { authenticationController } from "./client/authentication-controller.js";
import { cachedRepositories } from "./client/cache-repositories.js";
import { localSearchHistoryRepository } from "./client/local-search-history-repository.js";
import { remoteSearchHistoryRepository } from "./client/remote-search-history-repository.js";
import { subscriptionChecker } from "./client/subscription-checker.js";
import { wordListRepository } from "./client/word-list-repository.js";
import { AccountDeleter } from "@/application/account-deleter.js";
import { FlashcardWordListLister } from "@/application/flashcard-word-list-lister.js";
import { SearchHistoryLister } from "@/application/search-history-lister.js";
import { SignOutHandler } from "@/application/sign-out-handler.js";
import { WordListCreator } from "@/application/word-list-creator.js";
import { WordListFinder } from "@/application/word-list-finder.js";
import { WordListLister } from "@/application/word-list-lister.js";
import { WordListUpdater } from "@/application/word-list-updater.js";
import { WordListWordCreator } from "@/application/word-list-word-creator.js";
import { WordListWordLister } from "@/application/word-list-word-lister.js";
import configuration from "@/configuration.json";

// Application

export const accountDeleter = new AccountDeleter(
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository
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
