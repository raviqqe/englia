"use client";

import { defaultImport } from "default-import";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./page.module.scss";
import { CreateListButton } from "@/app/components/client/CreateListButton.jsx";
import { WordListLink } from "@/app/components/client/WordListLink.jsx";
import {
  Loading,
  NoWordListMessage,
  SignInRequiredMessage,
  Title,
  WordListList,
} from "@/app/components.js";
import {
  useFlatAsyncIterable,
  useMemoRetry,
  useSettings,
} from "@/app/hooks.js";
import { wordListLister } from "@/main/client/word-list-lister.js";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

export const Page = (): JSX.Element => {
  const settings = useSettings();
  const [iterable, retry] = useMemoRetry(() => wordListLister.list(), []);
  const { value: lists, done, next, loading } = useFlatAsyncIterable(iterable);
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
            <WordListList>
              <li className={styles.item}>
                <CreateListButton onCreate={retry} />
              </li>
              {(lists ?? []).map((list) => (
                <li className={styles.item} key={list.id}>
                  <WordListLink href={`/list/${list.id}`} list={list} />
                </li>
              ))}
            </WordListList>
            {lists?.length === 0 && <NoWordListMessage />}
            {!done && <Loading ref={ref} />}
          </>
        ) : (
          <SignInRequiredMessage feature="word lists" />
        )}
      </div>
    </main>
  );
};
