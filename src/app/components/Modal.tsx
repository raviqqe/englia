import { type ReactNode } from "react";
import styles from "./Modal.module.scss";

interface IProps {
  children: ReactNode;
}

// TODO Use a dialog element.
export const Modal = ({ children }: IProps): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
