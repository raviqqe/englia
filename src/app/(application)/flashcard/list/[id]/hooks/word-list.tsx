"use client";

import { toFlatArray } from "@raviqqe/hidash";
import { shuffle } from "lodash-unified";
import { useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useContext,
  useCallback,
  useState,
  useMemo,
  useEffect,
} from "react";
import { useAsync } from "react-use";
import { type WordList } from "@/domain";
import { wordListFinder, wordListWordLister } from "@/main/client";

interface State {
  list: WordList | null;
  loading: boolean;
  start: (() => void) | null;
  next: (() => void) | null;
  words: string[];
}

const Context = createContext<State>({
  list: null,
  loading: false,
  next: null,
  start: null,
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
    () => toFlatArray(wordListWordLister.list(id)),
    [id]
  );

  const [words, setWords] = useState<string[]>([]);
  const [word, ...restWords] = words;
  const href = useMemo(
    () =>
      `flashcard/list/${id}/` +
      (word ? `word/${encodeURIComponent(word)}` : `finish`),
    [id, word]
  );

  useEffect(() => router.prefetch(href), [href, router]);

  const next = useCallback(() => {
    if (word) {
      setWords(restWords);
    } else {
      setWords(shuffle(allWords));
    }

    router.push(href);
  }, [router, id, allWords, words, setWords]);

  const start = useCallback(() => {
    const [word, ...restWords] = shuffle(allWords);

    if (!word) {
      return;
    }

    setWords(restWords);
    router.push(`flashcard/list/${id}/word/${encodeURIComponent(word)}`);
  }, [router, id, allWords, setWords]);

  return (
    <Context.Provider
      value={{
        list: list ?? null,
        loading,
        next,
        start: allWords?.length ? start : null,
        words,
      }}
    >
      {children}
    </Context.Provider>
  );
};
