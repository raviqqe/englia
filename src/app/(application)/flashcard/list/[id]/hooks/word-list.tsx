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
} from "react";
import { useAsync } from "react-use";
import { type IWordList } from "@/domain";
import { wordListFinder, wordListRepository } from "@/main/client";

interface State {
  list: IWordList | null;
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
    async () => (list ? toFlatArray(wordListRepository.listWords(id)) : null),
    [id, list]
  );

  const [words, setWords] = useState<string[]>([]);

  const next = useCallback(() => {
    const [word, ...restWords] = words;

    if (!word) {
      setWords(shuffle(allWords));
      router.push(`flashcard/list/${id}/success`);
    } else {
      setWords(restWords);
      router.push(`flashcard/list/${id}/word/${encodeURIComponent(word)}`);
    }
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
