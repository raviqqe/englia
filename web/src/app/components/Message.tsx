import classNames from "classnames";
import type { JSX, ReactNode, Ref } from "react";
import styles from "./Message.module.css";

interface Props {
  children: ReactNode;
  className?: string;
  ref?: Ref<HTMLDivElement>;
}

export const Message = ({ children, className, ref }: Props): JSX.Element => (
  <div className={classNames(styles.root, className)} ref={ref}>
    {children}
  </div>
);
