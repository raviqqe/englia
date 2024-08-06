import configuration from "@dictionary/application/configuration";
import { normalizeText } from "@dictionary/domain";
import { useDebounce } from "@raviqqe/react-hooks";
import { useLocation } from "@remix-run/react";
import classNames from "classnames";
import { startTransition, useMemo, useState } from "react";
import styles from "./SearchBar.module.css";
import { WordSuggestionList } from "./WordSuggestionList.js";
import { sanitizeInput } from "~/app/utility.js";

const normalizeWord = (word: string): string =>
  normalizeText(sanitizeInput(word)).toLocaleLowerCase();

interface Props {
  className?: string;
  onSubmit: (word: string) => void;
}

export const SearchBar = ({ className, onSubmit }: Props): JSX.Element => {
  // TODO Use `useId`. https://github.com/gatsbyjs/gatsby/issues/36956
  const listId = useMemo(() => Date.now().toString(), []);
  const parameters = new URLSearchParams(useLocation().search);
  const [word, setWord] = useState(
    decodeURIComponent(parameters.get("word") ?? ""),
  );
  const [interacted, setInteracted] = useState(false);
  const handleSubmit = (word: string): void => onSubmit(normalizeWord(word));

  useDebounce(
    () => {
      if (interacted) {
        startTransition(() => handleSubmit(word));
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
          handleSubmit(word);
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
