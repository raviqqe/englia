import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./DefinitionComplement.module.scss.js";

interface Props {
  className?: string;
  title: ReactNode;
  badge?: ReactNode;
  children: ReactNode;
}

export const DefinitionComplement = ({
  className,
  title,
  badge,
  children,
}: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <div className={styles.titleContainer}>
      <h3 className={styles.title}>{title}</h3>
      {badge}
    </div>
    {children}
  </div>
);
