"use client";

import useInfiniteScroll from "react-infinite-scroll-hook";
import { useAsyncRetry } from "react-use";
import { CreateListButton } from "./CreateListButton";
import { WordList } from "./WordList";
import styles from "./page.module.scss";
import { Link, Loading, Message, Title } from "@/app/components";
import { useApplication, useAsyncIterable, useSettings } from "@/app/hooks";

export const Page = (): JSX.Element => {
  const application = useApplication();
  const { signedIn } = useSettings();
  const { value: iterable, retry } = useAsyncRetry(
    // eslint-disable-next-line @typescript-eslint/require-await
    async () => application?.wordListRepository.list(),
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
      <Title className={styles.title}>Word lists</Title>
      {signedIn ? (
        <>
          {lists?.length === 0 ? (
            <Message>You have no word list yet.</Message>
          ) : (
            <ul className={styles.lists}>
              <li>
                <CreateListButton onCreate={retry} />
              </li>
              {(lists ?? []).map((list) => (
                <li key={list.id}>
                  <WordList list={list} onChange={retry} />
                </li>
              ))}
            </ul>
          )}
          {!done && <Loading ref={ref} />}
        </>
      ) : (
        <Message>
          Word lists require device sync. Go to{" "}
          <Link href="/settings">a settings page</Link> and enable device sync.
        </Message>
      )}
    </main>
  );
};
