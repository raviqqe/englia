import configuration from "@/configuration.json";
import { LocalSearchHistoryRepository } from "@/infrastructure/local-search-history-repository.js";
import { type SearchHistoryRepository } from "@/infrastructure.js";

export const localSearchHistoryRepository: SearchHistoryRepository =
  new LocalSearchHistoryRepository(configuration.searchHistory.limit);
