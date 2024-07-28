import { SearchHistoryLister } from "@dictionary/application/application";
import * as configuration from "@dictionary/application/configuration";
import { authenticationController } from "./authentication-controller.js";
import { localSearchHistoryRepository } from "./local-search-history-repository.js";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository.js";
import { subscriptionChecker } from "./subscription-checker.js";

export const searchHistoryLister = new SearchHistoryLister(
  subscriptionChecker,
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
  configuration.searchHistory.limit,
);
