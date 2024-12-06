import classNames from "classnames";
import { type JSX, type ReactNode } from "react";
import styles from "./WordPillList.module.css";

interface Props {
  children: ReactNode;
  className?: string;
}

export const WordPillList = ({ children, className }: Props): JSX.Element => (
  <ul className={classNames(styles.container, className)}>{children}</ul>
);
