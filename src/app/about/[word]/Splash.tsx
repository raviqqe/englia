import { Suspense } from "react";
import styles from "./Splash.module.scss";
import { WordDefinition } from "@/app/(application)/search/[word]/WordDefinition";
import { Link, Loading } from "@/app/components";
// TODO Why can't we use @app/components?
import { SearchBar } from "@/app/components/SearchBar";

interface IProps {
  word: string;
}

export const Splash = ({ word }: IProps): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.description}>
      <p className={styles.headline}>
        Search, learn, and memorize words{" "}
        <span className={styles.faster}>FASTER</span>{" "}
        <span className={styles.anywhere}>ANYWHERE</span>.
      </p>
      <SearchBar basePath="/about" />
    </div>
    <div className={styles.wordDefinitionContainer}>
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
      <Link href={"/search/" + word}>View in App</Link>
    </div>
  </section>
);
