import { isNumber } from "lodash";
import styles from "./WordDefinition.module.scss";
import { IWordDefinition } from "@/domain";

interface IProps {
  definition: IWordDefinition;
  index?: number;
}

export const WordDefinition = ({ definition, index }: IProps): JSX.Element => (
  <div className={styles.container}>
    <h1 className={styles.word}>
      {definition.word}
      {isNumber(index) && <sup className={styles.index}>{index + 1}</sup>}
    </h1>
    {definition.phonetic && (
      <div className={styles.phonetic}>{definition.phonetic}</div>
    )}
    <ul className={styles["meaning-list"]}>
      {definition.meanings.map(({ partOfSpeech, definitions }) => (
        <li key={partOfSpeech}>
          <h2>{partOfSpeech}</h2>
          <ol>
            {definitions.map((definition) => (
              <li key={definition.description}>{definition.description}</li>
            ))}
          </ol>
        </li>
      ))}
    </ul>
  </div>
);
