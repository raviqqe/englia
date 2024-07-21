import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import { type ReactNode } from "react";
import styles from "./Breadcrumb.module.scss";

const Link = defaultImport(defaultLink);

interface Props {
  href: string;
  children: ReactNode;
}

export const Breadcrumb = ({ href, children }: Props): JSX.Element => (
  <Link className={styles.link} href={href}>
    {children}
  </Link>
);
