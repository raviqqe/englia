import { internalApiClient } from "@/main/client";
import { useState } from "react";
import { useDebounce } from "react-use";

const searchDelay = 500;

export const useWordSuggestion = (word: string): string[] => {
  const [words, setWords] = useState<string[]>([]);

  // TODO Inject a word suggestion handler.
  useDebounce(
    async () => setWords(await internalApiClient.suggestWords(word)),
    searchDelay,
    [word]
  );

  return words;
};
