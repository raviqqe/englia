"use client";

import classNames from "classnames";
import { useRouter } from "next/navigation";
import { useCallback, useId, useState } from "react";
import { useDebounce } from "react-use";
import styles from "./SearchBar.module.scss";
import { useApplication } from "@/app/hooks";
import { sanitizeInput } from "@/app/utilities";
import { normalizeText } from "@/domain";

const prefetchDelay = 200;
const searchDelay = 500;

interface IProps {
  basePath: string;
  className?: string;
}

export const SearchBar = ({ basePath, className }: IProps): JSX.Element => {
  const listId = useId();
  const router = useRouter();
  const application = useApplication();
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
    async () =>
      setWords((await application?.internalApiClient.suggestWords(word)) ?? []),
    searchDelay,
    [application, word]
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
