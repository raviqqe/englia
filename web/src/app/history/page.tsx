"use client";

import { Roboto_Slab } from "@next/font/google";
import Link from "next/link";
import { HiOutlineExternalLink } from "react-icons/hi";
import { useSearchHistory } from "../hooks";
import styles from "./page.module.scss";

const robotoSlab = Roboto_Slab({ subsets: ["latin"] });

export default (): JSX.Element => {
  const { words } = useSearchHistory();

  return (
    <main className={styles.container}>
      <h1 className={[styles.title, robotoSlab.className].join(" ")}>
        Search History
      </h1>
      {words.length ? (
        <ul className={styles.wordList}>
          {[...words].reverse().map((word) => (
            <li key={word}>
              <Link className={styles.word} href={`/search/${word}`}>
                {word}
                <HiOutlineExternalLink />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div>
          There is no search history yet. Start searching words in{" "}
          <Link href="/search">a search page</Link>!
        </div>
      )}
    </main>
  );
};
