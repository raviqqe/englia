import styles from "./page.module.scss";
import { Link } from "@/app/components/Link.jsx";

export const runtime = "experimental-edge";

export default (): JSX.Element => (
  <main className={styles.container}>
    <ul className={styles.list}>
      <li>
        <Link href="/marketing/word-search">Word search</Link>
      </li>
      <li>
        <Link href="/marketing/examples">Examples</Link>
      </li>
      <li>
        <Link href="/marketing/search-history">Search history</Link>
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
