"use client";

import { IWordList } from "@/domain";
import { wordListFinder, wordListRepository } from "@/main/client";
import { asyncChunkArray } from "@raviqqe/hidash";
import { shuffle } from "lodash-unified";
import { useRouter } from "next/navigation";
import { createContext, type ReactNode, useContext, useCallback } from "react";
import { useAsync, useSessionStorage } from "react-use";

interface State {
  list: IWordList | null;
  loading: boolean;
  next: () => void;
  words: string[];
}

const Context = createContext<State>({
  list: null,
  loading: false,
  next: () => {
    // Do nothing.
  },
  words: [],
});

export const useWordList = (): State => useContext(Context);

interface Props {
  id: string;
  children: ReactNode;
}

export const WordListProvider = ({ id, children }: Props): JSX.Element => {
  const router = useRouter();
  const { value: list } = useAsync(() => wordListFinder.find(id), [id]);
  const { value: allWords, loading } = useAsync(
    () => asyncChunkArray(wordListRepository.listWords(id)),
    [id]
  );

  const [words, setWords] = useSessionStorage<string[]>(id, []);
  const next = useCallback(() => {
    const [word, ...restWords] = words;

    if (!word) {
      setWords(shuffle(allWords));
    } else {
      setWords(restWords);

      router.push(
        `/list/${id}/` +
          (words[0] ? `word/${encodeURIComponent(word)}` : `success`)
      );
    }
  }, [router, allWords, words]);

  return (
    <Context.Provider
      value={{
        list: list ?? null,
        loading,
        next,
        words: [],
      }}
    >
      {children}
    </Context.Provider>
  );
};
