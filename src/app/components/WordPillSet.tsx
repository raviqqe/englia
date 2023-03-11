import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./WordPillSet.module.scss";

interface IProps {
  children: ReactNode;
  className?: string;
}

export const WordPillSet = ({ children, className }: IProps): JSX.Element => (
  <ul className={classNames(styles.container, className)}>{children}</ul>
);
