import { type WordList } from "@dictionary/domain";
import { shuffle } from "@raviqqe/loscore";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
} from "react";
import { useNavigate } from "react-router";
import { useSessionStorage } from "react-use";
import { useAsyncMemo } from "~/app/hooks/async-memo.js";
import { wordListFinder } from "~/main/client/word-list-finder.js";
import { wordListRepository } from "~/main/client/word-list-repository.js";

interface State {
  list: WordList | null;
  next: (() => Promise<void>) | null;
  start: (() => Promise<void>) | null;
}

const Context = createContext<State>({
  list: null,
  next: null,
  start: null,
});

export const useWordList = (): State => useContext(Context);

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

  const next = useCallback(async () => {
    setWords(word ? restWords : shuffle(allWords ?? []));
    await navigate(href);
  }, [allWords, word, restWords, setWords, href, navigate]);

  const start = useCallback(async () => {
    const [word, ...restWords] = shuffle(allWords ?? []);

    if (!word) {
      return;
    }

    setWords(restWords);
    await navigate(`/flashcard/list/${id}/word/${encodeURIComponent(word)}`);
  }, [id, allWords, setWords, navigate]);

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
