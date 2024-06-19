import { authenticationController } from "./authentication-controller.js";
import { localSearchHistoryRepository } from "./local-search-history-repository.js";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository.js";
import { SearchHistorySaver } from "@dictionary/application/application";

export const searchHistorySaver = new SearchHistorySaver(
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
);
