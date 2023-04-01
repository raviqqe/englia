import { ReactNode } from "react";
import styles from "./Dialog.module.scss";
import classNames from "classnames";

interface Props {
  className?: string;
  children: ReactNode;
}

export const Dialog = ({ className, children }: Props): JSX.Element => (
  <dialog className={classNames(styles.container, className)} open>
    {children}
  </dialog>
);
