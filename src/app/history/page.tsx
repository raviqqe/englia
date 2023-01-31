"use client";

import { Roboto_Slab } from "@next/font/google";
import RawLink from "next/link";
import { HiOutlineExternalLink } from "react-icons/hi";
import { useLocalSearchHistory } from "../hooks";
import {
  ApplicationContext,
  useApplicationInitialization,
} from "../hooks/application";
import styles from "./page.module.scss";
import { Link } from "@/app/components/Link";
import { useAsync } from "react-use";

const robotoSlab = Roboto_Slab({ subsets: ["latin"] });

export default (): JSX.Element => {
  const application = useApplicationInitialization();
  const localHistory = useLocalSearchHistory();

  const { value: words } = useAsync(async () => {
    if (!application) {
      return null;
    } else if (!application.authenticationController.isSignedIn()) {
      return localHistory.words;
    }

    return application.searchHistoryRepository.list(new Date());
  }, [application]);

  return (
    <ApplicationContext.Provider value={application ?? null}>
      <main className={styles.container}>
        <h1 className={[styles.title, robotoSlab.className].join(" ")}>
          Search History
        </h1>
        {words?.length ? (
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
    </ApplicationContext.Provider>
  );
};
