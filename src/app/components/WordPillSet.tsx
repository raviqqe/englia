import { type ReactNode } from "react";
import styles from "./WordPillSet.module.scss";
import { WordPillList } from "./WordPillList.jsx";

interface Props {
  children: ReactNode;
}

export const WordPillSet = ({ children }: Props): JSX.Element => (
  <WordPillList className={styles.container}>{children}</WordPillList>
);
