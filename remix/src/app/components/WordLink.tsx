import * as configuration from "@dictionary/application/configuration";
import { Link } from "@remix-run/react";
import { memo } from "react";
import { buildDefinitionLinkTitle, buildDefinitionUrl } from "../utility.js";
import styles from "./WordLink.module.css";

const ignoredWords = new Set(configuration.seo.ignoredLinkWords);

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
        prefetch="viewport"
        title={buildDefinitionLinkTitle(children)}
        to={buildDefinitionUrl(children)}
      >
        {children}
      </Link>
    ),
);
WordLink.displayName = "WordLink";
