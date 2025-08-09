import { type JSX, memo } from "react";
import { Link } from "react-router";
import {
  buildDefinitionLinkTitle,
  buildDefinitionUrl,
} from "~//app/utility.js";
import { LinkIcon } from "./icons/LinkIcon.js";
import styles from "./WordPillLink.module.css";

interface Props {
  word: string;
}

export const WordPillLink = memo(
  ({ word }: Props): JSX.Element => (
    <li>
      <Link
        className={styles.root}
        prefetch="viewport"
        title={buildDefinitionLinkTitle(word)}
        to={buildDefinitionUrl(word)}
      >
        {word}
        <LinkIcon />
      </Link>
    </li>
  ),
);
WordPillLink.displayName = "WordPillLink";
