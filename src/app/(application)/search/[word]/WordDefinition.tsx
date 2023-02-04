import { isNumber } from "lodash";
import styles from "./WordDefinition.module.scss";
import { IWordDefinition } from "@/domain";

interface IProps {
  definition: IWordDefinition;
  index?: number;
}

export const WordDefinition = ({ definition, index }: IProps): JSX.Element => (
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
      {definition.partsOfSpeech.map(({ partOfSpeech, definitions }) => (
        <li className={styles.meaning} key={partOfSpeech}>
          <h2 className={styles.partOfSpeech}>{partOfSpeech}</h2>
          <ol className={styles.definitionList}>
            {definitions.map((definition) => (
              <li key={definition.description}>{definition.description}</li>
            ))}
          </ol>
        </li>
      ))}
    </ul>
  </div>
);
