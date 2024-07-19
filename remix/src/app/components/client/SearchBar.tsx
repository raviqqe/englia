import configuration from "@dictionary/application/configuration";
import { normalizeText } from "@dictionary/domain";
import { useDebounce } from "@raviqqe/react-hooks";
import classNames from "classnames";
import { startTransition, useCallback, useId, useState } from "react";
import styles from "./SearchBar.module.scss";
import { WordSuggestionList } from "./WordSuggestionList.jsx";
import { sanitizeInput } from "~/app/utility.js";
import { useLocation, useNavigate } from "@remix-run/react";

// TODO Pass down `onSubmit`?
interface Props {
  className?: string;
  basePath: string;
  searchParameter?: boolean;
}

export const SearchBar = ({
  className,
  basePath,
  searchParameter,
}: Props): JSX.Element => {
  const listId = useId();
  const navigate = useNavigate();
  const parameters = new URLSearchParams(useLocation().search);
  const [word, setWord] = useState(
    decodeURIComponent(parameters.get("word") ?? ""),
  );
  const [interacted, setInteracted] = useState(false);

  const createLink = useCallback(
    (word: string): string =>
      basePath +
      (searchParameter ? "?word=" : "/") +
      normalizeText(sanitizeInput(word)).toLocaleLowerCase(),
    [basePath, searchParameter],
  );

  useDebounce(
    () => {
      if (interacted) {
        startTransition(() => {
          navigate(word.trim() ? createLink(word) : basePath);
        });
      }
    },
    configuration.inputPrefetchDelay,
    [basePath, word],
  );

  return (
    <form
      className={classNames(styles.container, className)}
      onSubmit={(event) => {
        event.preventDefault();

        if (normalizeText(word)) {
          navigate(createLink(word));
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
