import { type ComponentType } from "react";
import styles from "./PartOfSpeechDefinitionList.module.scss";
import { Attribute, type PartOfSpeechDefinition } from "@/domain";

interface Props {
  actionable?: boolean;
  attributes: Attribute[];
  definitions: PartOfSpeechDefinition[];
  component: ComponentType<{
    actionable?: boolean;
    attributes: Attribute[];
    definition: PartOfSpeechDefinition;
    word: string;
  }>;
  word: string;
}

export const PartOfSpeechDefinitionList = ({
  actionable,
  attributes,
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
            attributes={attributes}
            definition={definition}
            word={word}
          />
        </li>
      ))}
    </ol>
  ) : null;
};
