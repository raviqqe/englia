import styles from "./Splash.module.scss";
// TODO Why can't we use @app/components?
import { SearchBar } from "@/app/components/SearchBar";
import { WordDefinition } from "@/app/(application)/search/[word]/WordDefinition";

interface IProps {
  word: string;
}

export const Splash = ({ word }: IProps): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.description}>
      <p className={styles.headline}>
        Search, learn, and memorize words{" "}
        <span className={styles.faster}>FASTER</span>{" "}
        <span className={styles.everywhere}>EVERYWHERE</span>.
      </p>
      <SearchBar />
    </div>
    <div className={styles.wordDefinition}>
      {/* @ts-expect-error server component */}
      <WordDefinition word={word} />
    </div>
  </section>
);
