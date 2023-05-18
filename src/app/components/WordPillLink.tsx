import Link from "next/link";
import { memo } from "react";
import styles from "./WordPillLink.module.scss.js";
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
        // TODO Enable prefetch.
        prefetch={false}
        title={buildDefinitionLinkTitle(word)}
      >
        {word}
        <LinkIcon />
      </Link>
    </li>
  )
);
WordPillLink.displayName = "WordPillLink";
