"use client";

import Fuse from "fuse.js";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { useAsync, useDebounce } from "react-use";
import styles from "./SearchBar.module.scss";
import { normalizeText } from "@/domain";

const prefetchDelay = 200;
const searchDelay = 500;

const createLink = (word: string): string =>
  `/search/${normalizeText(word).toLowerCase()}`;

interface IProps {
  autoFocus: boolean;
}

export const SearchBar = ({ autoFocus }: IProps): JSX.Element => {
  const listId = useId();
  const router = useRouter();
  const [word, setWord] = useState("");

  useDebounce(
    () => {
      router.prefetch(createLink(word));
    },
    prefetchDelay,
    [word]
  );

  const { value: fuse } = useAsync(async () => {
    const words = await (await fetch("/words.txt")).text();

    return new Fuse(
      words
        .split("\n")
        .map((word) => normalizeText(word))
        .filter(Boolean)
    );
  }, []);

  const [words, setWords] = useState<string[]>([]);

  useDebounce(
    () =>
      setWords(
        fuse?.search(normalizeText(word)).map((result) => result.item) ?? []
      ),
    searchDelay,
    [fuse, word]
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
        autoFocus={autoFocus}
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
