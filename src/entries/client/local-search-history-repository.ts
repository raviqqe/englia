import configuration from "@/configuration.json";
import { type ISearchHistoryRepository } from "@/infrastructure";
import { LocalSearchHistoryRepository } from "@/infrastructure/local-search-history-repository";

export const localSearchHistoryRepository: ISearchHistoryRepository =
  new LocalSearchHistoryRepository(configuration.searchHistory.limit);
