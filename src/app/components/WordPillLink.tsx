import defaultLink from "next/link.js";
import { memo } from "react";
import styles from "./WordPillLink.module.scss";
import { LinkIcon } from "./icons/LinkIcon.js";
import {
  buildDefinitionLinkTitle,
  buildDefinitionUrl,
  buildSynonymLinkTitle,
  buildSynonymUrl,
} from "@//app/utilities.js";
import { defaultImport } from "default-import";

const Link = defaultImport(defaultLink);

interface Props {
  word: string;
  type?: "definition" | "synonym";
  prefetch?: boolean;
}

export const WordPillLink = memo(
  ({ word, type, prefetch }: Props): JSX.Element => (
    <li>
      <Link
        className={styles.container}
        prefetch={prefetch}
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
