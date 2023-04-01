"use client";

import { useMemo } from "react";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { WordListLink } from "../list/WordListLink";
import styles from "./page.module.scss";
import { Loading, NoWordListMessage, Section, Title } from "@/app/components";
import { WordListNotSignedInMessage } from "@/app/components/WordListNotSignedInMessage";
import { useAsyncIterable, useSettings } from "@/app/hooks";
import { flashcardWordListLister } from "@/main/client";
import { WordListList } from "@/app/components/WordListList";

export const Page = (): JSX.Element => {
  const settings = useSettings();
  const iterable = useMemo(() => flashcardWordListLister.list(), []);
  const { value: lists, done, next, loading } = useAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  return (
    <main className={styles.container}>
      <Title>Flashcards</Title>
      <Section title="From word lists">
        {settings.loading.signedIn ? (
          <Loading />
        ) : settings.signedIn ? (
          <>
            {!!lists?.length && (
              <WordListList>
                {lists.map((list) => (
                  <li key={list.id}>
                    <WordListLink
                      href={`/flashcard/list/${list.id}`}
                      list={list}
                    />
                  </li>
                ))}
              </WordListList>
            )}
            {lists?.length === 0 && <NoWordListMessage />}
            {!done && <Loading ref={ref} />}
          </>
        ) : (
          <WordListNotSignedInMessage />
        )}
      </Section>
    </main>
  );
};
