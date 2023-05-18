import { type ReactNode } from "react";
import styles from "./ButtonGroup.module.scss.js";

interface Props {
  children: ReactNode;
}

export const ButtonGroup = ({ children }: Props): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
