import { isNumber } from "lodash";
import styles from "./Etymology.module.scss";
import { PartOfSpeech } from "./PartOfSpeech";
import { IEtymology } from "@/domain";
import { Pronunciation } from "./Pronunciation";

interface IProps {
  etymology: IEtymology;
  index?: number;
}

export const Etymology = ({ etymology, index }: IProps): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.wordContainer}>
      <h1 className={styles.word}>
        {etymology.word}
        {isNumber(index) && <sup className={styles.index}>{index + 1}</sup>}
      </h1>
      {etymology.pronunciation && (
        <Pronunciation
          pronunciation={etymology.pronunciation}
          word={etymology.word}
        />
      )}
    </div>
    <ul className={styles.partsOfSpeech}>
      {etymology.partsOfSpeech.map((partOfSpeech) => (
        <li key={partOfSpeech.partOfSpeech}>
          <PartOfSpeech partOfSpeech={partOfSpeech} />
        </li>
      ))}
    </ul>
  </div>
);
