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
import InfiniteScroll from "react-infinite-scroll-component";
import { useId } from "react";

export default (): JSX.Element => {
  const application = useApplication();
  const history = useLocalSearchHistory();

  const { value: signedIn } = useAsync(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );
  const { value: iterator } = useAsync(async () => {
    return application && signedIn
      ? application.searchHistoryRepository.list()
      : undefined;
  }, [application, signedIn]);
  const { value: remoteWords, done, next } = useAsyncIterator(iterator);
  useAsync(next, [iterator]);
  const words = remoteWords ?? history.words;
  const containerId = useId();

  return (
    <main className={styles.container} id={containerId}>
      <Title>Search History</Title>
      {!words ? (
        <Loading />
      ) : words.length ? (
        <InfiniteScroll
          style={{
            display: "flex",
          }}
          dataLength={words.length}
          hasMore={done}
          loader={<Loading />}
          next={next}
          scrollableTarget={containerId}
        >
          {words.map((word) => (
            <WordLink key={word} word={word} />
          ))}
        </InfiniteScroll>
      ) : (
        <Message>
          There is no search history yet. Start searching words in{" "}
          <Link href="/search">a search page</Link>!
        </Message>
      )}
    </main>
  );
};
