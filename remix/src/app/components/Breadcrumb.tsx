import { Link } from "@remix-run/react";
import { type ReactNode } from "react";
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
