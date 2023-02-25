"use client";

import { useApplication } from "@/app/hooks";
import { IWordList } from "@/domain";
import { WordLink } from "../history/WordLink";
import styles from "./WordList.module.scss";

interface IProps {
  list: IWordList;
}

export const WordList = ({ list }: IProps): JSX.Element => {
  useApplication();

  // TODO
  const words: string[] = [];

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{list.name}</h2>
      <div className={styles.words}>
        {words.map((word) => (
          <WordLink word={word} />
        ))}
      </div>
    </div>
  );
};
