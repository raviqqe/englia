import * as configuration from "@dictionary/application/configuration";
import {
  LocalSearchHistoryRepository,
  type SearchHistoryRepository,
} from "@dictionary/application/infrastructure";

export const localSearchHistoryRepository: SearchHistoryRepository =
  new LocalSearchHistoryRepository(configuration.searchHistory.limit);
