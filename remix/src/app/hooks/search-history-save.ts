import configuration from "@dictionary/application/configuration";
import { useTimeout } from "./timeout.js";
import { searchHistorySaver } from "~/main/client/search-history-saver.js";

export const useSearchHistorySave = (word: string): void => {
  useTimeout(
    configuration.searchHistory.saveDelay,
    () => void searchHistorySaver.save(word),
    [word],
  );
};
