import { takeRight } from "lodash";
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
        takeRight(
          [...words.filter((other) => other !== word), word],
          historyLimit
        )
      ),
    words,
  };
};
