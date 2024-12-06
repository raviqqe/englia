import { type JSX, type ReactNode } from "react";
import styles from "./ButtonGroup.module.css";

interface Props {
  children: ReactNode;
}

export const ButtonGroup = ({ children }: Props): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
