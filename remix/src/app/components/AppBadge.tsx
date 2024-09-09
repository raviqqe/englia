import { Link } from "@remix-run/react";
import { type ReactNode } from "react";
import styles from "./AppBadge.module.css";

interface Props {
  children: ReactNode;
  icons: ReactNode;
  to: string;
}

export const AppBadge = ({ children, icons, to }: Props): JSX.Element => (
  <Link
    className={styles.container}
    prefetch="viewport"
    rel="noreferrer"
    target="_blank"
    to={to}
  >
    <div className={styles.icons}>{icons}</div>
    <div className={styles.text}>{children}</div>
  </Link>
);
