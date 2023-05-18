import { type ReactNode } from "react";
import styles from "./Highlight.module.scss.js";

interface Props {
  children: ReactNode;
}

export const Highlight = ({ children }: Props): JSX.Element => (
  <span className={styles.container}>{children}</span>
);
