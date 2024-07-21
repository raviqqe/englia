import { type ReactNode } from "react";
import { WordPillList } from "./WordPillList.jsx";
import styles from "./WordPillSet.module.scss";

interface Props {
  children: ReactNode;
}

export const WordPillSet = ({ children }: Props): JSX.Element => (
  <WordPillList className={styles.container}>{children}</WordPillList>
);
