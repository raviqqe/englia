import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import { memo } from "react";
import { buildDefinitionLinkTitle, buildDefinitionUrl } from "../utility.js";
import styles from "./WordLink.module.scss";
import configuration from "@/configuration.json";
import { PrefetchWord } from "./client/PrefetchWord.jsx";

const Link = defaultImport(defaultLink);

const ignoredWords = new Set([
  ...configuration.commonWords,
  ...configuration.seo.ignoredLinkWords,
]);

interface Props {
  highlighted?: boolean;
  children: string;
}

export const WordLink = memo(
  ({ highlighted, children }: Props): JSX.Element => (
    <>
      {highlighted ? (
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
          title={buildDefinitionLinkTitle(children)}
        >
          {children}
        </Link>
      )}
      <PrefetchWord word={children} />
    </>
  ),
);
WordLink.displayName = "WordLink";
