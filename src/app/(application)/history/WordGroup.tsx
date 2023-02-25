import styles from "./WordGroup.module.scss";
import { WordLink } from "@/app/components";

interface IProps {
  title: string;
  words: string[];
}

export const WordGroup = ({ title, words }: IProps): JSX.Element => (
  <section className={styles.container}>
    <h2 className={styles.title}>{title}</h2>
    <ul className={styles.words}>
      {words.map((word) => (
        <li key={word}>
          <WordLink word={word} />
        </li>
      ))}
    </ul>
  </section>
);
