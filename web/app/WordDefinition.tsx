import { MeaningDefinition } from "@/components/MeaningDefinition";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";
import styles from "./WordDefinition.module.css";

interface IProps {
  word: string;
}

export default async ({ word }: IProps) => {
  const definition = await new FreeDictionaryWordSearcher().search(word);

  return (
    <div className={styles.container}>
      {definition ? (
        <>
          <h1>{word}</h1>
          <ul className={styles["meaning-list"]}>
            {definition.meanings.map(({ partOfSpeech, definitions }) => (
              <li key={partOfSpeech}>
                <h2>{partOfSpeech}</h2>
                <ol>
                  {definitions.map((definition) => (
                    <MeaningDefinition key={definition.description}>
                      {definition.description}
                    </MeaningDefinition>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className={styles["empty-result"]}>No definition found</div>
      )}
    </div>
  );
};
