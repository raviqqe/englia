"use client";

import { useEffect, useState } from "react";
import { LinkedText } from "../../LinkedText";
import { LoadingText } from "../../LoadingText";
import styles from "./ExampleList.module.scss";
import { useExample } from "./hooks/example";
import { useAutomaticAsyncIterable } from "@/app/hooks";
import { parseList } from "@/domain";
import { internalApiClient } from "@/main/client";
import { Complement } from "./Complement";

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
  const [iterable, setIterable] = useState<AsyncIterable<string> | undefined>();
  const { value } = useAutomaticAsyncIterable(iterable);

  useEffect(() => {
    if (on) {
      setIterable(internalApiClient.generateExamples(word, { definition }));
    }
  }, [on, word, definition]);

  return !on ? null : value ? (
    <Complement title="Quotations">
      <ul className={styles.container}>
        {parseList(value.join("")).map((example, index) => (
          <li className={styles.item} key={index}>
            <LinkedText words={[word, ...variants]}>{example}</LinkedText>
          </li>
        ))}
      </ul>
    </Complement>
  ) : (
    <LoadingText />
  );
};
