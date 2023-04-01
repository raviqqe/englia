import classNames from "classnames";
import styles from "./ReferenceList.module.scss";
import { ReactNode } from "react";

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
