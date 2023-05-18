import { type ReactNode } from "react";
import styles from "./WordListList.module.scss.js";

interface Props {
  children: ReactNode;
}

export const WordListList = ({ children }: Props): JSX.Element => (
  <ul className={styles.container}>{children}</ul>
);
