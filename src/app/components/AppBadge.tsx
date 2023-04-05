import { type ReactNode } from "react";
import styles from "./AppBadge.module.scss";

interface Props {
  icons: ReactNode;
  children: ReactNode;
}

export const AppBadge = ({ icons, children }: Props): JSX.Element => (
  <a className={styles.container} href="/">
    <div className={styles.icons}>{icons}</div>
    <div className={styles.text}>{children}</div>
  </a>
);
