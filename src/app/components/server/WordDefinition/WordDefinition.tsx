import { Etymology } from "./Etymology.js";
import { SaveSearchHistory } from "./SaveSearchHistory.js";
import styles from "./WordDefinition.module.scss.js";
import { initializeServerApplication } from "@/server.js";

interface IProps {
  word: string;
  actionable?: boolean;
}

export const WordDefinition = async ({
  word,
  actionable,
}: IProps): Promise<JSX.Element> => {
  const { wordSearcher } = await initializeServerApplication();
  const definition = await wordSearcher.search(word);

  return (
    <div className={styles.container}>
      {definition && definition.etymologies[0] ? (
        <>
          {definition.etymologies.map((etymology, index) => (
            <Etymology
              actionable={actionable}
              etymology={etymology}
              index={definition.etymologies.length > 1 ? index : undefined}
              key={index}
            />
          ))}
          <SaveSearchHistory word={definition.etymologies[0].word} />
        </>
      ) : (
        <p className={styles.emptyResult}>
          &quot;{word}&quot; is not found in our dictionary.
        </p>
      )}
    </div>
  );
};
