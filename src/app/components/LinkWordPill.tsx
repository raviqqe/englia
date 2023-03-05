import Link from "next/link";
import styles from "./LinkWordPill.module.scss";
import { LinkIcon } from "./icons/LinkIcon";

interface IProps {
  word: string;
}

export const LinkWordPill = ({ word }: IProps): JSX.Element => (
  <li>
    <Link className={styles.container} href={`/definitions/${word}`}>
      {word}
      <LinkIcon />
    </Link>
  </li>
);
