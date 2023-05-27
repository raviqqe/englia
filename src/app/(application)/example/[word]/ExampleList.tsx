"use client";

import styles from "./ExampleList.module.scss";
import { AiExampleList, AiLoading } from "@/app/components.js";
import { useAutomaticAsyncIterable } from "@/app/hooks.js";
import { clientApiClient } from "@/main/client.js";
import { Suspense, cache, use, useMemo } from "react";

const listVariants = cache(
  (word: string): Promise<string[]> => clientApiClient.listWordVariants(word)
);

const Content = ({
  list,
  word,
}: {
  list: string;
  word: string;
}): JSX.Element => (
  <AiExampleList list={list} words={[word, ...use(listVariants(word))]} />
);

interface Props {
  word: string;
}

export const ExampleList = ({ word }: Props): JSX.Element => {
  // TODO Pass part of speech and definition.
  const iterable = useMemo(
    () => clientApiClient.generateExamples(word, {}),
    [word]
  );
  const { value } = useAutomaticAsyncIterable(iterable);
  const text = value?.join("") ?? "";

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Examples</h2>
      <div className={styles.content}>
        {text ? (
          <Suspense fallback={<AiLoading />}>
            <Content list={text} word={word} />
          </Suspense>
        ) : (
          <AiLoading />
        )}
      </div>
    </div>
  );
};
