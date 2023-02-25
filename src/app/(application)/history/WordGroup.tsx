import styles from "./WordGroup.module.scss";
import { WordLinkSet } from "@/app/components/WordListSet";

interface IProps {
  title: string;
  words: string[];
}

export const WordGroup = ({ title, words }: IProps): JSX.Element => (
  <section className={styles.container}>
    <h2 className={styles.title}>{title}</h2>
    <div className={styles.words}>
      <WordLinkSet words={words} />
    </div>
  </section>
);
