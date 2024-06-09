"use client";

import { shuffle } from "@raviqqe/loscore";
import { useRouter } from "next/navigation.js";
import {
  createContext,
  type ReactNode,
  use,
  useCallback,
  useMemo,
  useEffect,
} from "react";
import { useSessionStorage } from "react-use";
import { useAsyncMemo } from "@/app/hooks/async-memo.js";
import { type WordList } from "@dictionary/domain";
import { wordListFinder } from "@/main/client/word-list-finder.js";
import { wordListRepository } from "@/main/client/word-list-repository.js";

interface State {
  list: WordList | null;
  start: (() => void) | null;
  next: (() => void) | null;
}

const Context = createContext<State>({
  list: null,
  next: null,
  start: null,
});

export const useWordList = (): State => use(Context);

interface Props {
  id: string;
  children: ReactNode;
}

export const WordListProvider = ({ id, children }: Props): JSX.Element => {
  const router = useRouter();
  const list = useAsyncMemo(() => wordListFinder.find(id), [id]);
  const allWords = useAsyncMemo(
    () => wordListRepository.listAllWords(id),
    [id],
  );

  const [[word, ...restWords], setWords] = useSessionStorage<string[]>(
    "flashcard-" + id,
    [],
  );
  const href = useMemo(
    () =>
      `/flashcard/list/${id}/` +
      (word ? `word/${encodeURIComponent(word)}` : "finish"),
    [id, word],
  );

  useEffect(() => {
    router.prefetch(href);
  }, [href, router]);

  const next = useCallback(() => {
    setWords(word ? restWords : shuffle(allWords ?? []));
    router.push(href);
  }, [router, allWords, word, restWords, setWords, href]);

  const start = useCallback(() => {
    const [word, ...restWords] = shuffle(allWords ?? []);

    if (!word) {
      return;
    }

    setWords(restWords);
    router.push(`/flashcard/list/${id}/word/${encodeURIComponent(word)}`);
  }, [router, id, allWords, setWords]);

  return (
    <Context.Provider
      value={{
        list: list ?? null,
        next,
        start: allWords?.length ? start : null,
      }}
    >
      {children}
    </Context.Provider>
  );
};
