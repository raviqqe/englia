import { type JSX, type ReactNode } from "react";
import styles from "./Highlight.module.css";

interface Props {
  children: ReactNode;
}

export const Highlight = ({ children }: Props): JSX.Element => (
  <span className={styles.root}>{children}</span>
);
