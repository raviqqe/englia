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
        [...words.filter((other) => other !== word), word].slice(
          0,
          historyLimit
        )
      ),
    words,
  };
};
