import configuration from "@dictionary/application/configuration";
import { type JSX, memo } from "react";
import { Link } from "react-router";
import { buildDefinitionLinkTitle, buildDefinitionUrl } from "../utility.js";
import styles from "./WordLink.module.css";

const ignoredWords = new Set(configuration.seo.ignoredLinkWords);

interface Props {
  children: string;
  highlighted?: boolean;
}

export const WordLink = memo(
  ({ children, highlighted }: Props): JSX.Element =>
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
        prefetch="viewport"
        title={buildDefinitionLinkTitle(children)}
        to={buildDefinitionUrl(children)}
      >
        {children}
      </Link>
    ),
);
WordLink.displayName = "WordLink";
