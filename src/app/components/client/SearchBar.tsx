"use client";

import classNames from "classnames";
import { useRouter } from "next/navigation";
import { useCallback, useId, useState } from "react";
import { useDebounce } from "react-use";
import styles from "./SearchBar.module.scss.js";
import { useWordSuggestion } from "@/app/hooks.js";
import { sanitizeInput } from "@/app/utilities.js";
import configuration from "@/configuration.json.js";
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
  const words = useWordSuggestion(word);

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
        maxLength={configuration.maxWordLength}
        onChange={(event) => setWord(event.target.value)}
        placeholder="Type in a word"
        size={8}
        type="text"
        value={word}
      />
      <datalist id={listId}>
        {words.map((word) => (
          <option key={word} value={word} />
        ))}
      </datalist>
      <button className={styles.button} type="submit">
        Search
      </button>
    </form>
  );
};
