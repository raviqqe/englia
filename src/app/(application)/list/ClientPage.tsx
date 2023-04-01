"use client";

import useInfiniteScroll from "react-infinite-scroll-hook";
import { CreateListButton } from "./CreateListButton";
import { WordListLink } from "./WordListLink";
import styles from "./page.module.scss";
import {
  Footer,
  Link,
  Loading,
  NoWordListMessage,
  Title,
} from "@/app/components";
import { WordListNotSignedInMessage } from "@/app/components/WordListNotSignedInMessage";
import { useAsyncIterable, useMemoRetry, useSettings } from "@/app/hooks";
import configuration from "@/configuration.json";
import { wordListLister } from "@/main/client";
import { WordListList } from "@/app/components/WordListList";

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
            {!!lists?.length && (
              <WordListList>
                <li className={styles.item}>
                  <CreateListButton onCreate={retry} />
                </li>
                {lists.map((list) => (
                  <li className={styles.item} key={list.id}>
                    <WordListLink href={`/list/${list.id}`} list={list} />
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
      </div>
      {!settings.loading.subscribed && !settings.subscribed && (
        <Footer>
          A number of word lists is limited to {configuration.wordList.limit} in
          a free plan. Upgrade to a premium plan for infinite word lists in{" "}
          <Link href="/profile">a profile page</Link>!
        </Footer>
      )}
    </main>
  );
};
