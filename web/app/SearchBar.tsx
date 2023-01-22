"use client";

import Fuse from "fuse.js";
import { last } from "lodash";
import { usePathname, useRouter } from "next/navigation";
import { useDeferredValue, useMemo, useState } from "react";
import { useAsync, useDebounce } from "react-use";

const maxWordCount = 8;
const listId = "words";
const prefetchDelay = 100;

export default () => {
  const path = usePathname();
  const router = useRouter();
  const [word, setWord] = useState(last(path?.split("/")) ?? "");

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
        .map((word) => word.trim())
        .filter(Boolean)
    );
  });

  const words = useDeferredValue(
    useMemo(
      () =>
        fuse
          ?.search(word)
          .map((result) => result.item)
          .slice(maxWordCount) ?? [],
      [fuse, word]
    )
  );

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push(word);
      }}
    >
      <input
        list={listId}
        type="text"
        autoFocus={true}
        value={word}
        onChange={(event) => setWord(event.target.value.replace(/\s/g, ""))}
      />
      <datalist id={listId}>
        {words?.map((word) => (
          <option key={word} value={word} />
        ))}
      </datalist>
      <button type="submit">Search</button>
    </form>
  );
};
