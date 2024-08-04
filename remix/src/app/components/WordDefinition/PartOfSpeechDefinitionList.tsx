import { type PartOfSpeechDefinition } from "@dictionary/domain";
import { type ComponentType } from "react";
import styles from "./PartOfSpeechDefinitionList.module.scss";

interface Props {
  actionable?: boolean;
  definitions: PartOfSpeechDefinition[];
  component: ComponentType<{
    actionable?: boolean;
    definition: PartOfSpeechDefinition;
    variants: string[];
    word: string;
    partOfSpeech: string;
  }>;
  variants: string[];
  word: string;
  partOfSpeech: string;
}

export const PartOfSpeechDefinitionList = ({
  actionable,
  definitions,
  component,
  variants,
  word,
  partOfSpeech,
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
