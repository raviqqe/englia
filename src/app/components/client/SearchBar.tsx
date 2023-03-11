"use client";

import { useRouter } from "next/navigation";
import { useCallback, useId, useState } from "react";
import { useDebounce } from "react-use";
import styles from "./SearchBar.module.scss";
import { sanitizeInput } from "@/app/utilities";
import { normalizeText } from "@/domain";
import { internalApiClient } from "@/main/client";
import configuration from "@/configuration.json";

const prefetchDelay = 200;
const searchDelay = 500;

interface IProps {
  basePath: string;
}

export const SearchBar = ({ basePath }: IProps): JSX.Element => {
  const listId = useId();
  const router = useRouter();
  const [word, setWord] = useState("");

  const createLink = useCallback(
    (word: string): string =>
      basePath + "/" + normalizeText(sanitizeInput(word)).toLowerCase(),
    [basePath]
  );

  useDebounce(
    () => {
      router.prefetch(createLink(word));
    },
    prefetchDelay,
    [word]
  );

  const [words, setWords] = useState<string[]>([]);

  // TODO Inject a word suggestion handler.
  useDebounce(
    async () => setWords(await internalApiClient.suggestWords(word)),
    searchDelay,
    [word]
  );

  return (
    <form
      className={styles.container}
      onSubmit={(event) => {
        event.preventDefault();

        if (normalizeText(word)) {
          router.push(createLink(word));
        }
      }}
    >
      <input
        className={styles.input}
        maxLength={configuration.maxWordLength}
        list={listId}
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
