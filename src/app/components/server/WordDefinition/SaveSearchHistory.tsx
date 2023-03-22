"use client";

import { useAsync } from "react-use";
import { searchHistorySaver } from "@/main/client";

interface Props {
  word: string;
}

export const SaveSearchHistory = ({ word }: Props): null => {
  useAsync(async () => searchHistorySaver.save(word), []);

  return null;
};
