import { type JSX, type ReactNode } from "react";
import { Link } from "react-router";
import styles from "./Breadcrumb.module.css";

interface Props {
  children: ReactNode;
  to: string;
}

export const Breadcrumb = ({ children, to }: Props): JSX.Element => (
  <Link className={styles.link} to={to}>
    {children}
  </Link>
);
