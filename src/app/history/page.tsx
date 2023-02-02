"use client";

import useInfiniteScroll from "react-infinite-scroll-hook";
import { useAsync } from "react-use";
import { Loading } from "../components/Loading";
import { Message } from "../components/Message";
import { Title } from "../components/Title";
import { useApplication } from "../hooks/application";
import { useAsyncIterator } from "../hooks/async-iterator";
import { WordLink } from "./WordLink";
import styles from "./page.module.scss";
import { Link } from "@/app/components/Link";

export default (): JSX.Element => {
  const application = useApplication();

  const { value: signedIn } = useAsync(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );

  const { value: iterator } = useAsync(async () => {
    return application && signedIn
      ? await application.searchHistoryLister.list()
      : undefined;
  }, [application, signedIn]);

  const { value: words, done, next, loading } = useAsyncIterator(iterator);

  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  return (
    <main className={styles.container}>
      <Title className={styles.title}>Search History</Title>
      {words?.length ? (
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
