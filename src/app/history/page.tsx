"use client";

import { useEffect, useState } from "react";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { useAsync } from "react-use";
import { Loading } from "../components/Loading";
import { Message } from "../components/Message";
import { Title } from "../components/Title";
import { useLocalSearchHistory } from "../hooks";
import { useApplication } from "../hooks/application";
import { useAsyncIterator } from "../hooks/async-iterator";
import { WordLink } from "./WordLink";
import styles from "./page.module.scss";
import { Link } from "@/app/components/Link";

export default (): JSX.Element => {
  const application = useApplication();
  const history = useLocalSearchHistory();

  const { value: signedIn } = useAsync(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );

  const [iterator, setIterator] = useState<
    AsyncIterator<string[], void> | undefined
  >(undefined);
  useEffect(() => {
    if (application && signedIn) {
      setIterator(application.searchHistoryRepository.list());
    }
  }, [application, signedIn]);

  const {
    value: remoteWords,
    done,
    next,
    loading,
  } = useAsyncIterator(iterator);

  const words = remoteWords ?? history.words;

  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  return (
    <main className={styles.container}>
      <Title className={styles.title}>Search History</Title>
      {words.length ? (
        <div className={styles.wordListContainer}>
          <ul className={styles.wordList}>
            {words.map((word) => (
              <li key={word}>
                <WordLink word={word} />
              </li>
            ))}
          </ul>
          {!done && (
            <div ref={ref}>
              <Loading className={styles.loading} />
            </div>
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
