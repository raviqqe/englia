import styles from "./WordGroup.module.scss";
import { LinkWordPill, WordPillSet } from "@/app/components";
import { SectionTitle } from "@/app/components/SectionTitle";

interface IProps {
  title: string;
  words: string[];
}

export const WordGroup = ({ title, words }: IProps): JSX.Element => (
  <section className={styles.container}>
    <SectionTitle>{title}</SectionTitle>
    <div className={styles.words}>
      <WordPillSet>
        {words.map((word) => (
          <LinkWordPill key={word} word={word} />
        ))}
      </WordPillSet>
    </div>
  </section>
);
