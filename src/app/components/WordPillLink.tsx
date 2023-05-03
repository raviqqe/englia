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
        href={
          type === "synonym" ? buildSynonymUrl(word) : buildDefinitionUrl(word)
        }
        title={
          type === "synonym"
            ? buildSynonymLinkTitle(word)
            : buildDefinitionLinkTitle(word)
        }
      >
        {word}
        <LinkIcon />
      </Link>
    </li>
  )
);
WordPillLink.displayName = "WordPillLink";
