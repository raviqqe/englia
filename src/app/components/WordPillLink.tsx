import Link from "next/link";
import { memo } from "react";
import styles from "./WordPillLink.module.scss";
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
        prefetch={false}
        title={buildDefinitionLinkTitle(word)}
      >
        {word}
      </Link>
    </li>
  )
);
WordPillLink.displayName = "WordPillLink";
