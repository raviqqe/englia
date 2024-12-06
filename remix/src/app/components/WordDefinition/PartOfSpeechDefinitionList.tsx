import { type PartOfSpeechDefinition } from "@dictionary/domain";
import { type ComponentType, type JSX } from "react";
import styles from "./PartOfSpeechDefinitionList.module.css";

interface Props {
  actionable?: boolean;
  component: ComponentType<{
    actionable?: boolean;
    definition: PartOfSpeechDefinition;
    partOfSpeech: string;
    variants: string[];
    word: string;
  }>;
  definitions: PartOfSpeechDefinition[];
  partOfSpeech: string;
  variants: string[];
  word: string;
}

export const PartOfSpeechDefinitionList = ({
  actionable,
  component,
  definitions,
  partOfSpeech,
  variants,
  word,
}: Props): JSX.Element | null => {
  const Component = component;

  return definitions.length ? (
    <ol className={styles.container}>
      {definitions.map((definition) => (
        <li className={styles.definition} key={definition.description}>
          <Component
            actionable={actionable}
            definition={definition}
            partOfSpeech={partOfSpeech}
            variants={variants}
            word={word}
          />
        </li>
      ))}
    </ol>
  ) : null;
};
