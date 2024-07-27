import { Link } from "@remix-run/react";
import { memo } from "react";
import styles from "./WordPillLink.module.scss";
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
