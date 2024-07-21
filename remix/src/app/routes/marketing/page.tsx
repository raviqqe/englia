import styles from "./page.module.scss";
import { Link } from "~/app/components/Link.jsx";

export default (): JSX.Element => (
  <main className={styles.container}>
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
);
