import styles from "./WordGroup.module.scss";
import { LinkWordPill, WordPillSet } from "@/app/components";

interface IProps {
  title: string;
  words: string[];
}

export const WordGroup = ({ title, words }: IProps): JSX.Element => (
  <section className={styles.container}>
    <h2 className={styles.title}>{title}</h2>
    <div className={styles.words}>
      <WordPillSet>
        {words.map((word) => (
          <LinkWordPill key={word} word={word} />
        ))}
      </WordPillSet>
    </div>
  </section>
);
