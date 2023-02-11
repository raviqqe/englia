"use client";

import { zip } from "lodash";
import { useMemo } from "react";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { useAsync } from "react-use";
import { WordGroup } from "./WordGroup";
import styles from "./page.module.scss";
import { Footer, Link, Loading, Message, Title } from "@/app/components";
import { useApplication, useAsyncIterable } from "@/app/hooks";
import { createTitle } from "@/app/utilities";
import configuration from "@/configuration.json";
import { groupSavedWords, ISavedWord } from "@/domain";
import * as time from "@/domain/time";

export const metadata = { title: createTitle("Search History") };

const getTimes = (): { name: string; time: Date }[] => [
  { name: "Today", time: time.getToday() },
  { name: "Yesterday", time: time.getYesterday() },
  { name: "This week", time: time.getThisWeek() },
  { name: "This month", time: time.getThisMonth() },
  { name: "This year", time: time.getThisYear() },
];
const restTimeName = "Even before...";

export default (): JSX.Element => {
  const application = useApplication();

  const { value: subscribed } = useAsync(
    async () => application?.subscriptionChecker.check(),
    [application]
  );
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
      <Title className={styles.title}>Search History</Title>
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
            {!done && <Loading className={styles.loading} ref={ref} />}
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
        <Message className={styles.message}>
          There is no search history yet. Start searching words in{" "}
          <Link href="/search">a search page</Link>!
        </Message>
      )}
    </main>
  );
};
