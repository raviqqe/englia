import { AttributeList } from "./AttributeList";
import styles from "./PartOfSpeech.module.scss";
import { PartOfSpeechDefinition } from "./PartOfSpeechDefinition";
import { IPartOfSpeech } from "@/domain";

interface IProps {
  partOfSpeech: IPartOfSpeech;
}

export const PartOfSpeech = ({
  partOfSpeech: { attributes, partOfSpeech, definitions },
}: IProps): JSX.Element => (
  <div className={styles.container}>
    <div>
      <h2 className={styles.title}>{partOfSpeech}</h2>
      <AttributeList attributes={attributes} />
    </div>
    <ol className={styles.definitionList}>
      {definitions.map((definition) => (
        <li key={definition.description}>
          <PartOfSpeechDefinition definition={definition} />
        </li>
      ))}
    </ol>
  </div>
);
