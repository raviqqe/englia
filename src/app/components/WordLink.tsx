import Link from "next/link";
import { memo } from "react";
import { buildDefinitionLinkTitle, buildDefinitionUrl } from "../utilities.js";
import styles from "./WordLink.module.scss.js";
import configuration from "@/configuration.json.js";

const ignoredWords = new Set([
  ...configuration.commonWords,
  ...configuration.seo.ignoredLinkWords,
]);

interface Props {
  highlighted?: boolean;
  children: string;
}

export const WordLink = memo(
  ({ highlighted, children }: Props): JSX.Element =>
    highlighted ? (
      <i>
        <b>{children}</b>
      </i>
    ) : ignoredWords.has(children.toLowerCase()) ? (
      // eslint-disable-next-line react/jsx-no-useless-fragment
      <>{children}</>
    ) : (
      <Link
        className={styles.link}
        href={buildDefinitionUrl(children)}
        // TODO Enable prefetch.
        prefetch={false}
        title={buildDefinitionLinkTitle(children)}
      >
        {children}
      </Link>
    )
);
WordLink.displayName = "WordLink";
