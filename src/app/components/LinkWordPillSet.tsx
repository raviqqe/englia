import { LinkWordPill } from "./LinkWordPill";
import styles from "./LinkWordPillSet.module.scss";

interface IProps {
  words: string[];
}

export const LinkWordPillSet = ({ words }: IProps): JSX.Element => (
  <ul className={styles.container}>
    {words.map((word) => (
      <li key={word}>
        <LinkWordPill word={word} />
      </li>
    ))}
  </ul>
);
