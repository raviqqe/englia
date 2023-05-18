import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./WordPillSet.module.scss";

interface Props {
  children: ReactNode;
  className?: string;
}

export const WordPillSet = ({ children, className }: Props): JSX.Element => (
  <ul className={classNames(styles.container, className)}>{children}</ul>
);
