"use client";

import { useAsync } from "react-use";
import { Loading } from "../components/Loading";
import { Message } from "../components/Message";
import { Title } from "../components/Title";
import { useLocalSearchHistory } from "../hooks";
import { useApplication } from "../hooks/application";
import { WordLink } from "./WordLink";
import styles from "./page.module.scss";
import { Link } from "@/app/components/Link";
import { useAsyncIterator } from "../hooks/async-iterator";

export default (): JSX.Element => {
  const application = useApplication();
  const history = useLocalSearchHistory();

  const signedIn = useAsync(async () =>
    application?.authenticationController.isSignedIn()
  );
  const { value: iterator } = useAsync(async () => {
    return application && signedIn
      ? application.searchHistoryRepository.list()
      : undefined;
  }, [application, signedIn]);
  const { value: remoteWords, load } = useAsyncIterator(iterator);
  const words = remoteWords ?? history.words;

  return (
    <main className={styles.container}>
      <Title>Search History</Title>
      {!words ? (
        <Loading />
      ) : words.length ? (
        <ul className={styles.wordList}>
          {words.map((word) => (
            <li key={word}>
              <WordLink word={word} />
            </li>
          ))}
        </ul>
      ) : (
        <Message>
          There is no search history yet. Start searching words in{" "}
          <Link href="/search">a search page</Link>!
        </Message>
      )}
    </main>
  );
};
