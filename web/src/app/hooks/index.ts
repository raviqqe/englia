import { useLocalStorage } from "react-use";

const historyLimit = 10;

export const useSearchHistory = (): {
  words: string[];
  save: (word: string) => void;
} => {
  const [words = [], setWords] = useLocalStorage<string[]>(
    "search-history",
    []
  );

  return {
    words,
    save: (word: string) =>
      setWords(
        [...words.filter((other) => other !== word), word].slice(
          0,
          historyLimit
        )
      ),
  };
};
