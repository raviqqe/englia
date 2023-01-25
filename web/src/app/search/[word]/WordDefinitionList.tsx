import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";
import { WordDefinition } from "./WordDefinition";
import styles from "./WordDefinitionList.module.scss";

interface IProps {
  word: string;
}

export const WordDefinitionList = async ({
  word,
}: IProps): Promise<JSX.Element> => {
  const definitions = await new FreeDictionaryWordSearcher().search(word);

  return definitions.length ? (
    <div className={styles.container}>
      {definitions.map((definition) => (
        <WordDefinition definition={definition} />
      ))}
    </div>
  ) : (
    <div className={styles["empty-result"]}>
      &quot;{word}&quot; is not found in our dictionary.
    </div>
  );
};
