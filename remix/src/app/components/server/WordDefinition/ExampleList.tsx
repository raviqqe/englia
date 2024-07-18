"use client";

import {
  type Attribute,
  getAttributedDescription,
  parseList,
} from "@dictionary/domain";
import { useMemo } from "react";
import { AiBadge } from "../../AiBadge.jsx";
import { LinkedText } from "../../LinkedText.jsx";
import { Loading } from "../../Loading.jsx";
import { DefinitionComplement } from "./DefinitionComplement.jsx";
import styles from "./ExampleList.module.css";
import { useExample } from "./hooks/example.jsx";
import { useAutomaticAsyncIterable } from "~/app/hooks/async-iterable.js";
import { clientApiClient } from "~/main/client/client-api-client.js";

interface Props {
  attributes: Attribute[];
  word: string;
  partOfSpeech: string;
  description: string;
  variants: string[];
}

export const ExampleList = ({
  attributes,
  word,
  partOfSpeech,
  description,
  variants,
}: Props): JSX.Element | null => {
  const { on } = useExample();
  const iterable = useMemo(
    () =>
      on
        ? clientApiClient.listExamples(word, {
            description: getAttributedDescription(attributes, description),
            partOfSpeech,
          })
        : undefined,
    [on, word, partOfSpeech, attributes, description],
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
