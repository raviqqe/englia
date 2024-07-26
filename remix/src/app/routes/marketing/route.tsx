import styles from "./route.module.scss";
import { Link } from "~/app/components/Link.js";
import { Outlet, useMatches } from "@remix-run/react";

export default (): JSX.Element => {
  const matches = useMatches();

  return (
    <main className={styles.container}>
      {matches.length === 1 ? (
        <main className={styles.content}>
          <ul className={styles.list}>
            <li>
              <Link to="/marketing/word-search">Word search</Link>
            </li>
            <li>
              <Link to="/marketing/examples">Examples</Link>
            </li>
            <li>
              <Link to="/marketing/search-history">Search history</Link>
            </li>
            <li>
              <Link to="/marketing/word-lists">Word lists</Link>
            </li>
            <li>
              <Link to="/marketing/flashcards">Flashcards</Link>
            </li>
          </ul>
        </main>
      ) : (
        <Outlet />
      )}
    </main>
  );
};
