import { type JSX, memo } from "react";
import { Link } from "react-router";
import styles from "./WordPillLink.module.css";
import { LinkIcon } from "./icons/LinkIcon.js";
import {
  buildDefinitionLinkTitle,
  buildDefinitionUrl,
} from "~//app/utility.js";

interface Props {
  word: string;
}

export const WordPillLink = memo(
  ({ word }: Props): JSX.Element => (
    <li>
      <Link
        className={styles.container}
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
