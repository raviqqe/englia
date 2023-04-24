"use client";

import classNames from "classnames";
import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import { memo, useMemo } from "react";
import { useAsync } from "react-use";
import { LoadingText } from "../LoadingText.jsx";
import styles from "./WordListLink.module.scss";
import { useFlatAsyncIterable } from "@/app/hooks.js";
import { type WordList } from "@/domain.js";
import { wordListRepository } from "@/main/client.js";

const Link = defaultImport(defaultLink);

interface Props {
  className?: string;
  list: WordList;
  href: string;
}

export const WordListLink = memo(
  ({ className, list, href }: Props): JSX.Element => {
    const iterable = useMemo(
      () => wordListRepository.listWords(list.id),
      [list.id]
    );
    const { value: words, next } = useFlatAsyncIterable(iterable);

    useAsync(async () => {
      if (!words) {
        await next();
      }
    }, [words]);

    return (
      <Link className={classNames(styles.container, className)} href={href}>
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
  }
);
WordListLink.displayName = "WordListLink";
