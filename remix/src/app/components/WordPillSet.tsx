import { type JSX, type ReactNode } from "react";
import { WordPillList } from "./WordPillList.js";
import styles from "./WordPillSet.module.css";

interface Props {
  children: ReactNode;
}

export const WordPillSet = ({ children }: Props): JSX.Element => (
  <WordPillList className={styles.root}>{children}</WordPillList>
);
