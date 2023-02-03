"use client";

import { zip } from "lodash";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { useAsync } from "react-use";
import { Footer } from "../components/Footer";
import { Loading } from "../components/Loading";
import { Message } from "../components/Message";
import { Title } from "../components/Title";
import { useApplication } from "../hooks/application";
import { useAsyncIterator } from "../hooks/async-iterator";
import { WordGroup } from "./WordGroup";
import { WordLink } from "./WordLink";
import styles from "./page.module.scss";
import { Link } from "@/app/components/Link";
import configuration from "@/configuration.json";
import { groupSavedWords } from "@/domain";
import * as time from "@/domain/time";

const getTimes = (): { name: string; time: Date }[] => [
  { name: "Today", time: time.getToday() },
  { name: "This week", time: time.getThisWeek() },
  { name: "This month", time: time.getThisMonth() },
  { name: "This year", time: time.getThisYear() },
];
const restTimeName: string = "Even before...";

export default (): JSX.Element => {
  const application = useApplication();

  const { value: signedIn } = useAsync(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );
  const { value: iterator } = useAsync(
    async () => application?.searchHistoryLister.list(),
    [application]
  );
  const { value: words, done, next, loading } = useAsyncIterator(iterator);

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
          <div className={styles.innerContent}>
            <div className={styles.wordListContainer}>
              {zip(
                [...times.map((time) => time.name), restTimeName],
                groupSavedWords(
                  words,
                  times.map((time) => time.time)
                )
              ).map(([name, words]) =>
                name && words?.length ? (
                  <WordGroup key={name} title={name}>
                    <ul className={styles.wordList}>
                      {words.map((word) => (
                        <li key={word.word}>
                          <WordLink word={word.word} />
                        </li>
                      ))}
                    </ul>
                  </WordGroup>
                ) : null
              )}
              {!done && <Loading className={styles.loading} ref={ref} />}
            </div>
            {!signedIn && (
              <Footer className={styles.footer}>
                The size of local search history is limited to{" "}
                {configuration.localSearchHistoryLimit} words.
              </Footer>
            )}
          </div>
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
