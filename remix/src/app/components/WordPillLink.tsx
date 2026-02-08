import { type JSX, memo } from "react";
import { Link } from "react-router";
import {
  buildAntonymLinkTitle,
  buildAntonymUrl,
  buildDefinitionLinkTitle,
  buildDefinitionUrl,
  buildSynonymLinkTitle,
  buildSynonymUrl,
} from "~//app/utility.js";
import { LinkIcon } from "./icons/LinkIcon.js";
import styles from "./WordPillLink.module.css";

interface Props {
  type?: "definition" | "synonym" | "antonym";
  word: string;
}

export const WordPillLink = memo(
  ({ type, word }: Props): JSX.Element => (
    <li>
      <Link
        className={styles.root}
        prefetch="viewport"
        title={(type === "synonym"
          ? buildSynonymLinkTitle
          : type === "antonym"
            ? buildAntonymLinkTitle
            : buildDefinitionLinkTitle)(word)}
        to={(type === "synonym"
          ? buildSynonymUrl
          : type === "antonym"
            ? buildAntonymUrl
            : buildDefinitionUrl)(word)}
      >
        {word}
        <LinkIcon />
      </Link>
    </li>
  ),
);
WordPillLink.displayName = "WordPillLink";
