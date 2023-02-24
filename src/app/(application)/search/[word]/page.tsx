import { Suspense } from "react";
import { SearchPromotion } from "./SearchPromotion";
import styles from "./page.module.scss";
import { Loading } from "@/app/components";
import { SearchBar } from "@/app/components/client";
import { WordDefinition } from "@/app/components/server";
import { Metadata } from "next";
import { createTitle } from "@/app/utilities";

export const generateMetadata = ({ params: { word } }: IProps): Metadata => ({
  title: createTitle([word, "Search"]),
});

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
      <SearchBar basePath="/search" />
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
