"use client";

import { useAsync } from "react-use";
import { searchHistorySaver } from "@/main/client.js";

interface Props {
  word: string;
}

export const SaveSearchHistory = ({ word }: Props): null => {
  useAsync(async () => searchHistorySaver.save(word), []);

  return null;
};
