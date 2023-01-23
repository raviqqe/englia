import { SearchBar } from "../SearchBar";
import { WordDefinition } from "../WordDefinition";
import styles from "./page.module.scss";

interface IProps {
  params: { word: string };
}

export default ({ params: { word } }: IProps): JSX.Element => (
  <main className={styles.container}>
    <SearchBar />
    {word && (
      <div className={styles["word-definition"]}>
        {/* @ts-expect-error server component */}
        <WordDefinition word={word} />
      </div>
    )}
  </main>
);
