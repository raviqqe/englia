"use client";

import { map } from "@raviqqe/hidash";
import classNames from "classnames/bind";
import { useEffect, useState } from "react";
import { LinkedText } from "../../LinkedText";
import styles from "./ExampleList.module.scss";
import { useExample } from "./hooks/example";
import { useAutomaticAsyncIterable } from "@/app/hooks";
import { parseList } from "@/domain";
import { internalApiClient } from "@/main/client";

const classes = classNames.bind(styles);

interface Props {
  word: string;
  definition: string;
  variants: string[];
}

export const ExampleList = ({ word, variants }: Props): JSX.Element | null => {
  const { on } = useExample();
  const [iterable, setIterable] = useState<
    AsyncIterable<string[]> | undefined
  >();
  const { value } = useAutomaticAsyncIterable(iterable);

  useEffect(() => {
    if (on) {
      // TODO Use a non-batched version of useAsyncIterable.
      setIterable(
        map(internalApiClient.generateExamples(word, null), (value) => [value])
      );
    }
  }, [on, word]);

  return on && value ? (
    <ul className={classes("container", { on })}>
      {parseList(value.join("")).map((example, index) => (
        <li className={styles.item} key={index}>
          <LinkedText words={[word, ...variants]}>{example}</LinkedText>
        </li>
      ))}
    </ul>
  ) : null;
};
