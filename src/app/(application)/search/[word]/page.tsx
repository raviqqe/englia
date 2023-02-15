import { Suspense } from "react";
import { SearchPromotion } from "./SearchPromotion";
import { WordDefinition } from "./WordDefinition";
import styles from "./page.module.scss";
// TODO Why can't we use @app/components?
import { SearchBar } from "@/app/components/SearchBar";
import { Loading } from "@/app/components";

interface IProps {
  params: {
    word: string;
  };
}

export default ({ params: { word } }: IProps): JSX.Element => {
  // On SSG, Next.js passes a slug of `[word]`.
  word = decodeURI(word) === "[word]" ? "" : word;

  return (
    <main className={styles.container}>
      <SearchBar />
      {word ? (
        <Suspense
          fallback={
            <div className={styles.loading}>
              <Loading />
            </div>
          }
        >
          <div className={styles.definition}>
            {/* @ts-expect-error server component */}
            <WordDefinition word={word} />
          </div>
        </Suspense>
      ) : (
        <div className={styles.promotion}>
          <SearchPromotion />
        </div>
      )}
    </main>
  );
};
