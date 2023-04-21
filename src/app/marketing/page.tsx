import { Link } from "../components";

export default (): JSX.Element => (
  <main>
    <ul>
      <li>
        <Link href="/marketing/word-search">Fast word search</Link>
        <Link href="/marketing/examples">AI-generated examples</Link>
        <Link href="/marketing/search-history">search-history</Link>
        <Link href="/marketing/word-lists">Word lists</Link>
        <Link href="/marketing/flashcards">Flashcards</Link>
      </li>
    </ul>
  </main>
);
