import Link from "next/link";
import { memo } from "react";
import styles from "./WordPillLink.module.scss";
import { LinkIcon } from "./icons/LinkIcon";
import {
  buildDefinitionLinkTitle,
  buildDefinitionUrl,
  buildSynonymLinkTitle,
  buildSynonymUrl,
} from "@//app/utilities";

interface Props {
  word: string;
  type?: "definition" | "synonym";
}

export const WordPillLink = memo(
  ({ word, type }: Props): JSX.Element => (
    <li>
      <Link
        className={styles.container}
        {...(type === "synonym"
          ? {
              href: buildSynonymUrl(word),
              title: buildSynonymLinkTitle(word),
            }
          : {
              href: buildDefinitionUrl(word),
              title: buildDefinitionLinkTitle(word),
            })}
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
