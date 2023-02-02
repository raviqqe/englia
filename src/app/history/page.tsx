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

export default (): JSX.Element => {
  const application = useApplication();
  const history = useLocalSearchHistory();

  const { value: signedIn } = useAsync(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );
  const { value: iterator, loading } = useAsync(
    async () =>
      application && signedIn
        ? application.searchHistoryRepository.list()
        : undefined,
    [application, signedIn]
  );
  const { value: remoteWords, next } = useAsyncIterator(iterator);
  useAsync(next, [iterator]);
  const words = remoteWords ?? history.words;

  return (
    <main className={styles.container}>
      <Title className={styles.title}>Search History</Title>
      {loading ? (
        <Loading className={styles.loading} />
      ) : words.length ? (
        <ul className={styles.wordList}>
          {words.map((word) => (
            <li key={word}>
              <WordLink word={word} />
            </li>
          ))}
        </ul>
      ) : (
        <Message className={styles.message}>
          There is no search history yet. Start searching words in{" "}
          <Link href="/search">a search page</Link>!
        </Message>
      )}
    </main>
  );
};
