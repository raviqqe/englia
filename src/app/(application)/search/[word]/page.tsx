import Image from "next/image";
import { Suspense } from "react";
import { SearchBar } from "./SearchBar";
import { WordDefinitionList } from "./WordDefinitionList";
import styles from "./page.module.scss";
import { Loading } from "@/app/components/Loading";

const iconSize = 512;

interface IProps {
  params: {
    word: string;
  };
}

export default ({ params: { word } }: IProps): JSX.Element => {
  // TODO Remove this hack when SSG is fixed in Next.js.
  word = decodeURI(word) === "[word]" ? "" : word;

  return (
    <main className={styles.container}>
      <SearchBar autoFocus={!word} />
      {word ? (
        <Suspense fallback={<Loading className={styles.loading} />}>
          <div className={styles.definition}>
            {/* @ts-expect-error server component */}
            <WordDefinitionList word={word} />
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
