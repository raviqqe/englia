import styles from "./Splash.module.scss";
// TODO Why can't we use @app/components?
import { SearchBar } from "@/app/components";
import { WordDefinition } from "@/app/(application)/search/[word]/WordDefinition";
import { Suspense } from "react";
import { Loading } from "@/app/components";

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
      <Suspense
        fallback={
          <div className={styles.loading}>
            <Loading />
          </div>
        }
      >
        {/* @ts-expect-error server component */}
        <WordDefinition word={word} />
      </Suspense>
    </div>
  </section>
);
