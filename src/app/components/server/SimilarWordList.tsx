import classNames from "classnames";
import styles from "./ReferenceList.module.scss";
import { similarWordFinder } from "@/main/server";
import { WordPillSet } from "../WordPillSet";
import { WordPillLink } from "../WordPillLink";

interface Props {
  className?: string;
  word: string;
}

export const SimilarWordList = async ({
  className,
  word,
}: Props): Promise<JSX.Element | null> => {
  const words = await similarWordFinder.find(word);

  return words.length ? (
    <div className={classNames(styles.container, className)}>
      <h2 className={styles.title}>Similar words</h2>
      <WordPillSet>
        {words.map((word) => (
          <WordPillLink word={word} />
        ))}
      </WordPillSet>
    </div>
  ) : null;
};
