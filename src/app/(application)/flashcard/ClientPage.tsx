"use client";

import { useMemo } from "react";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { WordListLink } from "../list/WordListLink";
import styles from "./page.module.scss";
import {
  Loading,
  NoWordListMessage,
  SectionTitle,
  Title,
} from "@/app/components";
import { WordListNotSignedInMessage } from "@/app/components/WordListNotSignedInMessage";
import { useAsyncIterable, useSettings } from "@/app/hooks";
import { wordListLister } from "@/main/client";

export const Page = (): JSX.Element => {
  const settings = useSettings();
  const iterable = useMemo(() => wordListLister.list(), []);
  const { value: lists, done, next, loading } = useAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  return (
    <main className={styles.container}>
      <Title>Flashcards</Title>
      <div className={styles.content}>
        <SectionTitle>From word lists</SectionTitle>
        {settings.loading.signedIn ? (
          <Loading />
        ) : settings.signedIn ? (
          <>
            <ul className={styles.lists}>
              {(lists ?? []).map((list) => (
                <li key={list.id}>
                  <WordListLink
                    href={`/flashcard/list/${list.id}`}
                    list={list}
                  />
                </li>
              ))}
            </ul>
            {lists?.length === 0 && <NoWordListMessage />}
            {!done && <Loading ref={ref} />}
          </>
        ) : (
          <WordListNotSignedInMessage />
        )}
      </div>
    </main>
  );
};
