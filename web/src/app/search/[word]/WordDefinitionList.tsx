import { WordDefinition } from "./WordDefinition";
import styles from "./WordDefinitionList.module.scss";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";

interface IProps {
  word: string;
}

export const WordDefinitionList = async ({
  word,
}: IProps): Promise<JSX.Element> => {
  const definitions = await new FreeDictionaryWordSearcher().search(word);

  return (
    <div className={styles.container}>
      {definitions.length ? (
        <div className={styles["inner-container"]}>
          {definitions.map((definition, index) => (
            <WordDefinition
              definition={definition}
              index={definitions.length > 1 ? index : undefined}
              key={index}
            />
          ))}
        </div>
      ) : (
        <p className={styles["empty-result"]}>
          &quot;{word}&quot; is not found in our dictionary.
        </p>
      )}
    </div>
  );
};
