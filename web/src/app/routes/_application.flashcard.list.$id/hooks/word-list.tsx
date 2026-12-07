import type { WordList } from "@dictionary/domain";
import { useLocalStorage } from "@mantine/hooks";
import { shuffle } from "@raviqqe/loscore";
import { useAsyncMemo } from "@raviqqe/react-hooks";
import {
  createContext,
  type JSX,
  type ReactNode,
  use,
  useCallback,
  useMemo,
} from "react";
import { useNavigate } from "react-router";
import { wordListFinder } from "~/main/client/word-list-finder.js";
import { wordListRepository } from "~/main/client/word-list-repository.js";

interface State {
  list: WordList | null;
  next: (() => void) | null;
  start: (() => void) | null;
}

const Context = createContext<State>({
  list: null,
  next: null,
  start: null,
});

export const useWordList = (): State => use(Context);

interface Props {
  children: ReactNode;
  id: string;
}

export const WordListProvider = ({ children, id }: Props): JSX.Element => {
  const navigate = useNavigate();
  const list = useAsyncMemo(() => wordListFinder.find(id), [id]);
  const allWords = useAsyncMemo(
    () => wordListRepository.listAllWords(id),
    [id],
  );

  const [words, setWords] = useLocalStorage<string[]>({
    defaultValue: [],
    key: `flashcard-${id}`,
  });
  const word = words[0];
  const href = useMemo(
    () =>
      `/flashcard/list/${id}/` +
      (word ? `word/${encodeURIComponent(word)}` : "finish"),
    [id, word],
  );

  const next = useCallback(async () => {
    setWords(words[0] ? words.slice(1) : shuffle(allWords ?? []));
    await navigate(href);
  }, [allWords, words, setWords, href, navigate]);

  const start = useCallback(async () => {
    const [word, ...words] = shuffle(allWords ?? []);

    if (!word) {
      return;
    }

    setWords(words);
    await navigate(`/flashcard/list/${id}/word/${encodeURIComponent(word)}`);
  }, [id, allWords, setWords, navigate]);

  return (
    <Context
      value={{
        list: list ?? null,
        next,
        start: allWords?.length ? start : null,
      }}
    >
      {children}
    </Context>
  );
};
