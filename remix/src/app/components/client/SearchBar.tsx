import configuration from "@dictionary/application/configuration";
import { normalizeText } from "@dictionary/domain";
import classNames from "classnames";
import { type JSX, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { sanitizeInput } from "~/app/utility.js";
import styles from "./SearchBar.module.css";
import { WordSuggestionList } from "./WordSuggestionList.js";

const normalizeWord = (word: string): string =>
  normalizeText(sanitizeInput(word)).toLocaleLowerCase();

interface Props {
  className?: string;
  onSubmit: (word: string) => void;
}

export const SearchBar = ({ className, onSubmit }: Props): JSX.Element => {
  // TODO Use `useId`. https://github.com/gatsbyjs/gatsby/issues/36956
  const listId = "search-bar-list";
  const parameters = new URLSearchParams(useLocation().search);
  const [word, setWord] = useState(
    decodeURIComponent(parameters.get("word") ?? ""),
  );
  const interacted = useRef<boolean>(false);
  const submit = (word: string) => onSubmit(normalizeWord(word));

  useEffect(() => {
    if (interacted.current) {
      submit(word);
    }
  }, [word]);

  return (
    <form
      className={classNames(styles.root, className)}
      onSubmit={(event) => {
        event.preventDefault();

        if (normalizeText(word)) {
          submit(word);
        }
      }}
    >
      <input
        auto capitalize="off"
        className={styles.input}
        list={listId}
        maxLength={configuration.limit.wordLength}
        onChange={(event) => {
          setWord(event.target.value);
          interacted.current = true;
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
