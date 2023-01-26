import { Suspense } from "react";
import { SearchBar } from "./SearchBar";
import { WordDefinitionList } from "./WordDefinitionList";
import styles from "./page.module.scss";
import Image from "next/image";

const iconSize = 512;

interface IProps {
  params: {
    word: string;
  };
}

export default ({ params: { word } }: IProps): JSX.Element => (
  <main className={styles.container}>
    <SearchBar autoFocus={!word} />
    {word ? (
      <Suspense fallback={<div className={styles.loader}>Loading...</div>}>
        <div className={styles["word-definition"]}>
          {/* @ts-expect-error server component */}
          <WordDefinitionList word={word} />
        </div>
      </Suspense>
    ) : (
      <div className={styles.iconContainer}>
        <Image
          className={styles.icon}
          src="/icon.svg"
          alt="logo"
          width={iconSize}
          height={iconSize}
        />
      </div>
    )}
  </main>
);
