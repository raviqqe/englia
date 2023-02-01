import { ReactNode } from "react";
import styles from "./Message.module.scss";

interface IProps {
  children: ReactNode;
}

export const Message = ({ children }: IProps): JSX.Element => (
  <p className={styles.container}>{children}</p>
);
