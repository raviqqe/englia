import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./WordPillList.module.scss";

interface Props {
  children: ReactNode;
  className?: string;
}

export const WordPillList = ({ children, className }: Props): JSX.Element => (
  <ul className={classNames(styles.container, className)}>{children}</ul>
);
