"use client";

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
import { useVisible } from "../hooks/visible";
import { useState } from "react";

export default (): JSX.Element => {
  const application = useApplication();
  const history = useLocalSearchHistory();

  const { value: signedIn } = useAsync(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );
  const { value: iterator } = useAsync(
    async () =>
      application && signedIn
        ? application.searchHistoryRepository.list()
        : undefined,
    [application, signedIn]
  );
  const {
    value: remoteWords,
    done,
    loading,
    next,
  } = useAsyncIterator(iterator);

  useAsync(next, [iterator]);

  const words = remoteWords ?? history.words;
  const [loadingElement, setLoadingElement] = useState<HTMLElement | null>(
    null
  );
  const visible = useVisible(loadingElement);

  useAsync(async () => {
    if (visible) {
      await next();
    }
  }, [visible]);

  return (
    <main className={styles.container}>
      <Title className={styles.title}>Search History</Title>
      {loading ? (
        <Loading className={styles.loading} />
      ) : words.length ? (
        <div className={styles.wordListContainer}>
          <ul className={styles.wordList}>
            {words.map((word) => (
              <li key={word}>
                <WordLink word={word} />
              </li>
            ))}
          </ul>
          {!done && (
            <div ref={(ref) => setLoadingElement(ref)}>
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
