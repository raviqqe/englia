"use client";

import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import { useAsyncRetry } from "react-use";
import { CreateListButton } from "./CreateListButton.js";
import { WordListLink } from "./WordListLink.js";
import styles from "./page.module.scss";
import {
  Link,
  Loading,
  Message,
  NoWordListMessage,
  Title,
} from "@/app/components/index.js";
import {
  useApplication,
  useAsyncIterable,
  useSettings,
} from "@/app/hooks/index.js";
import { defaultImport } from "default-import";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

export const Page = (): JSX.Element => {
  const application = useApplication();
  const settings = useSettings();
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
