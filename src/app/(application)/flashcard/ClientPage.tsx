"use client";

import { defaultImport } from "default-import";
import { useMemo } from "react";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./page.module.scss";
import { WordListLink } from "@/app/components/client/WordListLink.jsx";
import {
  Loading,
  NoWordListMessage,
  Section,
  SignInRequiredMessage,
  Title,
  WordListList,
} from "@/app/components.js";
import { useFlatAsyncIterable, useSettings } from "@/app/hooks.js";
import { flashcardWordListLister } from "@/main/client/flashcard-word-list-lister.js";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

export const Page = (): JSX.Element => {
  const settings = useSettings();
  const iterable = useMemo(() => flashcardWordListLister.list(), []);
  const { value: lists, done, next, loading } = useFlatAsyncIterable(iterable);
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
          <SignInRequiredMessage feature="word lists" />
        )}
      </Section>
    </main>
  );
};
