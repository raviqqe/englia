import { type ComponentType } from "react";
import styles from "./PartOfSpeechDefinitionList.module.scss";
import { type PartOfSpeechDefinition } from "@/domain";

interface Props {
  definitions: PartOfSpeechDefinition[];
  component: ComponentType<{ definition: PartOfSpeechDefinition }>;
}

export const PartOfSpeechDefinitionList = ({
  definitions,
  component,
}: Props): JSX.Element | null => {
  const Component = component;

  return definitions.length ? (
    <ol className={styles.container}>
      {definitions.map((definition) => (
        <li className={styles.item} key={definition.description}>
          <p className={styles.definition}>
            <Component definition={definition} />
          </p>
        </li>
      ))}
    </ol>
  ) : null;
};
