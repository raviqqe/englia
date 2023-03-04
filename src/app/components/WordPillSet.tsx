import { type ReactNode } from "react";
import styles from "./WordPillSet.module.scss";

interface IProps {
  children: ReactNode;
}

export const WordPillSet = ({ children }: IProps): JSX.Element => (
  <ul className={styles.container}>{children}</ul>
);
