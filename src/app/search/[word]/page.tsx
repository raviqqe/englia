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

export default ({ params: { word } }: IProps): JSX.Element => (
  <main className={styles.container}>
    <SearchBar autoFocus={!word} />
    {word ? (
      <Suspense fallback={<Loading />}>
        <div className={styles.wordDefinition}>
          {/* @ts-expect-error server component */}
          <WordDefinitionList word={word} />
        </div>
      </Suspense>
    ) : (
      <div className={styles.iconContainer}>
        <Image
          alt="logo"
          className={styles.icon}
          height={iconSize}
          src="/icon.svg"
          width={iconSize}
        />
      </div>
    )}
  </main>
);
