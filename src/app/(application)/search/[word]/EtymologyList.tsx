import { SaveSearchHistory } from "./SaveSearchHistory";
import { Etymology } from "./Etymology";
import styles from "./EtymologyList.module.scss";
import { initializeServerApplication } from "@/server";

interface IProps {
  word: string;
  rich?: boolean;
}

export const EtymologyList = async ({
  rich,
  word,
}: IProps): Promise<JSX.Element> => {
  const { wordSearcher } = await initializeServerApplication();
  const etymologies = await wordSearcher.search(word);

  return (
    <div className={styles.container}>
      {etymologies[0] ? (
        <>
          {etymologies.map((etymology, index) => (
            <Etymology
              etymology={etymology}
              index={etymologies.length > 1 ? index : undefined}
              key={index}
              rich={rich}
            />
          ))}
          <SaveSearchHistory word={etymologies[0].word} />
        </>
      ) : (
        <p className={styles.emptyResult}>
          &quot;{word}&quot; is not found in our dictionary.
        </p>
      )}
    </div>
  );
};
