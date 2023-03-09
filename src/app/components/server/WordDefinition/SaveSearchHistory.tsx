"use client";

import { useAsync } from "react-use";
import { searchHistorySaver } from "@/main/client";

interface IProps {
  word: string;
}

export const SaveSearchHistory = ({ word }: IProps): null => {
  useAsync(async () => searchHistorySaver.save(word), []);

  return null;
};
