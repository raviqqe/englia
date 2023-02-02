import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./Message.module.scss";

interface IProps {
  className?: string;
  children: ReactNode;
}

export const Message = ({ className, children }: IProps): JSX.Element => (
  <p className={classNames(styles.container, className)}>{children}</p>
);
