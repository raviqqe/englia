import Link from "next/link.js";
import { type ReactNode } from "react";
import styles from "./Breadcrumb.module.scss";

interface Props {
  href: string;
  children: ReactNode;
}

export const Breadcrumb = ({ href, children }: Props): JSX.Element => (
  <Link className={styles.link} href={href}>
    {children}
  </Link>
);
