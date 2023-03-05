import styles from "./PartOfSpeechDefinitionList.module.scss";
import { type IPartOfSpeechDefinition } from "@/domain";
import { ComponentType } from "react";

interface IProps {
  definitions: IPartOfSpeechDefinition[];
  component: ComponentType<{ definition: IPartOfSpeechDefinition }>;
}

export const PartOfSpeechDefinitionList = ({
  definitions,
  component: Component,
}: IProps): JSX.Element | null =>
  definitions.length ? (
    <ol className={styles.container}>
      {definitions.map((definition) => (
        <li className={styles.definition} key={definition.description}>
          <Component definition={definition} />
        </li>
      ))}
    </ol>
  ) : null;
