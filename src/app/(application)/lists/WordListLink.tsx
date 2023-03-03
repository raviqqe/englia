"use client";

import defaultLink from "next/link.js";
import { useMemo } from "react";
import { useAsync } from "react-use";
import styles from "./WordListLink.module.scss";
import { LoadingText } from "@/app/components/LoadingText.js";
import { useApplication, useAsyncIterable } from "@/app/hooks/index.js";
import { IWordList } from "@/domain/index.js";
import { defaultImport } from "default-import";

const Link = defaultImport(defaultLink);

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
      await next();
    }
  }, [words]);

  return (
    <Link className={styles.container} href={"/lists/" + list.id}>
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
