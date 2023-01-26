import { WordDefinition } from "./WordDefinition";
import styles from "./WordDefinitionList.module.scss";
import { WikitionaryWordSearcher } from "@/infrastructure/wikitionary-word-searcher";
import { IWordSearcher } from "@/infrastructure/word-searcher";
import { FallbackWordSearcher } from "@/infrastructure/FallbackWordSearcher";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";

const wordSearcher: IWordSearcher = new FallbackWordSearcher([
  new FreeDictionaryWordSearcher(),
  new WikitionaryWordSearcher(),
]);

interface IProps {
  word: string;
}

export const WordDefinitionList = async ({
  word,
}: IProps): Promise<JSX.Element> => {
  const definitions = await wordSearcher.search(word);

  return (
    <div className={styles.container}>
      {definitions.length ? (
        <div className={styles.list}>
          {definitions.map((definition, index) => (
            <WordDefinition
              definition={definition}
              index={definitions.length > 1 ? index : undefined}
              key={index}
            />
          ))}
        </div>
      ) : (
        <p className={styles.emptyResult}>
          &quot;{word}&quot; is not found in our dictionary.
        </p>
      )}
    </div>
  );
};
