import styles from "./WordDefinition.module.scss";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";

interface IProps {
  word: string;
}

export const WordDefinition = async ({
  word,
}: IProps): Promise<JSX.Element> => {
  const definition = await new FreeDictionaryWordSearcher().search(word);

  return (
    <div className={styles.container} data-scroll={Boolean(definition)}>
      {definition ? (
        <div className={styles["word-definition"]}>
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
                    <li key={definition.description}>
                      {definition.description}
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className={styles["empty-result"]}>
          &quot;{word}&quot; is not found in our dictionary.
        </div>
      )}
    </div>
  );
};
