import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./Title.module.scss.js";

interface IProps {
  className?: string;
  children: ReactNode;
}

export const Title = ({ className, children }: IProps): JSX.Element => (
  <h1 className={classNames(styles.container, className)}>{children}</h1>
);
