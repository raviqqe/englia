"use client";

import { normalizeText } from "@/domain";
import Fuse from "fuse.js";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { useAsync, useDebounce } from "react-use";
import styles from "./SearchBar.module.scss";

const prefetchDelay = 200;
const searchDelay = 500;

export default () => {
  const listId = useId();
  const router = useRouter();
  const [word, setWord] = useState("");

  useDebounce(
    () => {
      router.prefetch(word);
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
        router.push(normalizeText(word));
      }}
    >
      <input
        className={styles.input}
        list={listId}
        type="text"
        placeholder="Type in a word..."
        autoFocus={true}
        value={word}
        onChange={(event) => setWord(event.target.value)}
      />
      <datalist id={listId}>
        {words?.map((word) => (
          <option key={word} value={word} />
        ))}
      </datalist>
      <button className={styles.button} type="submit">
        Search
      </button>
    </form>
  );
};
