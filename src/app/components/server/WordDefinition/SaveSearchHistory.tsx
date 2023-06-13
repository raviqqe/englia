"use client";

import { useDebounce } from "react-use";
import { searchHistorySaver } from "@/main/client.js";
import configuration from "@/configuration.json";

interface Props {
  word: string;
}

export const SaveSearchHistory = ({ word }: Props): null => {
  useDebounce(
    async () => {
      await searchHistorySaver.save(word);
    },
    configuration.searchHistory.saveDelay,
    [word]
  );

  return null;
};
