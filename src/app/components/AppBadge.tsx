import { ReactNode } from "react";
import styles from "./WebAppBadge.module.scss";

interface Props {
  icons: ReactNode;
  children: ReactNode;
}

export const WebAppBadge = ({ icons, children }: Props): JSX.Element => (
  <a className={styles.container} href="/">
    <div className={styles.icons}>{icons}</div>
    <div className={styles.text}>{children}</div>
  </a>
);
