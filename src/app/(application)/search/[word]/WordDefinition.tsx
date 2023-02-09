import { isNumber } from "lodash";
import styles from "./WordDefinition.module.scss";
import { IWordDefinition } from "@/domain";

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
      {definition.partsOfSpeech.map(
        ({ attributes, partOfSpeech, definitions }) => (
          <li className={styles.meaning} key={partOfSpeech}>
            <span>
              <h2 className={styles.partOfSpeech}>{partOfSpeech}</h2>
              {rich &&
                attributes.map((attribute) => (
                  <span className={styles.attribute} key={attribute.name}>
                    <i>{attribute.name}</i>
                    {attribute.value && ": " + attribute.value}
                  </span>
                ))}
            </span>
            <ol className={styles.definitionList}>
              {definitions.map((definition) => (
                <li key={definition.description}>{definition.description}</li>
              ))}
            </ol>
          </li>
        )
      )}
    </ul>
  </div>
);
