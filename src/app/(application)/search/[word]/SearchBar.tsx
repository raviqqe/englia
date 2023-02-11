"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { useAsync, useDebounce } from "react-use";
import styles from "./SearchBar.module.scss";
import { normalizeText } from "@/domain";
import { useApplication } from "@/app/hooks";

const prefetchDelay = 200;
const searchDelay = 500;

const createLink = (word: string): string =>
  `/search/${normalizeText(word).toLowerCase()}`;

export const SearchBar = (): JSX.Element => {
  const listId = useId();
  const router = useRouter();
  const application = useApplication();
  const [word, setWord] = useState("");

  useDebounce(
    () => {
      router.prefetch(createLink(word));
    },
    prefetchDelay,
    [word]
  );

  const [words, setWords] = useState<string[]>([]);

  useDebounce(
    async () =>
      setWords(
        (await application?.internalApiClient.suggestWords(
          normalizeText(word)
        )) ?? []
      ),
    searchDelay,
    [application, word]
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
        list={listId}
        onChange={(event) => setWord(event.target.value)}
        placeholder="Type in a word"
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
