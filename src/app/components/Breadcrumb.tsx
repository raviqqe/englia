import Link from "next/link";
import { type ReactNode } from "react";
import styles from "./Breadcrumb.module.scss.js";

interface Props {
  href: string;
  children: ReactNode;
}

export const Breadcrumb = ({ href, children }: Props): JSX.Element => (
  <Link className={styles.link} href={href}>
    {children}
  </Link>
);
