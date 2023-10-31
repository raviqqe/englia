import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import { memo } from "react";
import styles from "./WordPillLink.module.scss";
import { LinkIcon } from "./icons/LinkIcon.jsx";
import {
  buildDefinitionLinkTitle,
  buildDefinitionUrl,
} from "@//app/utility.js";

const Link = defaultImport(defaultLink);

interface Props {
  word: string;
  prefetch?: boolean;
}

export const WordPillLink = memo(
  ({ word, prefetch }: Props): JSX.Element => (
    <li>
      <Link
        className={styles.container}
        href={buildDefinitionUrl(word)}
        prefetch={prefetch}
        title={buildDefinitionLinkTitle(word)}
      >
        {word}
        <LinkIcon />
      </Link>
    </li>
  ),
);
WordPillLink.displayName = "WordPillLink";
