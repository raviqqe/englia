import { Suspense } from "react";
import { SearchBar } from "./SearchBar";
import { WordDefinition } from "./WordDefinition";
import styles from "./page.module.scss";

interface IProps {
  params: { word: string };
}

export default ({ params: { word } }: IProps): JSX.Element => (
  <main className={styles.container}>
    <SearchBar autoFocus={!word} />
    {word && (
      <Suspense fallback={<div className={styles.loader}>Loading...</div>}>
        <div className={styles["word-definition"]}>
          {/* @ts-expect-error server component */}
          <WordDefinition word={word} />
        </div>
      </Suspense>
    )}
  </main>
);
