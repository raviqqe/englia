import Link from "next/link";
import styles from "./Breadcrumb.module.scss";
import { ReactNode } from "react";

interface IProps {
  href: string;
  children: ReactNode;
}

export const Breadcrumb = ({ href, children }: IProps): JSX.Element => (
  <Link className={styles.link} href={href}>
    {children}
  </Link>
);
