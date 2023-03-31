import Link from "next/link";
import styles from "./WordPillLink.module.scss";
import { LinkIcon } from "./icons/LinkIcon";
import { buildDefinitionLinkTitle, buildDefinitionUrl } from "@//app/utilities";

interface Props {
  word: string;
}

export const WordPillLink = ({ word }: Props): JSX.Element => (
  <li>
    <Link
      className={styles.container}
      href={buildDefinitionUrl(word)}
      title={buildDefinitionLinkTitle(word)}
    >
      {word}
      <LinkIcon />
    </Link>
  </li>
);
