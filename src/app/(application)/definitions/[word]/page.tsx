import classNames from "classnames";
import { type Metadata } from "next";
import { Suspense } from "react";
import { SearchPromotion } from "./SearchPromotion";
import styles from "./page.module.scss";
import { BreadcrumbList, Loading, Title } from "@/app/components";
import { SearchBar } from "@/app/components/client";
import { WordDefinition } from "@/app/components/server";
import { createTitle, decodeWordSlug } from "@/app/utilities";

export const generateMetadata = ({ params: { word } }: IProps): Metadata => ({
  title: createTitle([decodeWordSlug(word, ""), "Definitions"]),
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
      <div className={classNames(styles.searchBar, styles.top)}>
        <SearchBar basePath="/definitions" />
      </div>
      <div className={styles.content}>
        <Title>
          <BreadcrumbList segments={["Definitions", ...(word ? [word] : [])]} />
        </Title>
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
      </div>
      <div className={classNames(styles.searchBar, styles.bottom)}>
        <SearchBar basePath="/definitions" />
      </div>
    </main>
  );
};
