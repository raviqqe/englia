import { isNumber } from "lodash";
import { PartOfSpeech } from "./PartOfSpeech";
import styles from "./Etymology.module.scss";
import { IEtymology } from "@/domain";

interface IProps {
  etymology: IEtymology;
  rich?: boolean;
  index?: number;
}

export const Etymology = ({
  etymology: definition,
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
