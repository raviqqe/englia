import configuration from "@dictionary/application/configuration";
import { memo } from "react";
import { buildDefinitionLinkTitle, buildDefinitionUrl } from "../utility.js";
import styles from "./WordLink.module.css";
import { Link } from "@remix-run/react";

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
        to={buildDefinitionUrl(children)}
        title={buildDefinitionLinkTitle(children)}
      >
        {children}
      </Link>
    ),
);
WordLink.displayName = "WordLink";
