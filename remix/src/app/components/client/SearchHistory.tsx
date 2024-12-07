import configuration from "@dictionary/application/configuration";
import * as time from "@dictionary/domain";
import { groupSavedWords, type SavedWord } from "@dictionary/domain";
import { defaultImport } from "default-import";
import { zip } from "es-toolkit";
import { type JSX, type ReactNode, useMemo } from "react";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import { Footer } from "../Footer.js";
import { LimitMessage } from "../LimitMessage.js";
import { Link } from "../Link.js";
import { Loading } from "../Loading.js";
import { Message } from "../Message.js";
import { WordGroup } from "../WordGroup.js";
import { WordPillLink } from "../WordPillLink.js";
import styles from "./SearchHistory.module.css";
import { useFlatAsyncIterable } from "~/app/hooks/async-iterable.js";
import { useFake } from "~/app/hooks/fake.js";
import { useSettings } from "~/app/hooks/settings.js";
import { searchHistoryLister } from "~/main/client/search-history-lister.js";
import { WordPillList } from "../WordPillList.js";
import { WordDefinitionPreviewList } from "../WordDefinitionPreviewList.js";
import { WordDefinitionPreview } from "./WordDefinitionPreview.js";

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
  preview?: boolean;
  renderWord?: (word: string) => ReactNode;
}

export const SearchHistory = ({ preview, renderWord }: Props): JSX.Element => {
  const settings = useSettings();
  const iterable = useMemo<AsyncIterable<SavedWord[]> | undefined>(
    () => searchHistoryLister.list(),
    [],
  );
  const { done, loading, next, value } = useFlatAsyncIterable(iterable);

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
          [...times.map(({ name }) => name), restTimeName],
          groupSavedWords(
            words,
            times.map(({ time }) => time),
          ),
        ).map(([name, words]) =>
          name && words?.length ? (
            <WordGroup key={name} title={name}>
              {preview ? (
                <WordDefinitionPreviewList>
                  {words.map(
                    ({ word }) =>
                      renderWord?.(word) ?? (
                        <WordDefinitionPreview key={word} word={word} />
                      ),
                  )}
                </WordDefinitionPreviewList>
              ) : (
                <WordPillList>
                  {words.map(
                    ({ word }) =>
                      renderWord?.(word) ?? (
                        <WordPillLink key={word} word={word} />
                      ),
                  )}
                </WordPillList>
              )}
            </WordGroup>
          ) : null,
        )}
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
      <Link to="/definition">a definitions page</Link>!
    </Message>
  );
};
