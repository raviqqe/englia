import { ReactNode } from "react";
import styles from "./Notification.module.scss";

interface Props {
  children: ReactNode;
}

export const Notfication = ({ children }: Props): JSX.Element => (
  <p className={styles.container}>{children}</p>
);
