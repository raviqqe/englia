"use client";

import { Roboto_Slab } from "@next/font/google";
import RawLink from "next/link";
import { Link } from "@/app/components/Link";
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
