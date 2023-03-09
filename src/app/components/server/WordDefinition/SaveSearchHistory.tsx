"use client";

import { useAsync } from "react-use";
import { searchHistorySaver } from "@/entries/client";

interface IProps {
  word: string;
}

export const SaveSearchHistory = ({ word }: IProps): null => {
  useAsync(async () => searchHistorySaver.save(word), []);

  return null;
};
