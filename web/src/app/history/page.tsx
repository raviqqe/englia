"use client";

import { Link } from "@/app/components/Link";
import { useSearchHistory } from "../hooks";
import styles from "./page.module.scss";

export default (): JSX.Element => {
  const { words } = useSearchHistory();

  return (
    <div className={styles.container}>
      {words.length ? (
        [...words]
          .reverse()
          .map((word) => <Link href={`/search/${word}`}>{word}</Link>)
      ) : (
        <div>
          There is no search history yet. Start searching words in{" "}
          <Link href="/search">a search page</Link>!
        </div>
      )}
    </div>
  );
};
