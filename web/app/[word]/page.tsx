import WordDefinition from "../WordDefinition";
import SearchBar from "../SearchBar";
import styles from "./page.module.scss";

interface IProps {
  params: { word: string };
}

export default ({ params: { word } }: IProps) => (
  <main className={styles.container}>
    <SearchBar />
    {word && (
      <div className={styles["word-definition"]}>
        {/* @ts-expect-error */}
        <WordDefinition word={word} />
      </div>
    )}
  </main>
);
