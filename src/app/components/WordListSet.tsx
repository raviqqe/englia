import { WordLink } from "./WordLink";
import styles from "./WordListSet.module.scss";

interface IProps {
  words: string[];
}

export const WordLinkSet = ({ words }: IProps): JSX.Element => (
  <ul className={styles.container}>
    {words.map((word) => (
      <li key={word}>
        <WordLink word={word} />
      </li>
    ))}
  </ul>
);
