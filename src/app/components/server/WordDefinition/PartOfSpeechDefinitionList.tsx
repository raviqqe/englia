import { type ComponentType } from "react";
import styles from "./PartOfSpeechDefinitionList.module.scss";
import { type PartOfSpeechDefinition } from "@/domain";

interface Props {
  actionable?: boolean;
  definitions: PartOfSpeechDefinition[];
  component: ComponentType<{
    actionable?: boolean;
    definition: PartOfSpeechDefinition;
    word: string;
  }>;
  word: string;
}

export const PartOfSpeechDefinitionList = ({
  actionable,
  definitions,
  component,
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
            word={word}
          />
        </li>
      ))}
    </ol>
  ) : null;
};
