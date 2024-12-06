import { type JSX, type ReactNode } from "react";
import styles from "./WordListList.module.css";

interface Props {
  children: ReactNode;
}

export const WordListList = ({ children }: Props): JSX.Element => (
  <ul className={styles.container}>{children}</ul>
);
