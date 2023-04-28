import { ReactNode } from "react";
import styles from "./Screenshot.module.scss";

interface Props {
  children: ReactNode;
}

export const Screenshot = ({ children }: Props): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
