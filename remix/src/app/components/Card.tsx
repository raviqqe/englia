import classNames from "classnames/bind.js";
import { type JSX, type ReactNode } from "react";
import styles from "./Card.module.css";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
  title: ReactNode;
}

export const Card = ({
  children,
  className,
  highlighted,
  title,
}: Props): JSX.Element => (
  <div className={classes(styles.container, { highlighted }, className)}>
    <h2 className={styles.title}>{title}</h2>
    {children}
  </div>
);
