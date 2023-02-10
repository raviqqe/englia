import { SaveSearchHistory } from "./SaveSearchHistory";
import { WordDefinition } from "./WordDefinition";
import styles from "./WordDefinitionList.module.scss";
import { initializeServerApplication } from "@/server";

interface IProps {
  word: string;
  rich?: boolean;
}

export const WordDefinitionList = async ({
  rich,
  word,
}: IProps): Promise<JSX.Element> => {
  const { wordSearcher } = await initializeServerApplication();
  const definitions = await wordSearcher.search(word);

  return (
    <div className={styles.container}>
      {definitions[0] ? (
        <>
          {definitions.map((definition, index) => (
            <WordDefinition
              definition={definition}
              index={definitions.length > 1 ? index : undefined}
              key={index}
              rich={rich}
            />
          ))}
          <SaveSearchHistory word={definitions[0].word} />
        </>
      ) : (
        <p className={styles.emptyResult}>
          &quot;{word}&quot; is not found in our dictionary.
        </p>
      )}
    </div>
  );
};
