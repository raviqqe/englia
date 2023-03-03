import { WordLink } from "./WordLink.js";
import styles from "./WordLinkSet.module.scss.js";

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
