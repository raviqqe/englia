import classNames from "classnames";
import { forwardRef, type JSX, type ReactNode, type Ref } from "react";
import styles from "./Message.module.css";

interface Props {
  children: ReactNode;
  className?: string;
}

export const Message = forwardRef(
  ({ children, className }: Props, ref: Ref<HTMLDivElement>): JSX.Element => (
    <div className={classNames(styles.container, className)} ref={ref}>
      {children}
    </div>
  ),
);
Message.displayName = "Message";
