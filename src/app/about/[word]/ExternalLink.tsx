import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import { type ReactNode } from "react";
import styles from "./ExternalLink.module.scss";

const Link = defaultImport(defaultLink);

interface IProps {
  href: string;
  children?: ReactNode;
}

export const ExternalLink = (props: IProps): JSX.Element => (
  <Link className={styles.link} target="_blank" {...props} />
);
