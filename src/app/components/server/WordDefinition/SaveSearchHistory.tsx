"use client";

import { useAsync } from "react-use";
import { searchHistorySaver } from "@/entries/client/search-history-saver";

interface IProps {
  word: string;
}

export const SaveSearchHistory = ({ word }: IProps): null => {
  useAsync(async () => searchHistorySaver.save(word), []);

  return null;
};
