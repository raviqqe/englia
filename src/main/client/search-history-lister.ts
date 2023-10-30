import { authenticationController } from "./authentication-controller.js";
import { localSearchHistoryRepository } from "./local-search-history-repository.js";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository.js";
import { subscriptionChecker } from "./subscription-checker.js";
import { SearchHistoryLister } from "@/application/search-history-lister.js";
import configuration from "@/configuration.json";

export const searchHistoryLister = new SearchHistoryLister(
  subscriptionChecker,
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
  configuration.searchHistory.limit,
);
