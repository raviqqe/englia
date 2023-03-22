import Link from "next/link";
import { type ReactNode } from "react";
import styles from "./Breadcrumb.module.scss";

interface IProps {
  href: string;
  children: ReactNode;
}

export const Breadcrumb = ({ href, children }: IProps): JSX.Element => (
  <Link className={styles.link} href={href}>
    {children}
  </Link>
);
