import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Title.module.scss";

interface IProps {
  className?: string;
  children: ReactNode;
}

export const Title = ({ className, children }: IProps): JSX.Element => (
  <h1 className={classNames(styles.container, className)}>{children}</h1>
);
