"use client";

import { useDebounce } from "react-use";
import { searchHistorySaver } from "@/main/client.js";

const delay = 1000;

interface Props {
  word: string;
}

export const SaveSearchHistory = ({ word }: Props): null => {
  useDebounce(
    async () => {
      await searchHistorySaver.save(word);
    },
    delay,
    [word]
  );

  return null;
};
