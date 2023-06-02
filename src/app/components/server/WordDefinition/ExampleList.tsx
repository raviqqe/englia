"use client";

import { useMemo } from "react";
import { AiBadge } from "../../AiBadge.jsx";
import { LinkedText } from "../../LinkedText.jsx";
import { Loading } from "../../Loading.jsx";
import { DefinitionComplement } from "./DefinitionComplement.jsx";
import styles from "./ExampleList.module.scss";
import { useExample } from "./hooks/example.jsx";
import { useAutomaticAsyncIterable } from "@/app/hooks.js";
import { parseList } from "@/domain.js";
import { clientApiClient } from "@/main/client.js";

interface Props {
  word: string;
  partOfSpeech: string;
  description: string;
  variants: string[];
}

export const ExampleList = ({
  word,
  partOfSpeech,
  description,
  variants,
}: Props): JSX.Element | null => {
  const { on } = useExample();
  const iterable = useMemo(
    () =>
      on
        ? clientApiClient.listExamples(word, { description, partOfSpeech })
        : undefined,
    [on, word, partOfSpeech, description]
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
