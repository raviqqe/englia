import Link from "next/link.js";
import { memo } from "react";
import styles from "./WordPillLink.module.scss";
import { LinkIcon } from "./icons/LinkIcon.js";
import { buildDefinitionLinkTitle, buildDefinitionUrl } from "@//app/utilities.js";

interface Props {
  word: string;
}

export const WordPillLink = memo(
  ({ word }: Props): JSX.Element => (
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
  )
);
WordPillLink.displayName = "WordPillLink";
