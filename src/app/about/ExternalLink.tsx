import Link from "next/link";
import { type ReactNode } from "react";
import styles from "./ExternalLink.module.scss.js";

interface Props {
  href: string;
  children?: ReactNode;
}

export const ExternalLink = (props: Props): JSX.Element => (
  <Link className={styles.link} target="_blank" {...props} />
);
