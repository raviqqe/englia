import { type ReactNode } from "react";
import styles from "./layout.module.scss";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
