"use client";

import { Link, Loading, Message, Title } from "@/app/components";
import { useApplication, useAsyncIterable, useSettings } from "@/app/hooks";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { useAsyncRetry } from "react-use";
import { CreateListButton } from "./CreateListButton";
import { WordList } from "./WordList";
import styles from "./page.module.scss";
import { sortBy } from "lodash";

export const Page = (): JSX.Element => {
  const application = useApplication();
  const { signedIn } = useSettings();
  const { value: iterable, retry } = useAsyncRetry(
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
          {lists?.length && (
            <ul className={styles.lists}>
              {sortBy(lists, ({ name }) => [
                name.toLocaleLowerCase(),
                name,
              ]).map((list) => (
                <li key={list.id}>
                  <WordList list={list} onChange={retry} />
                </li>
              ))}
            </ul>
          )}
          {done && <CreateListButton onCreate={retry} />}
          {!done && <Loading ref={ref} />}
        </>
      ) : (
        <Message>
          Word lists require device sync. Go to{" "}
          <Link href="/settings">Settings</Link> and enable device sync.
        </Message>
      )}
    </main>
  );
};
