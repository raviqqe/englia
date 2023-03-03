import classNames from "classnames";
import { forwardRef, type ReactNode, type Ref } from "react";
import styles from "./Message.module.scss";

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
