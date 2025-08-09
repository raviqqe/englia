import {
  type Attribute,
  getAttributedDescription,
  parseList,
} from "@dictionary/domain";
import { useAutomaticAsyncIterable } from "@raviqqe/react-hooks";
import { type JSX, useMemo } from "react";
import { clientApiClient } from "~/main/client/client-api-client.js";
import { AiBadge } from "../AiBadge.js";
import { LinkedText } from "../LinkedText.js";
import { Loading } from "../Loading.js";
import { DefinitionComplement } from "./DefinitionComplement.js";
import styles from "./ExampleList.module.css";
import { useExample } from "./hooks/example.js";

interface Props {
  attributes: Attribute[];
  description: string;
  partOfSpeech: string;
  variants: string[];
  word: string;
}

export const ExampleList = ({
  attributes,
  description,
  partOfSpeech,
  variants,
  word,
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
            // biome-ignore lint/suspicious/noArrayIndexKey: No available key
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
