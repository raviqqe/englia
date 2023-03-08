"use client";

import { searchHistorySaver } from "@/entries/client/search-history-saver";
import { useAsync } from "react-use";

interface IProps {
  word: string;
}

export const SaveSearchHistory = ({ word }: IProps): null => {
  useAsync(async () => searchHistorySaver.save(word), []);

  return null;
};
