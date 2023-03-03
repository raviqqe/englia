import { type Metadata } from "next";
import { Suspense } from "react";
import { SearchPromotion } from "./SearchPromotion.js";
import styles from "./page.module.scss";
import { SearchBar } from "@/app/components/client/index.js";
import { Loading } from "@/app/components/index.js";
import { WordDefinition } from "@/app/components/server/index.js";
import { createTitle, decodeWordSlug } from "@/app/utilities.js";

export const generateMetadata = ({ params: { word } }: IProps): Metadata => ({
  title: createTitle([decodeWordSlug(word, ""), "Search"]),
});

// TODO Is this necessary to enable SSG?
export const generateStaticParams = (): never[] => [];

interface IProps {
  params: {
    word: string;
  };
}

export default ({ params: { word } }: IProps): JSX.Element => {
  word = decodeWordSlug(word, "");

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
            <WordDefinition actionable={true} word={word} />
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
