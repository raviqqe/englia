"use client";

import { last } from "lodash";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const listId = "words";
const words = ["apple", "banana", "orange"];

export default () => {
  const path = usePathname();
  const router = useRouter();
  const [word, setWord] = useState(last(path?.split("/")) ?? "");

  useEffect(() => {
    router.prefetch(word);
  }, [word]);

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
        {words.map((word) => (
          <option key={word} value={word} />
        ))}
      </datalist>
      <button type="submit">Search</button>
    </form>
  );
};
