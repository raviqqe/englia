import { Link } from "../components";
import styles from "./page.module.scss";

export default (): JSX.Element => (
  <main className={styles.container}>
    <ul>
      <li>
        <Link href="/marketing/word-search">Fast word search</Link>
      </li>
      <li>
        <Link href="/marketing/examples">AI-generated examples</Link>
      </li>
      <li>
        <Link href="/marketing/search-history">search-history</Link>
      </li>
      <li>
        <Link href="/marketing/word-lists">Word lists</Link>
      </li>
      <li>
        <Link href="/marketing/flashcards">Flashcards</Link>
      </li>
    </ul>
  </main>
);
