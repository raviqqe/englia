import Link from "next/link";
import styles from "./LinkWordPill.module.scss";
import { LinkIcon } from "./icons/LinkIcon";
import { buildDefinitionUrl } from "@//app/utilities";

interface IProps {
  word: string;
}

export const LinkWordPill = ({ word }: IProps): JSX.Element => (
  <li>
    <Link className={styles.container} href={buildDefinitionUrl(word)}>
      {word}
      <LinkIcon />
    </Link>
  </li>
);
