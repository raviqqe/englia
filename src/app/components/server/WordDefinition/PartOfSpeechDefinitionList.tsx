import { type ComponentType } from "react";
import styles from "./PartOfSpeechDefinitionList.module.scss";
import { type IPartOfSpeechDefinition } from "@/domain";

interface IProps {
  definitions: IPartOfSpeechDefinition[];
  component: ComponentType<{ definition: IPartOfSpeechDefinition }>;
}

export const PartOfSpeechDefinitionList = ({
  definitions,
  component,
}: IProps): JSX.Element | null => {
  const Component = component;

  return definitions.length ? (
    <ol className={styles.container}>
      {definitions.map((definition) => (
        <li className={styles.definition} key={definition.description}>
          <Component definition={definition} />
        </li>
      ))}
    </ol>
  ) : null;
};
