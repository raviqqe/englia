import styles from "./PartOfSpeech.module.scss";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList";
import { WordAttributeList } from "./WordAttributeList";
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
      {attributes.length > 0 && (
        <p className={styles.attributes}>
          <WordAttributeList attributes={attributes} />
        </p>
      )}
    </div>
    <PartOfSpeechDefinitionList definitions={definitions} />
  </div>
);
