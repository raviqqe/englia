import configuration from "@dictionary/application/configuration";
import { useDebounce } from "@raviqqe/react-hooks";
import { searchHistorySaver } from "~/main/client/search-history-saver.js";

export const useSearchHistorySave = (word: string): void => {
  useDebounce(
    () => void searchHistorySaver.save(word),
    configuration.searchHistory.saveDelay,
    [word],
  );
};
