import { ReactNode } from "react";
import styles from "./WordDefinition.module.css";

interface IProps {
  children: ReactNode;
}

export const WordDefinition = ({ children }: IProps): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
