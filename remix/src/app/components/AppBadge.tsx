import { Link } from "@remix-run/react";
import { type ReactNode } from "react";
import styles from "./AppBadge.module.css";

interface Props {
  href: string;
  icons: ReactNode;
  children: ReactNode;
}

export const AppBadge = ({ href, icons, children }: Props): JSX.Element => (
  <Link
    className={styles.container}
    prefetch="viewport"
    rel="noreferrer"
    target="_blank"
    to={href}
  >
    <div className={styles.icons}>{icons}</div>
    <div className={styles.text}>{children}</div>
  </Link>
);
