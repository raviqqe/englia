"use client";

import useInfiniteScroll from "react-infinite-scroll-hook";
import { CreateListButton } from "./CreateListButton";
import { WordListLink } from "./WordListLink";
import styles from "./page.module.scss";
import {
  Footer,
  Link,
  Loading,
  Message,
  NoWordListMessage,
  Title,
} from "@/app/components";
import { useAsyncIterable, useMemoRetry, useSettings } from "@/app/hooks";
import configuration from "@/configuration.json";
import { wordListLister } from "@/main/client";

export const Page = (): JSX.Element => {
  const settings = useSettings();
  const [iterable, retry] = useMemoRetry(() => wordListLister.list(), []);
  const { value: lists, done, next, loading } = useAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  return (
    <main className={styles.container}>
      <Title>Word Lists</Title>
      <div className={styles.content}>
        {settings.loading.signedIn ? (
          <Loading />
        ) : settings.signedIn ? (
          <>
            <ul className={styles.lists}>
              <li>
                <CreateListButton onCreate={retry} />
              </li>
              {(lists ?? []).map((list) => (
                <li key={list.id}>
                  <WordListLink list={list} />
                </li>
              ))}
            </ul>
            {lists?.length === 0 && <NoWordListMessage />}
            {!done && <Loading ref={ref} />}
          </>
        ) : (
          <Message>
            Word lists require an account. Go to{" "}
            <Link href="/settings">a settings page</Link> and sign in.
          </Message>
        )}
      </div>
      {!settings.loading.subscribed && !settings.subscribed && (
        <Footer>
          A number of word lists is limited to {configuration.wordList.limit} in
          a free plan. Upgrade to a premium plan for infinite word lists in{" "}
          <Link href="/settings">a settings page</Link>!
        </Footer>
      )}
    </main>
  );
};
