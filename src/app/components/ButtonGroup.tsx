import { ReactNode } from "react";
import styles from "./ButtonGroup.module.scss.js";

interface IProps {
  children: ReactNode;
}

export const ButtonGroup = ({ children }: IProps): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
