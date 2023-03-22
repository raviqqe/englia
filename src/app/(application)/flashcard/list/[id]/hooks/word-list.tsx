"use client";

import { toFlatArray } from "@raviqqe/hidash";
import { shuffle } from "lodash-unified";
import { useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useContext,
  useCallback,
  useEffect,
} from "react";
import { useAsync, useSessionStorage } from "react-use";
import { type IWordList } from "@/domain";
import { wordListFinder, wordListRepository } from "@/main/client";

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
    async () => (list ? toFlatArray(wordListRepository.listWords(id)) : null),
    [id, list]
  );

  const [words, setWords] = useSessionStorage<string[]>(id, []);

  const next = useCallback(() => {
    const [word, ...restWords] = words;

    if (!word) {
      setWords(shuffle(allWords));
      router.push(`/list/${id}/success`);
    } else {
      setWords(restWords);
      router.push(`/list/${id}/word/${encodeURIComponent(word)}`);
    }
  }, [router, id, allWords, words, setWords]);

  useEffect(() => {
    if (allWords) {
      setWords(shuffle(allWords));
    }
  }, [allWords]);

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
