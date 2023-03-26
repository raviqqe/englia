import { type ReactNode } from "react";
import styles from "./Modal.module.scss";

interface Props {
  children: ReactNode;
}

export const Modal = ({ children }: Props): JSX.Element => (
  <div className={styles.container}>{children}</div>
);
