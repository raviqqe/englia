import classNames from "classnames";
import { type JSX, type ReactNode, type Ref } from "react";
import styles from "./Message.module.css";

interface Props {
  children: ReactNode;
  className?: string;
  ref?: Ref<HTMLDivElement>;
}

export const Message = ({ children, className, ref }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)} ref={ref}>
    {children}
  </div>
);
