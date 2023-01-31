"use client";

import RawLink from "next/link";
import { HiOutlineExternalLink } from "react-icons/hi";
import { useAsync } from "react-use";
import { useLocalSearchHistory } from "../hooks";
import { useApplication } from "../hooks/application";
import styles from "./page.module.scss";
import { Link } from "@/app/components/Link";
import { Title } from "../components/Title";
import { ReactNode } from "react";

const Message = ({ children }: { children: ReactNode }): JSX.Element => (
  <p className={styles.message}>{children}</p>
);

export default (): JSX.Element => {
  const application = useApplication();
  const history = useLocalSearchHistory();

  const { value: words } = useAsync(async () => {
    if (!application) {
      return null;
    } else if (!(await application.authenticationController.isSignedIn())) {
      return history.words;
    }

    return application.searchHistoryRepository.list(new Date());
  }, [application]);

  return (
    <main className={styles.container}>
      <Title>Search History</Title>
      {!words ? (
        <Message>Loading...</Message>
      ) : words.length ? (
        <ul className={styles.wordList}>
          {[...words].reverse().map((word) => (
            <li key={word}>
              <RawLink className={styles.word} href={`/search/${word}`}>
                {word}
                <HiOutlineExternalLink />
              </RawLink>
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
