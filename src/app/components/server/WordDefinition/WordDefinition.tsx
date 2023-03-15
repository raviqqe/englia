import classNames from "classnames";
import { Etymology } from "./Etymology";
import { SaveSearchHistory } from "./SaveSearchHistory";
import styles from "./WordDefinition.module.scss";
import { wordSearcher } from "@/main/server";

interface IProps {
  className?: string;
  word: string;
  actionable?: boolean;
}

export const WordDefinition = async ({
  className,
  word,
  actionable,
}: IProps): Promise<JSX.Element> => {
  const definition = await wordSearcher.search(word);

  return (
    <div className={classNames(styles.container, className)}>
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
