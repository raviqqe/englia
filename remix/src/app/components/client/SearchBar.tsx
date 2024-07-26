import configuration from "@dictionary/application/configuration";
import { normalizeText } from "@dictionary/domain";
import { useDebounce } from "@raviqqe/react-hooks";
import { useLocation } from "@remix-run/react";
import classNames from "classnames";
import { startTransition, useId, useState } from "react";
import styles from "./SearchBar.module.scss";
import { WordSuggestionList } from "./WordSuggestionList.js";

interface Props {
  className?: string;
  onInput?: (word: string) => void;
  onSubmit: (word: string) => void;
}

export const SearchBar = ({
  className,
  onInput,
  onSubmit,
}: Props): JSX.Element => {
  const listId = useId();
  const parameters = new URLSearchParams(useLocation().search);
  const [word, setWord] = useState(
    decodeURIComponent(parameters.get("word") ?? ""),
  );
  const [interacted, setInteracted] = useState(false);

  useDebounce(
    () => {
      if (interacted) {
        startTransition(() => onInput?.(word));
      }
    },
    configuration.inputPrefetchDelay,
    [word],
  );

  return (
    <form
      className={classNames(styles.container, className)}
      onSubmit={(event) => {
        event.preventDefault();

        if (normalizeText(word)) {
          onSubmit(word);
        }
      }}
    >
      <input
        className={styles.input}
        list={listId}
        maxLength={configuration.limit.wordLength}
        onChange={(event) => {
          setWord(event.target.value);
          setInteracted(true);
        }}
        placeholder="Type in a word..."
        required
        size={8}
        spellCheck
        type="search"
        value={word}
      />
      <WordSuggestionList listId={listId} word={word} />
      <button className={styles.button} type="submit">
        Search
      </button>
    </form>
  );
};
