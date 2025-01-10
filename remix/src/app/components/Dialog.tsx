import classNames from "classnames";
import { type JSX, type ReactNode } from "react";
import styles from "./Dialog.module.css";

interface Props {
  children: ReactNode;
  className?: string;
}

export const Dialog = ({ children, className }: Props): JSX.Element => (
  <dialog className={classNames(styles.root, className)} open>
    {children}
  </dialog>
);
