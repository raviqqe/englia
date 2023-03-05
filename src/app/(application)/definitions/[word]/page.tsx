import classNames from "classnames";
import { type Metadata } from "next";
import { Suspense } from "react";
import { SearchPromotion } from "./SearchPromotion";
import styles from "./page.module.scss";
import { Loading, Title } from "@/app/components";
import { SearchBar } from "@/app/components/client";
import { WordDefinition } from "@/app/components/server";
import {
  createTitle,
  decodeWordSlug,
  generateWordDefinitionDescription,
} from "@/app/utilities";
import { initializeServerApplication } from "@/server";

export const generateMetadata = async ({
  params: { word },
}: IProps): Promise<Metadata> => {
  word = decodeWordSlug(word, "");
  const { wordSearcher } = await initializeServerApplication();

  return {
    description: generateWordDefinitionDescription(
      word,
      await wordSearcher.search(word)
    ),
    title: createTitle([word, "Definitions"]),
  };
};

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
        {word ? (
          <Suspense
            fallback={
              <div className={styles.loading}>
                <Loading />
              </div>
            }
          >
            {/* @ts-expect-error server component */}
            <WordDefinition actionable={true} word={word} />
          </Suspense>
        ) : (
          <>
            <Title>Definitions</Title>
            <div className={styles.promotion}>
              <SearchPromotion />
            </div>
          </>
        )}
      </div>
      <div className={classNames(styles.searchBar, styles.bottom)}>
        <SearchBar basePath="/definitions" />
      </div>
    </main>
  );
};
