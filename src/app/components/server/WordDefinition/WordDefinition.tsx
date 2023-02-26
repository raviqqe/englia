import { Etymology } from "./Etymology";
import { SaveSearchHistory } from "./SaveSearchHistory";
import styles from "./WordDefinition.module.scss";
import { initializeServerApplication } from "@/server";
import { AddToListButton } from "../../AddToListButton";

interface IProps {
  word: string;
}

// TODO Move this to @/app/components.
export const WordDefinition = async ({
  word,
}: IProps): Promise<JSX.Element> => {
  const { wordSearcher } = await initializeServerApplication();
  const definition = await wordSearcher.search(word);

  return (
    <div className={styles.container}>
      {definition && definition.etymologies[0] ? (
        <>
          {definition.etymologies.map((etymology, index) => (
            <Etymology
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
      <div className={styles.buttons}>
        <AddToListButton word={word} />
      </div>
    </div>
  );
};
