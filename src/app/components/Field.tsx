import { type ReactNode } from "react";
import styles from "./Field.module.scss";

interface Props {
  children: ReactNode;
}

export const Field = ({ children }: Props): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
