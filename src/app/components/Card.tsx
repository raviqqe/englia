import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Card.module.scss.js";

interface Props {
  className?: string;
  title: ReactNode;
  children: ReactNode;
}

export const Card = ({ className, title, children }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <h2 className={styles.title}>{title}</h2>
    {children}
  </div>
);
