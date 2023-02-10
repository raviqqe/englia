import { isNumber } from "lodash";
import styles from "./Etymology.module.scss";
import { PartOfSpeech } from "./PartOfSpeech";
import { IEtymology } from "@/domain";

interface IProps {
  etymology: IEtymology;
  rich?: boolean;
  index?: number;
}

export const Etymology = ({ etymology, rich, index }: IProps): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.wordContainer}>
      <h1 className={styles.word}>
        {etymology.word}
        {isNumber(index) && <sup className={styles.index}>{index + 1}</sup>}
      </h1>
      {etymology.pronunciation && (
        <div className={styles.phonetic}>{etymology.pronunciation}</div>
      )}
    </div>
    <ul className={styles.partOfSpeechList}>
      {etymology.partsOfSpeech.map((partOfSpeech) => (
        <li key={partOfSpeech.partOfSpeech}>
          <PartOfSpeech partOfSpeech={partOfSpeech} rich={rich} />
        </li>
      ))}
    </ul>
  </div>
);
