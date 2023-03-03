"use client";

import { defaultImport } from "default-import";
import { zip } from "lodash";
import { useMemo } from "react";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import { WordGroup } from "./WordGroup.js";
import styles from "./page.module.scss";
import {
  Footer,
  Link,
  Loading,
  Message,
  Title,
} from "@/app/components/index.js";
import {
  useApplication,
  useAsyncIterable,
  useSettings,
} from "@/app/hooks/index.js";
import configuration from "@/configuration.json";
import { groupSavedWords, type ISavedWord } from "@/domain/index.js";
import * as time from "@/domain/time.js";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

const getTimes = (): { name: string; time: Date }[] => [
  { name: "Today", time: time.getToday() },
  { name: "Yesterday", time: time.getYesterday() },
  { name: "This week", time: time.getThisWeek() },
  { name: "This month", time: time.getThisMonth() },
  { name: "This year", time: time.getThisYear() },
];
const restTimeName = "Even before...";

export const Page = (): JSX.Element => {
  const application = useApplication();
  const { subscribed } = useSettings();
  const iterable = useMemo<AsyncIterable<ISavedWord[]> | undefined>(
    () => application?.searchHistoryLister.list(),
    [application]
  );
  const { value: words, done, next, loading } = useAsyncIterable(iterable);

  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });
  const times = getTimes();

  return (
    <main className={styles.container}>
      <Title>Search History</Title>
      {!words ? (
        <Loading className={styles.loading} ref={ref} />
      ) : words.length ? (
        <div className={styles.content}>
          <div className={styles.wordGroups}>
            {zip(
              [...times.map((time) => time.name), restTimeName],
              groupSavedWords(
                words,
                times.map((time) => time.time)
              )
            ).map(([name, words]) =>
              name && words?.length ? (
                <WordGroup
                  key={name}
                  title={name}
                  words={words.map(({ word }) => word)}
                />
              ) : null
            )}
            {!done && <Loading ref={ref} />}
          </div>
          {!subscribed && (
            <Footer>
              The size of search history is limited to{" "}
              {configuration.searchHistory.limit} words in a free plan. Upgrade
              to a premium plan for infinite search history in{" "}
              <Link href="/settings">a settings page</Link>!
            </Footer>
          )}
        </div>
      ) : (
        <Message>
          There is no search history yet. Start searching words in{" "}
          <Link href="/search">a search page</Link>!
        </Message>
      )}
    </main>
  );
};
