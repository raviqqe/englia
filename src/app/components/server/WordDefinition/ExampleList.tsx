"use client";

import { map } from "@raviqqe/hidash";
import { useEffect, useState } from "react";
import { LinkedText } from "../../LinkedText";
import { LoadingText } from "../../LoadingText";
import styles from "./ExampleList.module.scss";
import { useExample } from "./hooks/example";
import { useAutomaticChunkedAsyncIterable } from "@/app/hooks";
import { parseList } from "@/domain";
import { internalApiClient } from "@/main/client";

interface Props {
  word: string;
  definition: string;
  variants: string[];
}

export const ExampleList = ({
  word,
  definition,
  variants,
}: Props): JSX.Element | null => {
  const { on } = useExample();
  const [iterable, setIterable] = useState<
    AsyncIterable<string[]> | undefined
  >();
  const { value } = useAutomaticChunkedAsyncIterable(iterable);

  useEffect(() => {
    if (on) {
      // TODO Use a non-batched version of useAsyncIterable.
      setIterable(
        map(
          internalApiClient.generateExamples(word, { definition }),
          (value) => [value]
        )
      );
    }
  }, [on, word, definition]);

  return !on ? null : value ? (
    <ul className={styles.container}>
      {parseList(value.join("")).map((example, index) => (
        <li className={styles.item} key={index}>
          <LinkedText words={[word, ...variants]}>{example}</LinkedText>
        </li>
      ))}
    </ul>
  ) : (
    <LoadingText />
  );
};
