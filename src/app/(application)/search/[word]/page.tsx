import Image from "next/image";
import { Suspense } from "react";
import { SearchBar } from "./SearchBar";
import { WordDefinition } from "./WordDefinition";
import styles from "./page.module.scss";
import { Loading } from "@/app/components";
import { createTitle } from "@/app/utilities";

export const generateMetadata = ({
  params,
}: {
  params?: { word: string };
}): { title: string } => ({
  title: createTitle(params?.word ?? ""),
});

const iconSize = 512;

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
        <div className={styles.icon}>
          <Image
            alt="logo"
            height={iconSize}
            src="/icon.svg"
            width={iconSize}
          />
        </div>
      )}
    </main>
  );
};
