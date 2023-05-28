"use client";

import classNames from "classnames";
import { useRouter } from "next/navigation.js";
import { useCallback, useId, useState } from "react";
import { useDebounce } from "react-use";
import styles from "./SearchBar.module.scss";
import { WordSuggestionList } from "./WordSuggestionList.jsx";
import { sanitizeInput } from "@/app/utility.js";
import configuration from "@/configuration.json";
import { normalizeText } from "@/domain.js";

const prefetchDelay = 200;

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
  const [word, setWord] = useState("");

  const createLink = useCallback(
    (word: string): string =>
      basePath +
      (searchParameter ? "?word=" : "/") +
      normalizeText(sanitizeInput(word)).toLowerCase(),
    [basePath, searchParameter]
  );

  useDebounce(
    () => {
      if (word) {
        router.prefetch(createLink(word));
      }
    },
    prefetchDelay,
    [word]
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
        onChange={(event) => setWord(event.target.value)}
        placeholder="Type in a word..."
        required
        size={8}
        spellCheck={true}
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
