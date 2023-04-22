"use client";

import { zip } from "lodash-unified";
import { type ReactNode, useMemo } from "react";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { Footer } from "../Footer";
import { Link } from "../Link";
import { Loading } from "../Loading";
import { Message } from "../Message";
import { WordGroup } from "../WordGroup";
import { WordPillLink } from "../WordPillLink";
import styles from "./SearchHistory.module.scss";
import { useFake, useFlatAsyncIterable, useSettings } from "@/app/hooks";
import configuration from "@/configuration.json";
import { groupSavedWords, type SavedWord } from "@/domain";
import * as time from "@/domain/time";
import { searchHistoryLister } from "@/main/client";

const getTimes = (): { name: string; time: Date }[] => [
  { name: "Today", time: time.getToday() },
  { name: "Yesterday", time: time.getYesterday() },
  { name: "This week", time: time.getThisWeek() },
  { name: "This month", time: time.getThisMonth() },
  { name: "This year", time: time.getThisYear() },
];
const restTimeName = "Even before...";

const fakeWords: SavedWord[] = configuration.fake.words.map((word) => ({
  time: new Date(),
  word,
}));

interface Props {
  renderWord?: (word: string) => ReactNode;
}

export const SearchHistory = ({ renderWord }: Props): JSX.Element => {
  const settings = useSettings();
  const iterable = useMemo<AsyncIterable<SavedWord[]> | undefined>(
    () => searchHistoryLister.list(),
    []
  );
  const { value, done, next, loading } = useFlatAsyncIterable(iterable);

  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });
  const times = getTimes();

  const fake = useFake();
  const words = fake ? fakeWords : value;

  return !words ? (
    <Loading ref={ref} />
  ) : words.length ? (
    <div className={styles.container}>
      <div className={styles.wordGroups}>
        {zip(
          [...times.map((time) => time.name), restTimeName],
          groupSavedWords(
            words,
            times.map((time) => time.time)
          )
        ).map(([name, words]) =>
          name && words?.length ? (
            <WordGroup key={name} title={name}>
              {words.map(({ word }) =>
                renderWord ? (
                  renderWord(word)
                ) : (
                  <WordPillLink key={word} word={word} />
                )
              )}
            </WordGroup>
          ) : null
        )}
        {!done && <Loading ref={ref} />}
      </div>
      {!settings.loading.subscribed && !settings.subscribed && (
        <Footer>
          The size of search history is limited to{" "}
          {configuration.searchHistory.limit} words in a free plan. Upgrade to a
          premium plan for infinite search history in{" "}
          <Link href="/profile">a profile page</Link>!
        </Footer>
      )}
    </div>
  ) : (
    <Message>
      There is no search history yet. Start searching words in{" "}
      <Link href="/definition">a definitions page</Link>!
    </Message>
  );
};
