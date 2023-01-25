import styles from "./WordDefinition.module.scss";
import { IWordDefinition } from "@/domain";

interface IProps {
  definition: IWordDefinition;
}

export const WordDefinition = ({ definition }: IProps): JSX.Element => {
  return (
    <div className={styles.container}>
      <div className={styles["inner-container"]}>
        <h1 className={styles.word}>{definition.word}</h1>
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
    </div>
  );
};
