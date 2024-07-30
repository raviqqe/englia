import { type Metadata } from "next";
import { createTitle } from "~/app/utility.js";
import { defaultImport } from "default-import";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./route.module.scss";
import { Loading } from "~/app/components/Loading.js";
import { NoWordListMessage } from "~/app/components/NoWordListMessage.js";
import { SignInRequiredMessage } from "~/app/components/SignInRequiredMessage.js";
import { Title } from "~/app/components/Title.js";
import { WordListList } from "~/app/components/WordListList.js";
import { CreateListButton } from "~/app/components/client/CreateListButton.js";
import { WordListLink } from "~/app/components/client/WordListLink.js";
import { useFlatAsyncIterable } from "~/app/hooks/async-iterable.js";
import { useMemoRetry } from "~/app/hooks/memo-retry.js";
import { useSettings } from "~/app/hooks/settings.js";
import { wordListLister } from "~/main/client/word-list-lister.js";
import { MetaFunction } from "@remix-run/react";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Word Lists") }]);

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
                  <WordListLink list={list} to={`/list/${list.id}`} />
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
