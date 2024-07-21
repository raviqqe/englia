import { normalizeText } from "@dictionary/domain";
import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.jsx";
import { decodeParameters } from "~/app/utility.js";
import { wordExistenceChecker } from "~/main/edge/word-existence-checker.js";

interface Props {
  params: {
    word: string;
  };
  children?: ReactNode;
}

export default async ({ params, children }: Props): Promise<JSX.Element> => {
  const word = normalizeText(decodeParameters(params).word ?? "");

  return (await wordExistenceChecker.check(word)) ? (
    <div className={styles.container}>
      <h2 className={styles.title}>Examples</h2>
      <div className={styles.content}>{children}</div>
    </div>
  ) : (
    <WordNotFoundMessage word={word} />
  );
};
