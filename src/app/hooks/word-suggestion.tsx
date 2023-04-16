"use client";

import { useState } from "react";
import { useDebounce } from "react-use";
import { internalApiClient } from "@/main/client";

const searchDelay = 200;

export const useWordSuggestion = (word: string): string[] => {
  const [words, setWords] = useState<string[]>([]);

  useDebounce(
    async () => setWords(await internalApiClient.suggestWords(word)),
    searchDelay,
    [word]
  );

  return words;
};
