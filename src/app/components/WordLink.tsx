import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import styles from "./WordLink.module.scss";
import { LinkIcon } from "./icons/LinkIcon.js";

const Link = defaultImport(defaultLink);

interface IProps {
  word: string;
}

export const WordLink = ({ word }: IProps): JSX.Element => (
  <Link className={styles.container} href={`/search/${word}`}>
    {word}
    <LinkIcon />
  </Link>
);
