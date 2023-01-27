import { useLocalStorage } from "react-use";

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
    save: (word: string) => setWords([...words, word]),
  };
};
