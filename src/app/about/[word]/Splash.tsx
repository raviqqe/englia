import { Suspense } from "react";
import styles from "./Splash.module.scss";
import { WordDefinition } from "@/app/(application)/search/[word]/WordDefinition";
import { Loading } from "@/app/components";
// TODO Why can't we use @app/components?
import { SearchBar } from "@/app/components/SearchBar";
import classNames from "classnames/bind";

const defaultWord = "infinity";
const classes = classNames.bind(styles);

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
    <div className={classes("wordDefinition", { animated: !word })}>
      <Suspense
        fallback={
          <div className={styles.loading}>
            <Loading />
          </div>
        }
      >
        {/* @ts-expect-error server component */}
        <WordDefinition word={word || defaultWord} />
      </Suspense>
    </div>
  </section>
);
