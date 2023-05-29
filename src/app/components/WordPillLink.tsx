import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import { memo } from "react";
import styles from "./WordPillLink.module.scss";
import { LinkIcon } from "./icons/LinkIcon.jsx";
import {
  buildDefinitionLinkTitle,
  buildDefinitionUrl,
  buildSynonymLinkTitle,
  buildSynonymUrl,
} from "@//app/utility.js";

const Link = defaultImport(defaultLink);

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
      >
        {word}
        <LinkIcon />
      </Link>
    </li>
  )
);
WordPillLink.displayName = "WordPillLink";
