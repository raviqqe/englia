import { ReactNode } from "react";
import styles from "./Definition.module.css";

interface IProps {
  children: ReactNode;
}

export const Definition = ({ children }: IProps): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
