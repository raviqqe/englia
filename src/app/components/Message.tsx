import classNames from "classnames";
import { forwardRef, ReactNode, Ref } from "react";
import styles from "./Message.module.scss.js";

interface IProps {
  className?: string;
  children: ReactNode;
}

export const Message = forwardRef(
  ({ className, children }: IProps, ref: Ref<HTMLDivElement>): JSX.Element => (
    <div className={classNames(styles.container, className)} ref={ref}>
      {children}
    </div>
  )
);
Message.displayName = "Message";
