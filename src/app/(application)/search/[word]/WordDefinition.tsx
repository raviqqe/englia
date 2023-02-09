import { isNumber } from "lodash";
import styles from "./WordDefinition.module.scss";
import { IWordDefinition } from "@/domain";
import { PartOfSpeech } from "./PartOfSpeech";

interface IProps {
  definition: IWordDefinition;
  rich?: boolean;
  index?: number;
}

export const WordDefinition = ({
  definition,
  rich,
  index,
}: IProps): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.wordContainer}>
      <h1 className={styles.word}>
        {definition.word}
        {isNumber(index) && <sup className={styles.index}>{index + 1}</sup>}
      </h1>
      {definition.pronunciation && (
        <div className={styles.phonetic}>{definition.pronunciation}</div>
      )}
    </div>
    <ul className={styles.meaningList}>
      {definition.partsOfSpeech.map((partOfSpeech) => (
        <li key={partOfSpeech.partOfSpeech}>
          <PartOfSpeech partOfSpeech={partOfSpeech} rich={rich} />
        </li>
      ))}
    </ul>
  </div>
);
