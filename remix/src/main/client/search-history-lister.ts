import { SearchHistoryLister } from "@dictionary/application/application";
import configuration from "@dictionary/application/configuration";
import { authenticationController } from "./authentication-controller.js";
import { localSearchHistoryRepository } from "./local-search-history-repository.js";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository.js";

export const searchHistoryLister = new SearchHistoryLister(
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
  configuration.searchHistory.limit,
);
