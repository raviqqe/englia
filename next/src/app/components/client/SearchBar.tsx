"use client";

import * as configuration from "@dictionary/application/configuration";
import { normalizeText } from "@dictionary/domain";
import { useDebounce } from "@raviqqe/react-hooks";
import classNames from "classnames";
import { useParams, useRouter } from "next/navigation.js";
import { startTransition, useCallback, useId, useState } from "react";
import styles from "./SearchBar.module.css";
import { WordSuggestionList } from "./WordSuggestionList.jsx";
import { decodeParameters, sanitizeInput } from "@/app/utility.js";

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
  const router = useRouter();
  const { word: defaultWord = "" } = decodeParameters(useParams());
  const [word, setWord] = useState(decodeURIComponent(defaultWord));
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
          router.push(word.trim() ? createLink(word) : basePath);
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
          router.push(createLink(word));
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
