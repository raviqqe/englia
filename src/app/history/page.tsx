"use client";

import useInfiniteScroll from "react-infinite-scroll-hook";
import { useAsync } from "react-use";
import { Footer } from "../components/Footer";
import { Loading } from "../components/Loading";
import { Message } from "../components/Message";
import { Title } from "../components/Title";
import { useApplication } from "../hooks/application";
import { useAsyncIterator } from "../hooks/async-iterator";
import { WordLink } from "./WordLink";
import styles from "./page.module.scss";
import { Link } from "@/app/components/Link";
import configuration from "@/configuration.json";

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

  return (
    <main className={styles.container}>
      <Title className={styles.title}>Search History</Title>
      {!words ? (
        <Loading className={styles.loading} ref={ref} />
      ) : words.length ? (
        <div className={styles.content}>
          <div className={styles.innerContent}>
            <div className={styles.wordListContainer}>
              <ul className={styles.wordList}>
                {words.map((word) => (
                  <li key={word.word}>
                    <WordLink word={word.word} />
                  </li>
                ))}
              </ul>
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
