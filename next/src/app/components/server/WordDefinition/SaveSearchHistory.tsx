"use client";

import { useDebounce } from "react-use";
import configuration from "@dictionary/application/configuration";
import { searchHistorySaver } from "@/main/client/search-history-saver.js";

interface Props {
  word: string;
}

export const SaveSearchHistory = ({ word }: Props): null => {
  useDebounce(
    async () => {
      await searchHistorySaver.save(word);
    },
    configuration.searchHistory.saveDelay,
    [word],
  );

  return null;
};
