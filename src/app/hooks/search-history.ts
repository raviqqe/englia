import { take } from "lodash";
import { useLocalStorage } from "react-use";

const historyLimit = 20;

export const useLocalSearchHistory = (): {
  words: string[];
  save: (word: string) => void;
} => {
  const [words = [], setWords] = useLocalStorage<string[]>(
    "search-history",
    []
  );

  return {
    save: (word: string) =>
      setWords(
        take([word, ...words.filter((other) => other !== word)], historyLimit)
      ),
    words,
  };
};
