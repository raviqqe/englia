import styles from "./WordGroup.module.scss";
import { LinkWordPill, Section, WordPillSet } from "@/app/components";

interface IProps {
  title: string;
  words: string[];
}

export const WordGroup = ({ title, words }: IProps): JSX.Element => (
  <Section title={title}>
    <div className={styles.words}>
      <WordPillSet>
        {words.map((word) => (
          <LinkWordPill key={word} word={word} />
        ))}
      </WordPillSet>
    </div>
  </Section>
);
