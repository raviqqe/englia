import configuration from "@dictionary/application/configuration";
import { LocalSearchHistoryRepository } from "@dictionary/application/infrastructure";
import { type SearchHistoryRepository } from "@dictionary/application/infrastructure";

export const localSearchHistoryRepository: SearchHistoryRepository =
  new LocalSearchHistoryRepository(configuration.searchHistory.limit);
