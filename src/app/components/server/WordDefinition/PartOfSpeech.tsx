import { AttributeList } from "./AttributeList";
import styles from "./PartOfSpeech.module.scss";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList";
import { type IPartOfSpeech } from "@/domain";

interface IProps {
  partOfSpeech: IPartOfSpeech;
}

export const PartOfSpeech = ({
  partOfSpeech: { attributes, partOfSpeech, definitions },
}: IProps): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.titleContainer}>
      <h2 className={styles.title}>{partOfSpeech}</h2>
      <AttributeList attributes={attributes} className={styles.attributes} />
    </div>
    <PartOfSpeechDefinitionList definitions={definitions} />
  </div>
);
