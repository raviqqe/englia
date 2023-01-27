"use client";

import { Link } from "@/app/components/Link";
import { useSearchHistory } from "../hooks";
import styles from "./page.module.scss";

export default (): JSX.Element => {
  const history = useSearchHistory();

  return (
    <div className={styles.container}>
      {history.words.length ? (
        history.words.map((word) => (
          <Link href={`/search/${word}`}>{word}</Link>
        ))
      ) : (
        <div>
          There is no search history yet. Start searching words in{" "}
          <Link href="/search">a search page</Link>!
        </div>
      )}
    </div>
  );
};
