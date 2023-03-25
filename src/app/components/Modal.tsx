import { type ReactNode } from "react";
import styles from "./Modal.module.scss";

interface Props {
  children: ReactNode;
}

// TODO Use a dialog element.
export const Modal = ({ children }: Props): JSX.Element => (
  <dialog className={styles.container}>{children}</dialog>
);
