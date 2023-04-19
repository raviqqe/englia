import { type ReactNode } from "react";
import styles from "./Complement.module.scss";
import classNames from "classnames";

interface Props {
  className?: string;
  title: ReactNode;
  children: ReactNode;
}

export const Complement = ({
  className,
  title,
  children,
}: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <h3 className={styles.title}>{title}</h3>
    {children}
  </div>
);
