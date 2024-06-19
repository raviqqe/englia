import { LocalSearchHistoryRepository } from "@dictionary/application/infrastructure";
import { type SearchHistoryRepository } from "@dictionary/application/infrastructure";
import configuration from "@/configuration.json";

export const localSearchHistoryRepository: SearchHistoryRepository =
  new LocalSearchHistoryRepository(configuration.searchHistory.limit);
