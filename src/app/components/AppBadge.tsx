import { type ReactNode } from "react";
import styles from "./AppBadge.module.scss.js";

interface Props {
  href: string;
  icons: ReactNode;
  children: ReactNode;
}

export const AppBadge = ({ href, icons, children }: Props): JSX.Element => (
  <a className={styles.container} href={href} rel="noreferrer" target="_blank">
    <div className={styles.icons}>{icons}</div>
    <div className={styles.text}>{children}</div>
  </a>
);
