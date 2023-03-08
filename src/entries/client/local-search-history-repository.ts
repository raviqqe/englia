import { ISearchHistoryRepository } from "@/infrastructure";
import { LocalSearchHistoryRepository } from "@/infrastructure/local-search-history-repository";
import configuration from "@/configuration.json";

export const localSearchHistoryRepository: ISearchHistoryRepository =
  new LocalSearchHistoryRepository(configuration.searchHistory.limit);
