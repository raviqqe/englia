import defaultLink from "next/link.js";
import { type ReactNode } from "react";
import styles from "./ExternalLink.module.scss";
import { defaultImport } from "default-import";

const Link = defaultImport(defaultLink);

interface Props {
  href: string;
  children?: ReactNode;
}

export const ExternalLink = (props: Props): JSX.Element => (
  <Link className={styles.link} target="_blank" {...props} />
);
