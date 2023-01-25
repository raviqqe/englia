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

  return definitions.length ? (
    <div className={styles.container}>
      <div className={styles["inner-container"]}>
        {definitions.map((definition, index) => (
          <WordDefinition
            definition={definition}
            index={definitions.length > 1 ? index : undefined}
            key={index}
          />
        ))}
      </div>
    </div>
  ) : (
    <div className={styles["empty-result"]}>
      &quot;{word}&quot; is not found in our dictionary.
    </div>
  );
};
