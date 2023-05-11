import Link from "next/link";
import { memo } from "react";
import styles from "./WordPillLink.module.scss";
import { LinkIcon } from "./icons/LinkIcon";
import { buildDefinitionLinkTitle, buildDefinitionUrl } from "@//app/utilities";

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
        // TODO Enable prefetch.
        prefetch={false}
      >
        {word}
        <LinkIcon />
      </Link>
    </li>
  )
);
WordPillLink.displayName = "WordPillLink";
