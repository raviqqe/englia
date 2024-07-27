import { type ReactNode } from "react";
import styles from "./AppBadge.module.scss";
import { Link } from "@remix-run/react";

interface Props {
  href: string;
  icons: ReactNode;
  children: ReactNode;
}

export const AppBadge = ({ href, icons, children }: Props): JSX.Element => (
  <Link
    className={styles.container}
    prefetch="viewport"
    to={href}
    rel="noreferrer"
    target="_blank"
  >
    <div className={styles.icons}>{icons}</div>
    <div className={styles.text}>{children}</div>
  </Link>
);
