import type { JSX, ReactNode } from "react";
import styles from "./Notification.module.css";

interface Props {
  children: ReactNode;
}

export const Notification = ({ children }: Props): JSX.Element => (
  <p className={styles.root}>{children}</p>
);
