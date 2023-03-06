"use client";

import useInfiniteScroll from "react-infinite-scroll-hook";
import { CreateListButton } from "./CreateListButton";
import { WordListLink } from "./WordListLink";
import styles from "./page.module.scss";
import {
  Link,
  Loading,
  Message,
  NoWordListMessage,
  Title,
} from "@/app/components";
import {
  useApplication,
  useAsyncIterable,
  useMemoRetry,
  useSettings,
} from "@/app/hooks";

export const Page = (): JSX.Element => {
  const application = useApplication();
  const settings = useSettings();
  const [iterable, retry] = useMemoRetry(
    () => application?.wordListLister.list(),
    [application]
  );
  const { value: lists, done, next, loading } = useAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  return (
    <main className={styles.container}>
      <Title>Word Lists</Title>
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
    </main>
  );
};
