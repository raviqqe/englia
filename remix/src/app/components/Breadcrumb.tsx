import { Link } from "@remix-run/react";
import { type ReactNode } from "react";
import styles from "./Breadcrumb.module.scss";

interface Props {
  to: string;
  children: ReactNode;
}

export const Breadcrumb = ({ to, children }: Props): JSX.Element => (
  <Link className={styles.link} to={to}>
    {children}
  </Link>
);
