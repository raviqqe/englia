import { Suspense } from "react";
import styles from "./Splash.module.scss";
import { Link, Loading } from "@/app/components";
import { SearchBar } from "@/app/components/client";
import { WordDefinition } from "@/app/components/server";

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
      <div className={styles.linkContainer}>
        <Link href={"/definitions/" + word}>View in App</Link>
      </div>
    </div>
  </section>
);
