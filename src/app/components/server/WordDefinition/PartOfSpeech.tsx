import { AttributeList } from "./AttributeList.js";
import styles from "./PartOfSpeech.module.scss";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList.js";
import { type IPartOfSpeech } from "@/domain/index.js";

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
    <PartOfSpeechDefinitionList definitions={definitions} />
  </div>
);
