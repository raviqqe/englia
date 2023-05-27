import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { WordNotFoundMessage } from "@/app/components.js";
import { normalizeText } from "@/domain.js";
import { wordExistenceChecker } from "@/main/edge.js";

interface Props {
  params: {
    word: string;
  };
  children?: ReactNode;
}

export default async ({
  params: { word },
  children,
}: Props): Promise<JSX.Element> => {
  word = normalizeText(word);

  return (await wordExistenceChecker.check(word)) ? (
    <div className={styles.container}>
      <h2 className={styles.title}>Examples</h2>
      <div className={styles.content}>{children}</div>
    </div>
  ) : (
    <WordNotFoundMessage word={word} />
  );
};
