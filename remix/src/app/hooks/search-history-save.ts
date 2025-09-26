"use client";

import configuration from "@dictionary/application/configuration";
import { useDebounce } from "@raviqqe/react-hooks";
import { searchHistorySaver } from "~/main/client/search-history-saver.js";

export const useSearchHistorySave = (word: string): void => {
  useDebounce(
    configuration.searchHistory.saveDelay,
    () => void searchHistorySaver.save(word),
    [word],
  );
};
