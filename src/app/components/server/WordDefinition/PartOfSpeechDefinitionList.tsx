import { type ComponentType } from "react";
import styles from "./PartOfSpeechDefinitionList.module.scss.js";
import { type PartOfSpeechDefinition } from "@/domain.js";

interface Props {
  actionable?: boolean;
  definitions: PartOfSpeechDefinition[];
  component: ComponentType<{
    actionable?: boolean;
    definition: PartOfSpeechDefinition;
    variants: string[];
    word: string;
  }>;
  variants: string[];
  word: string;
}

export const PartOfSpeechDefinitionList = ({
  actionable,
  definitions,
  component,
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
            variants={variants}
            word={word}
          />
        </li>
      ))}
    </ol>
  ) : null;
};
