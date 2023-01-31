import { initializeServerApplication } from "@/index";
import { SaveSearchHistory } from "./SaveSearchHistory";
import { WordDefinition } from "./WordDefinition";
import styles from "./WordDefinitionList.module.scss";

interface IProps {
  word: string;
}

export const WordDefinitionList = async ({
  word,
}: IProps): Promise<JSX.Element> => {
  const { wordSearcher } = await initializeServerApplication();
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
          <SaveSearchHistory word={definitions[0].word} />
        </div>
      ) : (
        <p className={styles.emptyResult}>
          &quot;{word}&quot; is not found in our dictionary.
        </p>
      )}
    </div>
  );
};
