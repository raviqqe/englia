"use client";

import * as configuration from "@dictionary/application/configuration";
import * as time from "@dictionary/domain";
import { groupSavedWords, type SavedWord } from "@dictionary/domain";
import { map, zip } from "@raviqqe/loscore";
import { defaultImport } from "default-import";
import { type ReactNode, useMemo } from "react";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import { Footer } from "../Footer.jsx";
import { LimitMessage } from "../LimitMessage.jsx";
import { Link } from "../Link.jsx";
import { Loading } from "../Loading.jsx";
import { Message } from "../Message.jsx";
import { WordGroup } from "../WordGroup.jsx";
import { WordPillLink } from "../WordPillLink.jsx";
import styles from "./SearchHistory.module.css";
import { useFlatAsyncIterable } from "@/app/hooks/async-iterable.js";
import { useFake } from "@/app/hooks/fake.js";
import { useSettings } from "@/app/hooks/settings.jsx";
import { searchHistoryLister } from "@/main/client/search-history-lister.js";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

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
    [],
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
        {[
          ...map(
            zip(
              [...times.map((time) => time.name), restTimeName],
              groupSavedWords(
                words,
                times.map((time) => time.time),
              ),
            ),
            ([name, words]) =>
              name && words?.length ? (
                <WordGroup key={name} title={name}>
                  {words.map(
                    ({ word }) =>
                      renderWord?.(word) ?? (
                        <WordPillLink key={word} word={word} />
                      ),
                  )}
                </WordGroup>
              ) : null,
          ),
        ]}
        {!done && <Loading ref={ref} />}
      </div>
      {!settings.loading.signedIn && !settings.signedIn && (
        <Footer>
          <LimitMessage
            limit={configuration.searchHistory.limit}
            size="size"
            subject="search history"
            unit="words"
          />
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
