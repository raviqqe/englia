// eslint-disable-next-line import/no-cycle
import { PartOfSpeechDefinition } from "./PartOfSpeechDefinition";
import styles from "./PartOfSpeechDefinitionList.module.scss";
import { type IPartOfSpeechDefinition } from "@/domain";

interface IProps {
  definitions: IPartOfSpeechDefinition[];
}

export const PartOfSpeechDefinitionList = ({
  definitions,
}: IProps): JSX.Element | null =>
  definitions.length ? (
    <ol className={styles.container}>
      {definitions.map((definition) => (
        <li className={styles.definition} key={definition.description}>
          <PartOfSpeechDefinition definition={definition} />
        </li>
      ))}
    </ol>
  ) : null;
