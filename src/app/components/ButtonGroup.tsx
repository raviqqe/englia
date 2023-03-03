import { type ReactNode } from "react";
import styles from "./ButtonGroup.module.scss";

interface IProps {
  children: ReactNode;
}

export const ButtonGroup = ({ children }: IProps): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
