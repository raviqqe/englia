import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Card.module.scss";

interface Props {
  className?: string;
  title: ReactNode;
  children: ReactNode;
  highlighted?: boolean;
}

export const Card = ({
  className,
  title,
  children,
  highlighted,
}: Props): JSX.Element => (
  <div className={classNames(styles.container, { highlighted }, className)}>
    <h2 className={styles.title}>{title}</h2>
    {children}
  </div>
);
