import Link from "next/link";
import styles from "./WordLink.module.scss.js";
import { LinkIcon } from "./icons/LinkIcon.js";

interface IProps {
  word: string;
}

export const WordLink = ({ word }: IProps): JSX.Element => (
  <Link className={styles.container} href={`/search/${word}`}>
    {word}
    <LinkIcon />
  </Link>
);
