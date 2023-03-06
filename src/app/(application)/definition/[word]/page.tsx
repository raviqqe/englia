import { type Metadata } from "next";
import { Suspense } from "react";
import styles from "./page.module.scss";
import { Loading } from "@/app/components";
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
  return (
    <Suspense
      fallback={
        <div className={styles.loading}>
          <Loading />
        </div>
      }
    >
      {/* @ts-expect-error server component */}
      <WordDefinition actionable={true} word={decodeWordSlug(word, "")} />
    </Suspense>
  );
};
