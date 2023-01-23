import WordDefinition from "../WordDefinition";
import SearchBar from "../SearchBar";
import styles from "./page.module.scss";

interface IProps {
  params: { word: string };
}

export default ({ params: { word } }: IProps) => (
  <main className={styles.container}>
    <SearchBar />
    {/* @ts-expect-error */}
    {word && <WordDefinition word={word} />}
  </main>
);
