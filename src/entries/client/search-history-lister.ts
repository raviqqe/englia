import { SearchHistoryLister } from "@/application/search-history-lister";
import { authenticationController } from "./authentication-controller";
import { localSearchHistoryRepository } from "./local-search-history-repository";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository";
import { subscriptionChecker } from "./subscription-checker";
import configuration from "@/configuration.json";

export const searchHistoryLister = new SearchHistoryLister(
  subscriptionChecker,
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
  configuration.searchHistory.limit
);
