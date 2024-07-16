"use client";

import configuration from "@dictionary/application/configuration";
import reactUse from "react-use";
import { searchHistorySaver } from "@/main/client/search-history-saver.js";

const { useDebounce } = reactUse;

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
