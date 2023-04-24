import { type ReactNode } from "react";
import styles from "./Notification.module.scss.js";

interface Props {
  children: ReactNode;
}

export const Notification = ({ children }: Props): JSX.Element => (
  <p className={styles.container}>{children}</p>
);
