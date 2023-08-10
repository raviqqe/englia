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
import { PrefetchWord } from "./client/PrefetchWord.jsx";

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
      <PrefetchWord word={word} />
    </li>
  ),
);
WordPillLink.displayName = "WordPillLink";
