"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useAsync } from "react-use";
import styles from "./WordListLink.module.scss";
import { LoadingText } from "@/app/components";
import { useAsyncIterable } from "@/app/hooks";
import { type IWordList } from "@/domain";
import { wordListRepository } from "@/entries/client/word-list-repository";

interface IProps {
  list: IWordList;
}

export const WordListLink = ({ list }: IProps): JSX.Element => {
  const iterable = useMemo(
    () => wordListRepository.listWords(list.id),
    [list.id]
  );
  const { value: words, next } = useAsyncIterable(iterable);

  useAsync(async () => {
    if (!words) {
      await next();
    }
  }, [words]);

  return (
    <Link className={styles.container} href={"/list/" + list.id}>
      <h2 className={styles.title}>{list.name}</h2>
      <div className={styles.words}>
        {!words ? (
          <LoadingText />
        ) : words.length ? (
          words.join(", ")
        ) : (
          "No word is in this list."
        )}
      </div>
    </Link>
  );
};
