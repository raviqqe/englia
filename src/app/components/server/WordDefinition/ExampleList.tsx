"use client";

import { useMemo } from "react";
import { AiBadge } from "../../AiBadge";
import { LinkedText } from "../../LinkedText";
import { Loading } from "../../Loading";
import { DefinitionComplement } from "./DefinitionComplement";
import styles from "./ExampleList.module.scss";
import { useExample } from "./hooks/example";
import { useAutomaticAsyncIterable } from "@/app/hooks";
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
  const iterable = useMemo(
    () =>
      on ? internalApiClient.generateExamples(word, { definition }) : undefined,
    [on, word, definition]
  );
  const { value } = useAutomaticAsyncIterable(iterable);

  return on ? (
    <DefinitionComplement badge={<AiBadge />} title="Examples">
      {value ? (
        <ul className={styles.list}>
          {parseList(value.join("")).map((example, index) => (
            <li className={styles.item} key={index}>
              <LinkedText words={[word, ...variants]}>{example}</LinkedText>
            </li>
          ))}
        </ul>
      ) : (
        <Loading />
      )}
    </DefinitionComplement>
  ) : null;
};
