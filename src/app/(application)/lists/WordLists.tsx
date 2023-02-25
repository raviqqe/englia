"use client";

import { Loading, Message, Title } from "@/app/components";
import { useApplication, useAsyncIterable, useSettings } from "@/app/hooks";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { useAsync } from "react-use";
import { CreateListButton } from "./CreateListButton";
import { WordList } from "./WordList";
import styles from "./WordLists.module.scss";

export const WordLists = (): JSX.Element => {
  const application = useApplication();
  const { signedIn } = useSettings();
  const { value: iterable } = useAsync(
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
          <div className={styles.lists}>
            <CreateListButton />
            {(lists ?? []).map((list) => (
              <WordList key={list.id} list={list} />
            ))}
          </div>
          {!done && <Loading ref={ref} />}
        </>
      ) : (
        <Message>Word lists require sign-in!</Message>
      )}
    </main>
  );
};
