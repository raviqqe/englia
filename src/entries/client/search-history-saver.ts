import { SearchHistorySaver } from "@/application/search-history-saver";
import { authenticationController } from "./authentication-controller";
import { localSearchHistoryRepository } from "./local-search-history-repository";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository";

export const searchHistorySaver = new SearchHistorySaver(
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository
);
