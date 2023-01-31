"use client";

import { Roboto_Slab } from "@next/font/google";
import RawLink from "next/link";
import { HiOutlineExternalLink } from "react-icons/hi";
import { useAsync } from "react-use";
import { useLocalSearchHistory } from "../hooks";
import { useApplication } from "../hooks/application";
import styles from "./page.module.scss";
import { Link } from "@/app/components/Link";

const robotoSlab = Roboto_Slab({ subsets: ["latin"] });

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
      <h1 className={[styles.title, robotoSlab.className].join(" ")}>
        Search History
      </h1>
      {!words ? (
        <p className={styles.message}>Loading...</p>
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
        <p>
          There is no search history yet. Start searching words in{" "}
          <Link href="/search">a search page</Link>!
        </p>
      )}
    </main>
  );
};
