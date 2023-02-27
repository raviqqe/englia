"use client";

import { useMemo } from "react";
import styles from "./WordListLink.module.scss";
import { useApplication, useAsyncIterable } from "@/app/hooks";
import { IWordList } from "@/domain";
import { useAsync } from "react-use";
import Link from "next/link";

interface IProps {
  list: IWordList;
}

export const WordListLink = ({ list }: IProps): JSX.Element => {
  const application = useApplication();
  const iterable = useMemo(
    () => application?.wordListRepository.listWords(list.id),
    [application]
  );
  const { value: words, next } = useAsyncIterable(iterable);

  useAsync(async () => {
    if (!words) {
      next();
    }
  }, [words]);

  return (
    <Link className={styles.container} href={"/lists/" + list.id}>
      <h2 className={styles.title}>{list.name}</h2>
      <div className={styles.words}>
        {!words
          ? "..."
          : words.length
          ? words.join(", ")
          : "No word is in this list."}
      </div>
    </Link>
  );
};
